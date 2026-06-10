# CallAI — Supabase Setup Guide

## Step 1 — Create Supabase project

1. Go to **supabase.com** → sign up free
2. Click **New project**
3. Choose a name (e.g. `callai`) and a strong password
4. Select the region closest to you
5. Click **Create new project** — wait ~2 min

---

## Step 2 — Get your connection strings

1. In your Supabase project → click **Settings** (gear icon)
2. Click **Database** in the left menu
3. Scroll down to **Connection string**
4. Select **URI** tab

You need **two** URLs:

### DATABASE_URL (connection pooling — for Vercel/serverless)
Click **Transaction** mode and copy:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```
Add `?pgbouncer=true` at the end:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

### DIRECT_URL (direct connection — for migrations)
Click **Session** mode and copy:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

Paste both into your `.env.local`:
```env
DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@...pooler...com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[REF]:[PASSWORD]@...pooler...com:5432/postgres"
```

---

## Step 3 — Run migrations

```bash
# Generate Prisma client
npx prisma generate

# Push schema to Supabase (creates all tables)
npx prisma db push

# Or use migrations (recommended for production):
npx prisma migrate dev --name init
```

---

## Step 4 — Verify in Supabase

1. Go to your Supabase project → **Table Editor**
2. You should see all tables:
   - `users`, `accounts`, `sessions`, `verification_tokens`
   - `tenants`, `contacts`, `call_logs`, `appointments`

---

## Step 5 — Disable Row Level Security (RLS) for dev

By default Supabase enables RLS which blocks all queries.
For development, disable it per table:

1. Supabase → **Authentication** → **Policies**
2. For each table, click **Disable RLS**

Or run this in the Supabase SQL editor:
```sql
ALTER TABLE users              DISABLE ROW LEVEL SECURITY;
ALTER TABLE accounts           DISABLE ROW LEVEL SECURITY;
ALTER TABLE sessions           DISABLE ROW LEVEL SECURITY;
ALTER TABLE verification_tokens DISABLE ROW LEVEL SECURITY;
ALTER TABLE tenants            DISABLE ROW LEVEL SECURITY;
ALTER TABLE contacts           DISABLE ROW LEVEL SECURITY;
ALTER TABLE call_logs          DISABLE ROW LEVEL SECURITY;
ALTER TABLE appointments       DISABLE ROW LEVEL SECURITY;
```

For **production**, set up proper RLS policies instead.

---

## Step 6 — Add DATABASE_URL to Vercel

1. Go to your Vercel project → **Settings** → **Environment Variables**
2. Add both:
   - `DATABASE_URL` = pooling URL (with `?pgbouncer=true`)
   - `DIRECT_URL`   = direct URL

---

## Supabase free tier limits

| Resource | Free limit |
|---|---|
| Database size | 500 MB |
| Bandwidth | 5 GB/month |
| API requests | Unlimited |
| Auth users | 50,000 |

More than enough to get started. Upgrade to Pro ($25/mo) when you grow.

---

## Useful Supabase SQL snippets

```sql
-- Check all tables were created
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';

-- Check call logs
SELECT * FROM call_logs ORDER BY "startedAt" DESC LIMIT 10;

-- Check contacts
SELECT * FROM contacts;

-- Reset everything (CAREFUL — deletes all data)
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
```
