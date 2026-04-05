'use client';

interface Props {
  question: string;
  onAnswer: (a: 'yes' | 'no') => void;
  onCancel: () => void;
  busy?: boolean;
}

export function DecisionModal({ question, onAnswer, onCancel, busy }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4"
      >
        <h2 className="text-lg font-semibold text-slate-900">{question}</h2>
        <div className="flex gap-3">
          <button
            onClick={() => onAnswer('yes')}
            disabled={busy}
            className="flex-1 rounded-lg bg-status-ok text-white font-semibold py-3 disabled:opacity-50"
          >
            Yes
          </button>
          <button
            onClick={() => onAnswer('no')}
            disabled={busy}
            className="flex-1 rounded-lg bg-status-blocked text-white font-semibold py-3 disabled:opacity-50"
          >
            No
          </button>
        </div>
        <button
          onClick={onCancel}
          className="w-full text-sm text-slate-500 hover:text-slate-700"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
