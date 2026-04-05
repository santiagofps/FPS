'use client';

import { useEffect, useState } from 'react';
import { getBrowserSupabase } from '@/lib/supabase/client';
import type { ActivityLog } from '@/types';

interface Props {
  propertyId: string;
  initial: ActivityLog[];
}

export function ActivityFeed({ propertyId, initial }: Props) {
  const [items, setItems] = useState<ActivityLog[]>(initial);

  useEffect(() => {
    const supabase = getBrowserSupabase();
    const channel = supabase
      .channel(`activity-${propertyId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'activity_log',
          filter: `property_id=eq.${propertyId}`,
        },
        (payload) => {
          setItems((prev) => [payload.new as ActivityLog, ...prev].slice(0, 50));
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [propertyId]);

  if (items.length === 0) {
    return <p className="text-sm text-slate-500">No activity yet.</p>;
  }

  return (
    <ol className="space-y-2">
      {items.map((a) => (
        <li
          key={a.id}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-medium text-slate-800">{a.action}</span>
            <span className="text-xs text-slate-400">
              {new Date(a.created_at).toLocaleString()}
            </span>
          </div>
          {a.details && <p className="text-slate-600 text-xs">{a.details}</p>}
          <p className="text-xs text-slate-400">by {a.actor}</p>
        </li>
      ))}
    </ol>
  );
}
