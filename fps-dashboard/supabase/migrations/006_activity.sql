-- Activity log: append-only timeline per property.
create table if not exists activity_log (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  task_id uuid references tasks(id) on delete set null,
  action text not null,
  actor text not null,
  details text,
  created_at timestamptz default now()
);

create index if not exists idx_activity_property on activity_log(property_id, created_at desc);

alter table activity_log enable row level security;

drop policy if exists "service role only" on activity_log;
create policy "service role only" on activity_log
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

alter publication supabase_realtime add table activity_log;
