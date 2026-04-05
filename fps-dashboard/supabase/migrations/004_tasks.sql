-- Tasks: the daily unit of work.
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  flow_step_id uuid references flow_steps(id),
  title text not null,
  description text,
  type text not null check (type in ('rule','decision','agent_trigger')),
  assigned_role text not null,
  assigned_person text,
  status text not null default 'pending'
    check (status in ('pending','in_progress','complete','blocked')),
  due_date date,
  completed_at timestamptz,
  completed_by text,
  decision_answer text check (decision_answer in ('yes','no')),
  decision_question text,
  next_step_if_yes uuid references flow_steps(id),
  next_step_if_no uuid references flow_steps(id),
  gchat_thread_key text,
  gchat_message_id text,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_tasks_property on tasks(property_id);
create index if not exists idx_tasks_status on tasks(status);
create index if not exists idx_tasks_assigned_person on tasks(assigned_person);
create index if not exists idx_tasks_assigned_role on tasks(assigned_role);

alter table tasks enable row level security;

drop policy if exists "service role only" on tasks;
create policy "service role only" on tasks
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

alter publication supabase_realtime add table tasks;
