/**
 * streaming-server.js
 * Standalone WebSocket server for Twilio Media Streams.
 * Next.js App Router does not support WebSockets natively,
 * so this runs as a separate Node.js process alongside Next.js.
 *
 * Start: node streaming-server.js
 * Port:  8001 (set WS_PORT env var to change)
 *
 * Twilio streams audio here → Whisper → GPT-4o → TTS reply
 */

const { WebSocketServer } = require("ws");
const http                = require("http");
const { OpenAI }          = require("openai");
const twilio              = require("twilio");
const audioop             = require("audioop");

require("dotenv").config();

const openai       = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const PORT         = parseInt(process.env.WS_PORT ?? "8001");
const NEXT_URL     = process.env.NEXTJS_INTERNAL_URL ?? "http://localhost:3000";
const INTERNAL_KEY = process.env.INTERNAL_API_KEY    ?? "dev-key";

// ─── HTTP server (health) ─────────────────────────────────────────────────────

const httpServer = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", service: "callai-ws" }));
  } else {
    res.writeHead(404);
    res.end();
  }
});

// ─── WebSocket server ─────────────────────────────────────────────────────────

const wss = new WebSocketServer({ server: httpServer });

wss.on("connection", (ws) => {
  console.log("[WS] New Twilio stream connection");

  const session = {
    streamSid:    "",
    callSid:      "",
    callerNumber: "",
    transcript:   "",
    intent:       "general",
    buffer:       [],
    bufferSize:   0,
  };

  ws.on("message", async (data) => {
    let msg;
    try { msg = JSON.parse(data.toString()); } catch { return; }

    if (msg.event === "start") {
      session.streamSid    = msg.start.streamSid;
      session.callSid      = msg.start.callSid;
      session.callerNumber = msg.start.customParameters?.From ?? "unknown";
      console.log(`[WS] Stream started: ${session.callerNumber}`);
    }

    else if (msg.event === "media") {
      const chunk = Buffer.from(msg.media.payload, "base64");
      session.buffer.push(chunk);
      session.bufferSize += chunk.length;

      // Transcribe every ~2 seconds (16000 bytes of mulaw at 8kHz)
      if (session.bufferSize >= 16000) {
        const audio = flushBuffer(session);
        const chunk_transcript = await transcribe(audio).catch(() => "");
        if (chunk_transcript) {
          session.transcript += " " + chunk_transcript;
          console.log(`[Transcript] ${chunk_transcript}`);

          // Classify + respond once we have enough words
          if (session.transcript.split(" ").length >= 8) {
            await handleTranscript(ws, session);
          }
        }
      }
    }

    else if (msg.event === "stop") {
      if (session.buffer.length > 0) {
        const audio = flushBuffer(session);
        const final = await transcribe(audio).catch(() => "");
        if (final) session.transcript += " " + final;
      }
      await saveToNextJS(session);
      console.log(`[WS] Stream ended: ${session.callerNumber}`);
    }
  });

  ws.on("close", async () => {
    if (session.transcript) await saveToNextJS(session);
  });
});

// ─── Pipeline ─────────────────────────────────────────────────────────────────

async function handleTranscript(ws, session) {
  // Classify intent
  const intent = await classifyIntent(session.transcript);
  session.intent = intent;

  // Generate spoken reply
  const reply = await generateReply(session.transcript, intent, session.callerNumber);

  // Inject TTS into the live call
  const wsUrl = process.env.WS_BASE_URL ?? "wss://your-domain.com";
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">${reply}</Say>
  <Connect><Stream url="${wsUrl}"/></Connect>
</Response>`;

  try {
    await twilioClient.calls(session.callSid).update({ twiml });
  } catch (e) {
    console.warn("[Twilio say error]", e.message);
  }
}

async function saveToNextJS(session) {
  try {
    await fetch(`${NEXT_URL}/api/internal/calls`, {
      method:  "POST",
      headers: { "Content-Type": "application/json", "X-Internal-Key": INTERNAL_KEY },
      body:    JSON.stringify({
        callerNumber: session.callerNumber,
        transcript:   session.transcript.trim(),
        intent:       session.intent,
      }),
    });
    console.log(`[Saved] Call from ${session.callerNumber}`);
  } catch (e) {
    console.warn("[Save error]", e.message);
  }
}

// ─── Audio helpers ────────────────────────────────────────────────────────────

function flushBuffer(session) {
  const raw    = Buffer.concat(session.buffer);
  session.buffer     = [];
  session.bufferSize = 0;
  // mulaw 8kHz → PCM16 16kHz
  const pcm8k  = audioop.ulaw2lin(raw, 2);
  const pcm16k = audioop.ratecv(pcm8k, 2, 1, 8000, 16000, null)[0];
  return pcm16k;
}

async function transcribe(pcm16k) {
  if (!pcm16k || pcm16k.length < 1600) return "";
  // Wrap in WAV
  const wav  = pcmToWav(pcm16k, 16000, 1);
  const file = new (require("node:buffer").File)([wav], "audio.wav", { type: "audio/wav" });
  const res  = await openai.audio.transcriptions.create({ model: "whisper-1", file, language: "en", response_format: "text" });
  return (res ?? "").trim();
}

async function classifyIntent(transcript) {
  const res = await openai.chat.completions.create({
    model: "gpt-4o", temperature: 0, max_tokens: 5,
    messages: [
      { role: "system", content: "Classify intent: appointment, inquiry, support, or general. One word only." },
      { role: "user",   content: transcript },
    ],
  });
  const i = res.choices[0].message.content?.trim().toLowerCase();
  return ["appointment","inquiry","support","general"].includes(i) ? i : "general";
}

async function generateReply(transcript, intent, caller) {
  const res = await openai.chat.completions.create({
    model: "gpt-4o", temperature: 0.7, max_tokens: 80,
    messages: [
      { role: "system", content: "Friendly AI receptionist. 2-3 sentences max, under 40 words. No markdown." },
      { role: "user",   content: `Caller: ${caller}\nIntent: ${intent}\nTranscript: ${transcript}` },
    ],
  });
  return res.choices[0].message.content?.trim() ?? "Thank you for calling. How can I help you today?";
}

function pcmToWav(pcm, sampleRate, channels) {
  const dataLen   = pcm.length;
  const buf       = Buffer.alloc(44 + dataLen);
  buf.write("RIFF",              0);  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write("WAVE",              8);  buf.write("fmt ",               12);
  buf.writeUInt32LE(16,         16);  buf.writeUInt16LE(1,            20);
  buf.writeUInt16LE(channels,   22);  buf.writeUInt32LE(sampleRate,   24);
  buf.writeUInt32LE(sampleRate * channels * 2, 28);
  buf.writeUInt16LE(channels * 2, 32); buf.writeUInt16LE(16,          34);
  buf.write("data",             36);  buf.writeUInt32LE(dataLen,      40);
  pcm.copy(buf, 44);
  return buf;
}

// ─── Start ────────────────────────────────────────────────────────────────────

httpServer.listen(PORT, () => {
  console.log(`✅ CallAI WebSocket streaming server running on port ${PORT}`);
  console.log(`   → Posting calls to: ${NEXT_URL}/api/internal/calls`);
});
