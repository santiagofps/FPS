'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Props {
  propertyId: string;
}

type Thread = 'TC' | 'Construction' | 'Finance' | 'PM';

export function ActivateButton({ propertyId }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [contractDate, setContractDate] = useState('');
  const [targetClose, setTargetClose] = useState('');
  const [webhooks, setWebhooks] = useState<Record<Thread, string>>({
    TC: '',
    Construction: '',
    Finance: '',
    PM: '',
  });

  async function activate() {
    setBusy(true);
    try {
      await fetch(`/api/properties/${propertyId}/activate`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          contract_date: contractDate || undefined,
          target_close_date: targetClose || undefined,
          webhooks: Object.fromEntries(
            Object.entries(webhooks).filter(([, v]) => v.trim())
          ),
        }),
      });
      setOpen(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-status-ok text-white font-medium px-4 hover:opacity-90"
      >
        Activate (Go Under Contract)
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-lg font-bold">Activate Property</h2>
            <p className="text-sm text-slate-500">
              Moves property into Buy / 03B. Scaffolds first task and posts a
              welcome to each configured thread.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-sm">
                <span className="block text-slate-600 mb-1">Contract date</span>
                <input
                  type="date"
                  value={contractDate}
                  onChange={(e) => setContractDate(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2 py-1"
                />
              </label>
              <label className="text-sm">
                <span className="block text-slate-600 mb-1">Target close</span>
                <input
                  type="date"
                  value={targetClose}
                  onChange={(e) => setTargetClose(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2 py-1"
                />
              </label>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">
                GChat webhook URLs (optional)
              </p>
              {(['TC', 'Construction', 'Finance', 'PM'] as Thread[]).map((t) => (
                <input
                  key={t}
                  type="url"
                  placeholder={`${t} thread webhook`}
                  value={webhooks[t]}
                  onChange={(e) =>
                    setWebhooks((w) => ({ ...w, [t]: e.target.value }))
                  }
                  className="w-full rounded border border-slate-300 px-2 py-1 text-sm"
                />
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-slate-300 px-4"
              >
                Cancel
              </button>
              <button
                onClick={activate}
                disabled={busy}
                className="flex-1 rounded-lg bg-status-ok text-white font-medium px-4 disabled:opacity-50"
              >
                {busy ? 'Activating…' : 'Activate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
