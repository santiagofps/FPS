import Link from 'next/link';
import { getServiceSupabase } from '@/lib/supabase/server';
import type { Property } from '@/types';
import { NewPropertyButton } from '@/components/NewPropertyButton';

export const dynamic = 'force-dynamic';

const STATUS_COLOR: Record<string, string> = {
  on_track: 'bg-status-ok text-white',
  needs_attention: 'bg-status-warn text-white',
  blocked: 'bg-status-blocked text-white',
  complete: 'bg-status-done text-white',
};

export default async function PropertiesPage() {
  const supabase = getServiceSupabase();
  const { data: properties } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <header className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Properties
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            All active deals in the pipeline.
          </p>
        </div>
        <NewPropertyButton />
      </header>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(properties as Property[] | null)?.map((p) => (
          <li key={p.id}>
            <Link
              href={`/dashboard/properties/${p.id}`}
              className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h2 className="font-semibold text-slate-900 truncate">
                  {p.address}
                </h2>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded ${
                    STATUS_COLOR[p.status] ?? 'bg-slate-200'
                  }`}
                >
                  {p.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-500 uppercase tracking-wide">
                {p.phase} {p.stage && `• ${p.stage}`}
              </p>
              {p.budget != null && (
                <p className="mt-2 text-sm text-slate-600">
                  Budget: ${p.budget_spent ?? 0} / ${p.budget}
                </p>
              )}
            </Link>
          </li>
        )) ?? (
          <li className="col-span-full text-slate-500 text-center py-12">
            No properties yet.
          </li>
        )}
      </ul>
    </div>
  );
}
