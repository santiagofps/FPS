'use client';

import { useState } from 'react';
import type { Task } from '@/types';
import { DecisionModal } from './DecisionModal';

interface TaskWithProperty extends Task {
  properties?: { address: string; phase: string; stage: string | null } | null;
}

interface Props {
  task: TaskWithProperty;
  onOptimisticComplete?: (id: string) => void;
}

export function TaskCard({ task, onOptimisticComplete }: Props) {
  const [busy, setBusy] = useState(false);
  const [showDecision, setShowDecision] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function complete() {
    if (task.type === 'decision') {
      setShowDecision(true);
      return;
    }
    setBusy(true);
    setError(null);
    onOptimisticComplete?.(task.id);
    try {
      const res = await fetch(`/api/tasks/${task.id}/complete`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ completed_by: 'dashboard' }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? 'failed');
      }
    } finally {
      setBusy(false);
    }
  }

  async function answer(ans: 'yes' | 'no') {
    setBusy(true);
    onOptimisticComplete?.(task.id);
    try {
      await fetch(`/api/tasks/${task.id}/decision`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ answer: ans, completed_by: 'dashboard' }),
      });
    } finally {
      setBusy(false);
      setShowDecision(false);
    }
  }

  const isDecision = task.type === 'decision';
  const addr = task.properties?.address ?? '';

  return (
    <li
      className={`rounded-xl border bg-white p-4 shadow-sm ${
        isDecision ? 'border-amber-300' : 'border-slate-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {isDecision && (
              <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                DECISION
              </span>
            )}
            <span className="text-xs font-medium text-slate-500">
              {task.assigned_person ?? task.assigned_role}
            </span>
            {task.due_date && (
              <span className="text-xs text-slate-500">
                Due {task.due_date}
              </span>
            )}
          </div>
          <h3 className="mt-1 font-semibold text-slate-900 truncate">
            {isDecision ? task.decision_question ?? task.title : task.title}
          </h3>
          {addr && (
            <p className="text-sm text-slate-500 truncate">🏠 {addr}</p>
          )}
        </div>
        <button
          onClick={complete}
          disabled={busy}
          className={`shrink-0 rounded-lg px-4 font-medium text-white disabled:opacity-50 ${
            isDecision
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-brand-accent hover:bg-blue-700'
          }`}
        >
          {isDecision ? 'Answer' : 'Done'}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      {showDecision && (
        <DecisionModal
          question={task.decision_question ?? task.title}
          onAnswer={answer}
          onCancel={() => setShowDecision(false)}
          busy={busy}
        />
      )}
    </li>
  );
}
