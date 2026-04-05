-- Flow steps: the master checklist that defines what task comes next.
create table if not exists flow_steps (
  id uuid primary key default gen_random_uuid(),
  phase text not null
    check (phase in ('find','analyze','buy','fix','sell','rent')),
  stage text not null,
  step_number int not null,
  title text not null,
  description text,
  type text not null check (type in ('rule','decision','agent_trigger')),
  default_role text not null,
  decision_question text,
  next_step_id uuid references flow_steps(id),
  next_step_if_yes_id uuid references flow_steps(id),
  next_step_if_no_id uuid references flow_steps(id),
  gchat_thread text not null default 'TC',
  sla_hours int,
  created_at timestamptz default now()
);

create index if not exists idx_flow_steps_phase on flow_steps(phase);
create unique index if not exists idx_flow_steps_phase_stage_step
  on flow_steps(phase, stage, step_number);

alter table flow_steps enable row level security;

drop policy if exists "service role only" on flow_steps;
create policy "service role only" on flow_steps
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
