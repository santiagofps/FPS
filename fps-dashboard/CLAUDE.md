# FPS Dashboard — Project Configuration

Production-ready real-estate operations dashboard for First Property Solutions.
Tracks 15+ active properties across 5 phases, assigns tasks to team members,
notifies via Google Chat, and advances the workflow when tasks complete.

## Stack
- Next.js 14.2 (App Router, TypeScript, strict mode)
- Tailwind CSS
- Supabase (Postgres + Realtime + Auth-less shared session)
- Vercel

## Environment Variables

See `.env.example`. Required:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
TEAM_PASSWORD_HASH=         # bcrypt hash — run `npm run hash-password -- "your-pw"`
SESSION_SECRET=             # 32-char random string
GCHAT_DEFAULT_WEBHOOK=      # fallback for testing
NEXT_PUBLIC_APP_URL=
```

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Next dev server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm run seed` | Seed `flow_steps` + `team_members` from `lib/seed/` |
| `npm run hash-password -- "pw"` | Print bcrypt hash for TEAM_PASSWORD_HASH |
| `npm test` | Jest unit tests |

## Project Structure

```
fps-dashboard/
├── app/
│   ├── login/page.tsx
│   ├── page.tsx                   ← redirects to /dashboard
│   ├── layout.tsx
│   ├── globals.css
│   ├── dashboard/
│   │   ├── layout.tsx             ← sidebar + nav
│   │   ├── page.tsx               ← "My Tasks"
│   │   ├── pipeline/page.tsx      ← kanban by phase
│   │   └── properties/
│   │       ├── page.tsx           ← grid of all properties
│   │       └── [id]/page.tsx      ← single property + tasks + activity
│   └── api/
│       ├── auth/{login,logout}/route.ts
│       ├── properties/{route,[id]/{route,activate/route}}.ts
│       ├── tasks/{route,[id]/{route,complete/route,decision/route}}.ts
│       ├── team/{route,[id]/route}.ts
│       ├── flow-steps/route.ts
│       ├── flow/scaffold/route.ts
│       ├── notifications/send/route.ts
│       └── webhooks/gchat/[property_id]/route.ts
├── components/
│   ├── TaskCard.tsx
│   ├── TaskListRealtime.tsx       ← Supabase Realtime
│   ├── DecisionModal.tsx
│   ├── BudgetBar.tsx
│   ├── ActivityFeed.tsx
│   ├── NewPropertyButton.tsx
│   ├── ActivateButton.tsx
│   └── LogoutButton.tsx
├── lib/
│   ├── supabase/{server,client}.ts
│   ├── auth/session.ts            ← stateless HMAC-signed cookie
│   ├── flow/{scaffold,budget}.ts
│   ├── gchat/notify.ts
│   └── seed/{flow-steps,team-members}.ts
├── types/index.ts                 ← shared TS interfaces
├── scripts/{seed,hash-password}.ts
├── supabase/migrations/00{1..6}_*.sql
├── __tests__/flow-scaffold.test.ts
├── middleware.ts                  ← enforces session on all pages/API
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .env.example
```

## Code Conventions

- All DB writes run server-side with the SERVICE ROLE key (RLS policies
  allow only `service_role`).
- Client components only for interactivity (Realtime, onClick, modals).
- Server components by default for all pages.
- Every API route returns the `{ data, error }` shape.
- Errors logged with `console.error` for Vercel function logs.
- Auth is a single shared password → HMAC-signed stateless cookie. No
  Supabase Auth user records.

## Flow Engine

The heart of the system is `lib/flow/scaffold.ts`:

1. **Scaffolding** — when a property is created, `scaffoldInitialTaskForProperty`
   creates the first task for the property's current phase.
2. **Advancement** — when a task completes (`advanceFlowFromTask`), we look up
   the `flow_step`'s `next_step_id` (or `next_step_if_yes_id` / `next_step_if_no_id`
   for decision tasks) and create the next task.
3. **Budget alerts** — `lib/flow/budget.ts` creates alert tasks at 80% / 95% /
   100% thresholds and blocks pending tasks at 100%.

Only one next task is created at a time; this keeps the board clean and gives
the team a clear "what's next" for each property.

## Deployment Checklist

1. Create a Supabase project (free tier).
2. Run migrations in `supabase/migrations/` in order (or via `supabase db push`).
3. Ensure Realtime is enabled on `tasks`, `properties`, and `activity_log`
   (the migrations do this).
4. Set all env vars in Vercel.
5. `npm run seed` locally (pointed at prod DB) to populate flow + team.
6. Deploy to Vercel (auto on push to `main`).
7. Smoke test: log in → create property → activate → complete a task →
   verify next task appears and GChat message posts.

## Security Notes

- Service role key is server-only (never exposed via `NEXT_PUBLIC_*`).
- Middleware enforces session on every route except `/login`, `/api/auth/*`,
  and `/api/webhooks/*` (external callers).
- Webhook URLs stored in DB, never leaked to the client.
- All cookies are `httpOnly` + `secure` in production.
