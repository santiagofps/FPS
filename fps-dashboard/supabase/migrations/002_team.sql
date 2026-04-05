-- Team members: who works on what.
create table if not exists team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  role text not null,
  flow_roles text[] not null default '{}',
  gchat_id text,
  active boolean not null default true,
  created_at timestamptz default now()
);

alter table team_members enable row level security;

drop policy if exists "service role only" on team_members;
create policy "service role only" on team_members
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
