-- Google Chat webhooks: one per property per thread.
create table if not exists property_gchat_webhooks (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  thread_name text not null
    check (thread_name in ('TC','Construction','Finance','PM')),
  webhook_url text not null,
  created_at timestamptz default now(),
  unique (property_id, thread_name)
);

alter table property_gchat_webhooks enable row level security;

drop policy if exists "service role only" on property_gchat_webhooks;
create policy "service role only" on property_gchat_webhooks
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
