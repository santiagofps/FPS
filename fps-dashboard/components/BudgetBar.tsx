interface Props {
  budget: number;
  spent: number;
}

export function BudgetBar({ budget, spent }: Props) {
  const pct = Math.min(100, Math.round((spent / budget) * 100));
  const color =
    pct >= 100
      ? 'bg-status-blocked'
      : pct >= 95
        ? 'bg-status-warn'
        : pct >= 80
          ? 'bg-amber-400'
          : 'bg-status-ok';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm font-medium text-slate-700">Budget</span>
        <span className="text-sm text-slate-600">
          ${spent.toLocaleString()} / ${budget.toLocaleString()} ({pct}%)
        </span>
      </div>
      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
