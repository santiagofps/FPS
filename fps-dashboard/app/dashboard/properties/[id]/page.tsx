import { notFound } from 'next/navigation';
import { getServiceSupabase } from '@/lib/supabase/server';
import type { Property, Task, ActivityLog } from '@/types';
import { TaskListRealtime } from '@/components/TaskListRealtime';
import { BudgetBar } from '@/components/BudgetBar';
import { ActivityFeed } from '@/components/ActivityFeed';
import { ActivateButton } from '@/components/ActivateButton';
import { WebhookSettings } from '@/components/WebhookSettings';

export const dynamic = 'force-dynamic';

export default async function PropertyDetail({
  params,
}: {
  params: { id: string };
}) {
  const supabase = getServiceSupabase();
  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!property) notFound();
  const p = property as Property;

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*, properties(address, phase, stage)')
    .eq('property_id', params.id)
    .in('status', ['pending', 'in_progress'])
    .order('created_at', { ascending: true });

  const { data: activity } = await supabase
    .from('activity_log')
    .select('*')
    .eq('property_id', params.id)
    .order('created_at', { ascending: false })
    .limit(50);

  const { data: webhookRow } = await supabase
    .from('property_gchat_webhooks')
    .select('webhook_url')
    .eq('property_id', params.id)
    .limit(1)
    .maybeSingle();

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <header>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              {p.address}
            </h1>
            <p className="text-sm text-slate-500 uppercase tracking-wide mt-1">
              {p.phase} {p.stage && `• ${p.stage}`}
            </p>
          </div>
          {p.phase !== 'buy' && p.phase !== 'fix' && p.phase !== 'sell' && (
            <ActivateButton propertyId={p.id} />
          )}
        </div>
      </header>

      {p.budget != null && (
        <BudgetBar budget={p.budget} spent={p.budget_spent ?? 0} />
      )}

      <WebhookSettings
        propertyId={p.id}
        initialWebhookUrl={webhookRow?.webhook_url ?? null}
      />

      <section>
        <h2 className="text-lg font-semibold mb-3 text-slate-900">Open tasks</h2>
        <TaskListRealtime
          propertyId={p.id}
          initialTasks={(tasks ?? []) as unknown as Task[]}
        />
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3 text-slate-900">Activity</h2>
        <ActivityFeed
          propertyId={p.id}
          initial={(activity ?? []) as ActivityLog[]}
        />
      </section>
    </div>
  );
}
