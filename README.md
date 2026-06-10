# CallAI — Full-Stack Next.js + Supabase

**Never Miss a Call. AI Answers Instantly.**

Single Next.js monorepo — no separate Django, FastAPI, or Flask.

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) |
| API | Next.js Route Handlers |
| Database | Supabase (PostgreSQL) |
| ORM | Prisma |
| Auth | NextAuth v5 + Google |
| AI | OpenAI (Whisper + GPT-4o) |
| Phone | Twilio |
| Billing | Stripe |
| Deploy | Vercel (app) + Railway (WebSocket) |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env.local
# Fill in: DATABASE_URL, DIRECT_URL, NEXTAUTH_SECRET, GOOGLE_*, OPENAI_API_KEY, TWILIO_*

# 3. Set up Supabase database
npx prisma generate
npx prisma db push        # creates all tables in Supabase

# 4. (Optional) Seed with sample data
npm run db:seed

# 5. Run the app
npm run dev:all
# → Next.js on http://localhost:3000
# → WebSocket server on ws://localhost:8001
```

See **SUPABASE_SETUP.md** for the full Supabase configuration guide.

---

## Project Structure

```
callai-next/
├── prisma/
│   ├── schema.prisma          ← Database schema
│   └── seed.ts                ← Sample data
├── src/
│   ├── app/
│   │   ├── api/               ← All 15 API routes
│   │   │   ├── auth/          ← NextAuth Google OAuth
│   │   │   ├── dashboard/     ← Aggregated stats
│   │   │   ├── calls/         ← Call log + stats
│   │   │   ├── contacts/      ← CRM CRUD
│   │   │   ├── appointments/  ← Appointments + confirm/cancel
│   │   │   ├── tenant/        ← White-label config
│   │   │   ├── webhooks/      ← Twilio + Stripe
│   │   │   ├── internal/      ← Server-to-server
│   │   │   └── health/        ← Health check
│   │   ├── dashboard/         ← 5 dashboard pages
│   │   ├── auth/login/        ← Google sign-in
│   │   └── (landing)/         ← Hero, Features, CTA
│   ├── lib/
│   │   ├── prisma.ts          ← Prisma singleton
│   │   ├── auth.ts            ← NextAuth + Prisma adapter
│   │   ├── api.ts             ← withAuth, helpers
│   │   ├── openai.ts          ← Whisper + GPT-4o
│   │   ├── twilio.ts          ← TwiML + SMS
│   │   └── useAuth.ts         ← Client auth hook
│   └── components/            ← All UI components
├── streaming-server.js        ← WebSocket server (Twilio audio)
├── SUPABASE_SETUP.md          ← Supabase step-by-step guide
├── .env.example               ← All environment variables
└── vercel.json                ← Vercel deployment config
```

---

## Deploy

### Vercel (Next.js app)
```bash
npx vercel --prod
# Add env vars in Vercel dashboard (including both Supabase URLs)
```

### Railway (WebSocket streaming server)
- New project → Deploy from GitHub
- Start command: `node streaming-server.js`
- Add env vars: `OPENAI_API_KEY`, `TWILIO_*`, `NEXTJS_INTERNAL_URL`, `INTERNAL_API_KEY`

### Point Twilio at your live URLs
```
Voice webhook: POST https://your-app.vercel.app/api/webhooks/twilio/voice
SMS webhook:   POST https://your-app.vercel.app/api/webhooks/twilio/sms
Status:        POST https://your-app.vercel.app/api/webhooks/twilio/status
```

---

## API Routes

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/health` | — | Health check |
| GET | `/api/dashboard` | ✓ | Stats + calls + appointments |
| GET | `/api/calls` | ✓ | Paginated call log |
| GET | `/api/calls/stats` | ✓ | Aggregated stats |
| GET/POST | `/api/contacts` | ✓ | List / create contacts |
| GET/PUT/DELETE | `/api/contacts/[id]` | ✓ | Contact detail |
| GET/POST | `/api/appointments` | ✓ | List / create appointments |
| POST | `/api/appointments/[id]/confirm` | ✓ | Confirm |
| POST | `/api/appointments/[id]/cancel` | ✓ | Cancel |
| GET/PUT | `/api/tenant` | ✓ | White-label config |
| GET | `/api/tenant/theme` | — | Public CSS vars |
| POST | `/api/webhooks/twilio/voice` | Twilio | Inbound call |
| POST | `/api/webhooks/twilio/sms` | Twilio | Inbound SMS |
| POST | `/api/webhooks/twilio/status` | Twilio | Call status |
| POST | `/api/webhooks/stripe` | Stripe | Billing events |
| POST | `/api/internal/calls` | Internal | Log call from WS |
# CallAIPrisma
