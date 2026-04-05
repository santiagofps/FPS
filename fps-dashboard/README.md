# FPS Dashboard

Real-time property operations dashboard for **First Property Solutions**.

Tracks 15+ active real-estate deals across 5 phases (Find → Analyze → Buy →
Fix → Sell/Rent), assigns tasks to team members, notifies via Google Chat,
and auto-advances the workflow when tasks complete.

## Quick start

```bash
npm install
cp .env.example .env.local
# Fill in Supabase URL + keys, then:
npm run hash-password -- "your-team-password"
# Paste the hash into TEAM_PASSWORD_HASH

# Apply DB migrations (via supabase CLI or the dashboard SQL editor):
#   supabase/migrations/001..006

npm run seed
npm run dev
```

Open http://localhost:3000, sign in with the team password.

## Deploy to Vercel

1. Push to GitHub.
2. Import in Vercel.
3. Add all env vars from `.env.example`.
4. Deploy.

See `CLAUDE.md` for the full project spec and architecture.
