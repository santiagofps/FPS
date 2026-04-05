// Shared TypeScript interfaces for FPS Dashboard.

export type Phase = 'find' | 'analyze' | 'buy' | 'fix' | 'sell' | 'rent';
export type PropertyStatus =
  | 'on_track'
  | 'needs_attention'
  | 'blocked'
  | 'complete';
export type TaskStatus = 'pending' | 'in_progress' | 'complete' | 'blocked';
export type TaskType = 'rule' | 'decision' | 'agent_trigger';
export type DecisionAnswer = 'yes' | 'no';
export type GChatThread = 'TC' | 'Construction' | 'Finance' | 'PM';

export interface Property {
  id: string;
  address: string;
  phase: Phase;
  stage: string | null;
  status: PropertyStatus;
  assigned_closer: string | null;
  contract_date: string | null;
  target_close_date: string | null;
  arv: number | null;
  budget: number | null;
  budget_spent: number | null;
  gchat_space_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  property_id: string;
  flow_step_id: string | null;
  title: string;
  description: string | null;
  type: TaskType;
  assigned_role: string;
  assigned_person: string | null;
  status: TaskStatus;
  due_date: string | null;
  completed_at: string | null;
  completed_by: string | null;
  decision_answer: DecisionAnswer | null;
  decision_question: string | null;
  next_step_if_yes: string | null;
  next_step_if_no: string | null;
  gchat_thread_key: string | null;
  gchat_message_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface FlowStep {
  id: string;
  phase: Phase;
  stage: string;
  step_number: number;
  title: string;
  description: string | null;
  type: TaskType;
  default_role: string;
  decision_question: string | null;
  next_step_id: string | null;
  next_step_if_yes_id: string | null;
  next_step_if_no_id: string | null;
  gchat_thread: GChatThread;
  sla_hours: number | null;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  flow_roles: string[];
  gchat_id: string | null;
  active: boolean;
  created_at: string;
}

export interface PropertyGChatWebhook {
  id: string;
  property_id: string;
  thread_name: GChatThread;
  webhook_url: string;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  property_id: string;
  task_id: string | null;
  action: string;
  actor: string;
  details: string | null;
  created_at: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}
