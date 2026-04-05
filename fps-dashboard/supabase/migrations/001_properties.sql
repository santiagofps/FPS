-- Properties: master record for each real-estate deal.
create extension if not exists "pgcrypto";

create table if not exists properties (
  id uuid primary key default gen_random_uuid(),
  address text not null,
  phase text not null default 'find'
    check (phase in ('find','analyze','buy','fix','sell','rent')),
  stage text,
  status text not null default 'on_track'
    check (status in ('on_track','needs_attention','blocked','complete')),
  assigned_closer text,
  contract_date date,
  target_close_date date,
  arv numeric,
  budget numeric,
  budget_spent numeric default 0,
  gchat_space_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_properties_phase on properties(phase);
create index if not exists idx_properties_status on properties(status);

alter table properties enable row level security;

drop policy if exists "service role only" on properties;
create policy "service role only" on properties
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

alter publication supabase_realtime add table properties;
