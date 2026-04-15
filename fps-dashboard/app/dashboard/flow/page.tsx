import { getServiceSupabase } from '@/lib/supabase/server';
import type { FlowStep, Phase } from '@/types';

export const dynamic = 'force-dynamic';

const PHASE_LABEL: Record<Phase, string> = {
  find: 'Find',
  analyze: 'Analyze',
  buy: 'Buy',
  fix: 'Fix',
  sell: 'Sell',
  rent: 'Rent',
};

const PHASE_ORDER: Phase[] = ['find', 'analyze', 'buy', 'fix', 'sell', 'rent'];

const PHASE_COLOR: Record<Phase, string> = {
  find: 'bg-slate-100 text-slate-700',
  analyze: 'bg-blue-100 text-blue-800',
  buy: 'bg-indigo-100 text-indigo-800',
  fix: 'bg-amber-100 text-amber-800',
  sell: 'bg-emerald-100 text-emerald-800',
  rent: 'bg-violet-100 text-violet-800',
};

interface StepMapRow {
  id: string;
  phase: Phase;
  stage: string;
  step_number: number;
  title: string;
}

function describeRef(
  map: Map<string, StepMapRow>,
  id: string | null
): React.ReactNode {
  if (!id) return <span className="text-red-500">— end of flow —</span>;
  const s = map.get(id);
  if (!s) return <span className="text-red-500">missing step ({id})</span>;
  return (
    <span>
      <span
        className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold uppercase mr-1 ${PHASE_COLOR[s.phase]}`}
      >
        {PHASE_LABEL[s.phase]}
      </span>
      <span className="text-slate-500">
        {s.stage} / step {s.step_number}
      </span>{' '}
      — <span className="font-medium">{s.title}</span>
    </span>
  );
}

export default async function FlowPage() {
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from('flow_steps')
    .select('*')
    .order('phase', { ascending: true })
    .order('stage', { ascending: true })
    .order('step_number', { ascending: true });

  const steps = (data ?? []) as FlowStep[];
  const byId = new Map<string, StepMapRow>(
    steps.map((s) => [
      s.id,
      {
        id: s.id,
        phase: s.phase,
        stage: s.stage,
        step_number: s.step_number,
        title: s.title,
      },
    ])
  );

  // Group: phase -> stage -> steps[]
  const grouped: Record<string, Record<string, FlowStep[]>> = {};
  for (const s of steps) {
    grouped[s.phase] = grouped[s.phase] ?? {};
    grouped[s.phase][s.stage] = grouped[s.phase][s.stage] ?? [];
    grouped[s.phase][s.stage].push(s);
  }

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
          Flow Map
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Every step, decision, and branch in the full property workflow.
          {' '}Total: {steps.length} steps.
        </p>
      </header>

      {PHASE_ORDER.map((phase) => {
        const stages = grouped[phase];
        if (!stages) return null;
        return (
          <section key={phase} className="space-y-4">
            <h2 className="flex items-center gap-2">
              <span
                className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${PHASE_COLOR[phase]}`}
              >
                {PHASE_LABEL[phase]}
              </span>
              <span className="text-lg font-semibold text-slate-800">
                Phase
              </span>
            </h2>

            {Object.entries(stages).map(([stage, stageSteps]) => (
              <div
                key={stage}
                className="rounded-xl border border-slate-200 bg-white"
              >
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 rounded-t-xl">
                  <h3 className="text-sm font-semibold text-slate-700">
                    {stage}
                  </h3>
                </div>
                <ol className="divide-y divide-slate-100">
                  {stageSteps.map((s) => (
                    <li key={s.id} className="px-4 py-3">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm font-semibold text-slate-700">
                          {s.step_number}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-medium text-slate-900">
                              {s.title}
                            </h4>
                            {s.type === 'decision' && (
                              <span className="text-[10px] font-bold uppercase text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                                DECISION
                              </span>
                            )}
                            <span className="text-[10px] uppercase text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                              {s.default_role}
                            </span>
                            {s.gchat_thread && (
                              <span className="text-[10px] uppercase text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                                #{s.gchat_thread}
                              </span>
                            )}
                            {s.sla_hours != null && (
                              <span className="text-[10px] uppercase text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                                SLA {s.sla_hours}h
                              </span>
                            )}
                          </div>

                          {s.description && (
                            <p className="text-xs text-slate-500 mt-1">
                              {s.description}
                            </p>
                          )}

                          {s.type === 'decision' ? (
                            <div className="mt-2 space-y-1 text-xs">
                              {s.decision_question && (
                                <p className="italic text-slate-600 mb-1">
                                  “{s.decision_question}”
                                </p>
                              )}
                              <div className="pl-3 border-l-2 border-emerald-300">
                                <span className="font-semibold text-emerald-700">
                                  if YES →{' '}
                                </span>
                                {describeRef(byId, s.next_step_if_yes_id)}
                              </div>
                              <div className="pl-3 border-l-2 border-red-300">
                                <span className="font-semibold text-red-700">
                                  if NO →{' '}
                                </span>
                                {describeRef(byId, s.next_step_if_no_id)}
                              </div>
                            </div>
                          ) : (
                            <div className="mt-2 text-xs pl-3 border-l-2 border-slate-300">
                              <span className="font-semibold text-slate-700">
                                then →{' '}
                              </span>
                              {describeRef(byId, s.next_step_id)}
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
