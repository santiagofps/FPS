import Link from 'next/link';
import { getServiceSupabase } from '@/lib/supabase/server';
import type { Property, Phase } from '@/types';

export const dynamic = 'force-dynamic';

const PHASES: { key: Phase; label: string }[] = [
  { key: 'find', label: 'Find' },
  { key: 'analyze', label: 'Analyze' },
  { key: 'buy', label: 'Buy' },
  { key: 'fix', label: 'Fix' },
  { key: 'sell', label: 'Sell' },
  { key: 'rent', label: 'Rent' },
];

export default async function PipelinePage() {
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from('properties')
    .select('*')
    .order('updated_at', { ascending: false });

  const byPhase = new Map<Phase, Property[]>();
  for (const p of (data ?? []) as Property[]) {
    const list = byPhase.get(p.phase) ?? [];
    list.push(p);
    byPhase.set(p.phase, list);
  }

  return (
    <div className="p-4 md:p-8">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
          Pipeline
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          All active properties by phase.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {PHASES.map(({ key, label }) => {
          const items = byPhase.get(key) ?? [];
          return (
            <div key={key} className="bg-white rounded-xl border border-slate-200 p-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                {label} · {items.length}
              </h2>
              <ul className="space-y-2">
                {items.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/dashboard/properties/${p.id}`}
                      className="block rounded-lg border border-slate-100 p-2 hover:bg-slate-50"
                    >
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {p.address}
                      </p>
                      {p.stage && (
                        <p className="text-xs text-slate-500 truncate">
                          {p.stage}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
                {items.length === 0 && (
                  <li className="text-xs text-slate-400 text-center py-4">
                    —
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
