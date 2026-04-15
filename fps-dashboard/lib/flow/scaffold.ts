/**
 * Flow scaffolding + advancement logic.
 *
 * On property activation we scaffold only the FIRST task of the property's
 * current phase/stage — subsequent tasks are created on demand when the
 * previous task is completed (or when a decision is answered). This keeps
 * the dashboard clean and avoids dozens of pending tasks per property.
 */

import { getServiceSupabase } from '@/lib/supabase/server';
import {
  postToGChat,
  formatTaskAssigned,
  formatDecision,
} from '@/lib/gchat/notify';
import type {
  FlowStep,
  Property,
  Task,
  TeamMember,
  DecisionAnswer,
  GChatThread,
} from '@/types';

/** Look up the default assigned person for a flow-step role. */
async function resolveAssignedPerson(
  role: string
): Promise<string | null> {
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from('team_members')
    .select('name, flow_roles')
    .eq('active', true);

  const members = (data ?? []) as TeamMember[];
  const match = members.find((m) => m.flow_roles.includes(role));
  return match?.name ?? null;
}

/** Create a task from a flow step for a property, and post to GChat. */
export async function createTaskFromFlowStep(
  property: Property,
  step: FlowStep
): Promise<Task | null> {
  const supabase = getServiceSupabase();

  // Idempotency guard: if a pending/in-progress task for this same flow
  // step already exists for this property, do not create a duplicate.
  // This prevents concurrent Complete calls and retried webhooks from
  // stacking multiple copies of "Complete underwriting sheet" etc.
  const { data: existing } = await supabase
    .from('tasks')
    .select('id')
    .eq('property_id', property.id)
    .eq('flow_step_id', step.id)
    .in('status', ['pending', 'in_progress'])
    .limit(1)
    .maybeSingle();
  if (existing) {
    console.log(
      `[scaffold] skipping duplicate: property=${property.id} step=${step.id}`
    );
    return null;
  }

  const assignedPerson = await resolveAssignedPerson(step.default_role);

  const dueDate =
    step.sla_hours != null
      ? new Date(Date.now() + step.sla_hours * 3600 * 1000)
          .toISOString()
          .slice(0, 10)
      : null;

  const { data: task, error } = await supabase
    .from('tasks')
    .insert({
      property_id: property.id,
      flow_step_id: step.id,
      title: step.title,
      description: step.description,
      type: step.type,
      assigned_role: step.default_role,
      assigned_person: assignedPerson,
      status: 'pending',
      due_date: dueDate,
      decision_question: step.decision_question,
      next_step_if_yes: step.next_step_if_yes_id,
      next_step_if_no: step.next_step_if_no_id,
      gchat_thread_key: step.gchat_thread,
    })
    .select('*')
    .single();

  if (error || !task) {
    console.error('[scaffold] insert task failed', error);
    return null;
  }

  // Update property phase/stage to match the newly created step, but
  // never downgrade: e.g. if the property is already in Buy and we're
  // scaffolding a leftover Analyze task, leave the property where it is.
  const PHASE_ORDER = ['find', 'analyze', 'buy', 'fix', 'sell', 'rent'];
  const curIdx = PHASE_ORDER.indexOf(property.phase);
  const newIdx = PHASE_ORDER.indexOf(step.phase);
  if (newIdx > curIdx || (newIdx === curIdx && property.stage !== step.stage)) {
    await supabase
      .from('properties')
      .update({ phase: step.phase, stage: step.stage })
      .eq('id', property.id);
  }

  // Log activity
  await supabase.from('activity_log').insert({
    property_id: property.id,
    task_id: task.id,
    action: 'task_assigned',
    actor: 'system',
    details: `${step.title} → ${assignedPerson ?? step.default_role}`,
  });

  // Notify
  const text =
    step.type === 'decision'
      ? formatDecision(task as Task, property)
      : formatTaskAssigned(task as Task, property);

  await postToGChat({
    propertyId: property.id,
    thread: step.gchat_thread as GChatThread,
    text,
  });

  return task as Task;
}

/** Scaffold the initial task for a property at its current phase. */
export async function scaffoldInitialTaskForProperty(
  property: Property
): Promise<Task | null> {
  const supabase = getServiceSupabase();

  const { data: step, error } = await supabase
    .from('flow_steps')
    .select('*')
    .eq('phase', property.phase)
    .order('stage', { ascending: true })
    .order('step_number', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error || !step) {
    console.error('[scaffold] no starting flow step found', error);
    return null;
  }

  return createTaskFromFlowStep(property, step as FlowStep);
}

/**
 * Advance the flow from a completed task: find the next flow step
 * and create a task for it.
 */
export async function advanceFlowFromTask(
  task: Task,
  answer?: DecisionAnswer
): Promise<Task | null> {
  const supabase = getServiceSupabase();

  if (!task.flow_step_id) return null;

  const { data: currentStep } = await supabase
    .from('flow_steps')
    .select('*')
    .eq('id', task.flow_step_id)
    .single();

  if (!currentStep) return null;
  const step = currentStep as FlowStep;

  let nextStepId: string | null = null;
  if (step.type === 'decision') {
    if (answer === 'yes') nextStepId = step.next_step_if_yes_id;
    else if (answer === 'no') nextStepId = step.next_step_if_no_id;
  } else {
    nextStepId = step.next_step_id;
  }

  if (!nextStepId) {
    // End of flow for this branch — nothing to scaffold.
    return null;
  }

  const { data: nextStep } = await supabase
    .from('flow_steps')
    .select('*')
    .eq('id', nextStepId)
    .single();

  if (!nextStep) return null;

  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('id', task.property_id)
    .single();

  if (!property) return null;

  return createTaskFromFlowStep(property as Property, nextStep as FlowStep);
}
