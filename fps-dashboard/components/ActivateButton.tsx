'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Props {
  propertyId: string;
}

/**
 * Activate dialog — moves a property into Buy / 03B, scaffolds the first
 * task, and (optionally) registers a single Google Chat webhook for the
 * property's conversation space.
 */
export function ActivateButton({ propertyId }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [contractDate, setContractDate] = useState('');
  const [targetClose, setTargetClose] = useState('');
  const [webhook, setWebhook] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function activate() {
    setBusy(true);
    setError(null);
    try {
      // Send the same URL in all four thread slots so task/decision/
      // completion notifications all land in the one space.
      const webhookTrim = webhook.trim();
      const payload: Record<string, unknown> = {
        contract_date: contractDate || undefined,
        target_close_date: targetClose || undefined,
      };
      if (webhookTrim) {
        payload.webhooks = {
          TC: webhookTrim,
          Construction: webhookTrim,
          Finance: webhookTrim,
          PM: webhookTrim,
        };
      }
      const res = await fetch(`/api/properties/${propertyId}/activate`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const j = await res.json();
      if (!res.ok) {
        setError(j.error ?? 'activation failed');
        return;
      }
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
              Moves the property into Buy / 03B. Scaffolds the first task and
              posts a welcome to the linked Google Chat space.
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
            <label className="text-sm block">
              <span className="block text-slate-700 font-medium mb-1">
                Google Chat webhook URL{' '}
                <span className="font-normal text-slate-400">(optional)</span>
              </span>
              <input
                type="url"
                placeholder="https://chat.googleapis.com/v1/spaces/…"
                value={webhook}
                onChange={(e) => setWebhook(e.target.value)}
                className="w-full rounded border border-slate-300 px-2 py-1 text-sm"
              />
              <span className="block text-xs text-slate-500 mt-1">
                All task and decision messages for this property will post to
                this single space.
              </span>
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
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
