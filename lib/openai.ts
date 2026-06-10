import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export type Intent = "appointment" | "inquiry" | "support" | "general";

// ─── Whisper transcription ────────────────────────────────────────────────────

export async function transcribeAudio(audioBuffer: Buffer, mimeType = "audio/wav"): Promise<string> {
  const file = new File([audioBuffer], "audio.wav", { type: mimeType });
  const result = await openai.audio.transcriptions.create({
    model:           "whisper-1",
    file,
    language:        "en",
    response_format: "text",
  });
  return (result as unknown as string).trim();
}

// ─── Intent classification ────────────────────────────────────────────────────

export async function classifyIntent(transcript: string): Promise<Intent> {
  if (!transcript.trim()) return "general";

  const res = await openai.chat.completions.create({
    model:       "gpt-4o",
    temperature: 0,
    max_tokens:  5,
    messages: [
      {
        role:    "system",
        content: `Classify the caller intent as exactly ONE of: appointment, inquiry, support, general.
- appointment: wants to book, reschedule, or cancel
- inquiry: asking about pricing, services, hours, or info
- support: has a problem, complaint, or billing issue
- general: anything else
Reply with ONE lowercase word only.`,
      },
      { role: "user", content: transcript },
    ],
  });

  const intent = res.choices[0].message.content?.trim().toLowerCase() as Intent;
  return (["appointment","inquiry","support","general"].includes(intent) ? intent : "general") as Intent;
}

// ─── Spoken response generation ───────────────────────────────────────────────

export async function generateSpokenReply(transcript: string, intent: Intent, callerNumber: string): Promise<string> {
  const res = await openai.chat.completions.create({
    model:       "gpt-4o",
    temperature: 0.7,
    max_tokens:  80,
    messages: [
      {
        role:    "system",
        content: `You are a friendly AI receptionist. Write a SHORT spoken response (2-3 sentences, under 40 words).
Be warm and conversational. No markdown. No lists.
If booking: confirm you'll schedule it. If support: acknowledge and offer to escalate.`,
      },
      {
        role:    "user",
        content: `Caller: ${callerNumber}\nIntent: ${intent}\nTranscript: ${transcript}`,
      },
    ],
  });
  return res.choices[0].message.content?.trim() ?? "Thank you for calling. Let me connect you right away.";
}

// ─── AI summary generation ────────────────────────────────────────────────────

export async function generateCallSummary(transcript: string): Promise<{
  summary:           string;
  followUpRequired:  boolean;
  followUpNote:      string;
  callerName:        string | null;
}> {
  const [summaryRes, actionsRes] = await Promise.all([
    openai.chat.completions.create({
      model:       "gpt-4o",
      temperature: 0.3,
      max_tokens:  60,
      messages: [
        {
          role:    "system",
          content: "Summarize this phone call in ONE sentence (max 15 words). Be specific and concrete.",
        },
        { role: "user", content: transcript },
      ],
    }),
    openai.chat.completions.create({
      model:             "gpt-4o",
      temperature:       0,
      max_tokens:        100,
      response_format:   { type: "json_object" },
      messages: [
        {
          role:    "system",
          content: `Extract from this transcript. Reply ONLY with JSON:
{"follow_up_required": bool, "follow_up_note": string, "caller_name_mentioned": string|null}`,
        },
        { role: "user", content: transcript },
      ],
    }),
  ]);

  let actions = { follow_up_required: false, follow_up_note: "", caller_name_mentioned: null as string | null };
  try { actions = JSON.parse(actionsRes.choices[0].message.content ?? "{}"); } catch {}

  return {
    summary:          summaryRes.choices[0].message.content?.trim() ?? "",
    followUpRequired: actions.follow_up_required,
    followUpNote:     actions.follow_up_note ?? "",
    callerName:       actions.caller_name_mentioned,
  };
}

// ─── Appointment detail extraction ───────────────────────────────────────────

export async function extractAppointmentDetails(transcript: string): Promise<{
  service:        string;
  requestedTime:  string;
  notes:          string;
}> {
  const res = await openai.chat.completions.create({
    model:           "gpt-4o",
    temperature:     0,
    max_tokens:      100,
    response_format: { type: "json_object" },
    messages: [
      {
        role:    "system",
        content: `Extract appointment details from this transcript. Reply ONLY with JSON:
{"service": string, "requested_time": string, "notes": string}
Use empty strings for missing fields.`,
      },
      { role: "user", content: transcript },
    ],
  });

  try {
    return JSON.parse(res.choices[0].message.content ?? "{}");
  } catch {
    return { service: "General Appointment", requestedTime: "TBD", notes: "" };
  }
}
