/**
 * Budget alert logic.
 *
 * Called whenever a property's budget_spent is updated. Creates alert
 * tasks and posts GChat warnings at 80%, 95%, and 100% thresholds.
 */
import { getServiceSupabase } from '@/lib/supabase/server';
import { postToGChat, formatBudgetAlert } from '@/lib/gchat/notify';
import type { Property } from '@/types';

const THRESHOLDS = [
  { pct: 0.8, role: 'Jonathan', label: '80%' },
  { pct: 0.95, role: 'Santi', label: '95%' },
  { pct: 1.0, role: 'Santi', label: '100%' },
];

export async function checkBudgetAlerts(property: Property): Promise<void> {
  if (!property.budget || !property.budget_spent) return;
  const pct = property.budget_spent / property.budget;
  const supabase = getServiceSupabase();

  for (const t of THRESHOLDS) {
    if (pct < t.pct) continue;

    // Has this threshold already been alerted? Dedup by title + property.
    const title = `Budget alert: ${t.label} threshold crossed`;
    const { data: existing } = await supabase
      .from('tasks')
      .select('id')
      .eq('property_id', property.id)
      .eq('title', title)
      .maybeSingle();

    if (existing) continue;

    await supabase.from('tasks').insert({
      property_id: property.id,
      title,
      description: `Property has spent ${(pct * 100).toFixed(0)}% of its $${property.budget} budget.`,
      type: 'rule',
      assigned_role: t.role,
      assigned_person: t.role,
      status: 'pending',
      gchat_thread_key: 'Finance',
    });

    await supabase.from('activity_log').insert({
      property_id: property.id,
      action: 'budget_alert',
      actor: 'system',
      details: `${t.label} threshold`,
    });

    await postToGChat({
      propertyId: property.id,
      thread: 'Finance',
      text: formatBudgetAlert(property, pct * 100),
    });

    // 100% — block all in-progress Fix tasks
    if (t.pct >= 1.0) {
      await supabase
        .from('tasks')
        .update({ status: 'blocked' })
        .eq('property_id', property.id)
        .eq('status', 'pending');

      await supabase
        .from('properties')
        .update({ status: 'blocked' })
        .eq('id', property.id);
    } else {
      await supabase
        .from('properties')
        .update({ status: 'needs_attention' })
        .eq('id', property.id);
    }
  }
}
