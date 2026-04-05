import { getServiceSupabase } from '@/lib/supabase/server';
import type { Task } from '@/types';
import { TaskListRealtime } from '@/components/TaskListRealtime';

export const dynamic = 'force-dynamic';

export default async function DashboardHome() {
  const supabase = getServiceSupabase();
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*, properties(address, phase, stage)')
    .in('status', ['pending', 'in_progress'])
    .order('due_date', { ascending: true, nullsFirst: false })
    .order('created_at', { ascending: false })
    .limit(200);

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
          My Tasks
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          All open tasks across every active property.
        </p>
      </header>

      <TaskListRealtime initialTasks={(tasks ?? []) as unknown as Task[]} />
    </div>
  );
}
