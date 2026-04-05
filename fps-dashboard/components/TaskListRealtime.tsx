'use client';

import { useEffect, useState } from 'react';
import { getBrowserSupabase } from '@/lib/supabase/client';
import type { Task } from '@/types';
import { TaskCard } from './TaskCard';

interface Props {
  initialTasks: Task[];
  propertyId?: string;
}

/**
 * Task list with Supabase Realtime updates.
 * Subscribes to the `tasks` table and reconciles inserts/updates/deletes.
 */
export function TaskListRealtime({ initialTasks, propertyId }: Props) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  useEffect(() => {
    const supabase = getBrowserSupabase();
    const channel = supabase
      .channel('tasks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tasks',
          ...(propertyId && { filter: `property_id=eq.${propertyId}` }),
        },
        (payload) => {
          setTasks((prev) => {
            if (payload.eventType === 'INSERT') {
              const t = payload.new as Task;
              if (t.status === 'complete') return prev;
              return [t, ...prev];
            }
            if (payload.eventType === 'UPDATE') {
              const t = payload.new as Task;
              if (t.status === 'complete' || t.status === 'blocked') {
                return prev.filter((x) => x.id !== t.id);
              }
              return prev.map((x) => (x.id === t.id ? t : x));
            }
            if (payload.eventType === 'DELETE') {
              const t = payload.old as Task;
              return prev.filter((x) => x.id !== t.id);
            }
            return prev;
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [propertyId]);

  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
        No open tasks. 🎉
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onOptimisticComplete={(id) =>
            setTasks((prev) => prev.filter((t) => t.id !== id))
          }
        />
      ))}
    </ul>
  );
}
