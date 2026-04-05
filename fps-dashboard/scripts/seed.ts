/**
 * Seed script: populates flow_steps and team_members.
 *
 * Run with:  npm run seed
 *
 * Idempotent: upserts on natural keys.
 */
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { FLOW_STEPS } from '../lib/seed/flow-steps';
import { TEAM_MEMBERS } from '../lib/seed/team-members';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error(
    'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env.'
  );
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false },
});

async function seedTeam() {
  console.log('→ Seeding team_members…');
  for (const member of TEAM_MEMBERS) {
    const { error } = await supabase
      .from('team_members')
      .upsert(
        {
          name: member.name,
          role: member.role,
          flow_roles: member.flow_roles,
          active: true,
        },
        { onConflict: 'name' }
      );
    if (error) {
      console.error(`  ✗ ${member.name}: ${error.message}`);
    } else {
      console.log(`  ✓ ${member.name}`);
    }
  }
}

async function seedFlowSteps() {
  console.log('→ Seeding flow_steps (pass 1: rows)…');

  // Pass 1: insert rows without forward references, collect id by ref key.
  const idByRef = new Map<string, string>();

  for (const step of FLOW_STEPS) {
    const refKey = `${step.phase}:${step.stage}:${step.step_number}`;

    const { data, error } = await supabase
      .from('flow_steps')
      .upsert(
        {
          phase: step.phase,
          stage: step.stage,
          step_number: step.step_number,
          title: step.title,
          description: step.description ?? null,
          type: step.type,
          default_role: step.default_role,
          decision_question: step.decision_question ?? null,
          gchat_thread: step.gchat_thread,
          sla_hours: step.sla_hours ?? null,
        },
        { onConflict: 'phase,stage,step_number' }
      )
      .select('id')
      .single();

    if (error || !data) {
      console.error(`  ✗ ${refKey}: ${error?.message}`);
      continue;
    }
    idByRef.set(refKey, data.id);
    console.log(`  ✓ ${refKey}`);
  }

  console.log('→ Seeding flow_steps (pass 2: wire next_* references)…');
  for (const step of FLOW_STEPS) {
    const refKey = `${step.phase}:${step.stage}:${step.step_number}`;
    const id = idByRef.get(refKey);
    if (!id) continue;

    const update: Record<string, string | null> = {};
    if (step.next_ref) update.next_step_id = idByRef.get(step.next_ref) ?? null;
    if (step.next_if_yes_ref)
      update.next_step_if_yes_id = idByRef.get(step.next_if_yes_ref) ?? null;
    if (step.next_if_no_ref)
      update.next_step_if_no_id = idByRef.get(step.next_if_no_ref) ?? null;

    if (Object.keys(update).length === 0) continue;

    const { error } = await supabase
      .from('flow_steps')
      .update(update)
      .eq('id', id);
    if (error) console.error(`  ✗ wire ${refKey}: ${error.message}`);
  }
}

async function main() {
  await seedTeam();
  await seedFlowSteps();
  console.log('✓ Seed complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
