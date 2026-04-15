'use client';

import { useState } from 'react';

interface Props {
  propertyId: string;
  initialWebhookUrl: string | null;
}

/**
 * Inline settings widget on the property page for setting/clearing the
 * single Google Chat webhook URL that receives all task / decision /
 * completion notifications for this property.
 */
export function WebhookSettings({ propertyId, initialWebhookUrl }: Props) {
  const [url, setUrl] = useState(initialWebhookUrl ?? '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [editing, setEditing] = useState(initialWebhookUrl == null);

  async function save() {
    setBusy(true);
    setMsg(null);
    setErr(null);
    try {
      const res = await fetch(`/api/properties/${propertyId}/webhook`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ webhook_url: url.trim() }),
      });
      const j = await res.json();
      if (!res.ok) {
        setErr(j.error ?? 'save failed');
        return;
      }
      setMsg('Saved.');
      setEditing(false);
    } finally {
      setBusy(false);
    }
  }

  async function sendTest() {
    setBusy(true);
    setMsg(null);
    setErr(null);
    try {
      const res = await fetch('/api/notifications/send', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          property_id: propertyId,
          thread: 'TC',
          text: 'FPS Dashboard — test message ✅',
        }),
      });
      const j = await res.json();
      if (!res.ok || !j.data?.sent) {
        setErr('Test failed — check the URL');
        return;
      }
      setMsg('Test message sent.');
    } finally {
      setBusy(false);
    }
  }

  async function clear() {
    if (!confirm('Remove the Google Chat webhook for this property?')) return;
    setBusy(true);
    setMsg(null);
    setErr(null);
    try {
      await fetch(`/api/properties/${propertyId}/webhook`, { method: 'DELETE' });
      setUrl('');
      setEditing(true);
      setMsg('Webhook removed.');
    } finally {
      setBusy(false);
    }
  }

  const preview =
    initialWebhookUrl && initialWebhookUrl.length > 80
      ? initialWebhookUrl.slice(0, 80) + '…'
      : initialWebhookUrl;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-slate-700">
          Google Chat webhook
        </h3>
        {!editing && initialWebhookUrl && (
          <div className="flex gap-2">
            <button
              onClick={sendTest}
              disabled={busy}
              className="text-xs text-slate-500 hover:text-slate-700 underline"
            >
              Send test
            </button>
            <button
              onClick={() => setEditing(true)}
              className="text-xs text-brand-accent hover:underline"
            >
              Edit
            </button>
            <button
              onClick={clear}
              className="text-xs text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <div className="space-y-2">
          <input
            type="url"
            placeholder="https://chat.googleapis.com/v1/spaces/…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm font-mono"
          />
          <div className="flex gap-2">
            <button
              onClick={save}
              disabled={busy || !url.trim()}
              className="rounded-lg bg-brand-accent text-white text-sm px-4 py-1.5 disabled:opacity-50"
            >
              {busy ? 'Saving…' : 'Save'}
            </button>
            {initialWebhookUrl && (
              <button
                onClick={() => {
                  setUrl(initialWebhookUrl);
                  setEditing(false);
                  setErr(null);
                  setMsg(null);
                }}
                className="rounded-lg border border-slate-300 text-sm px-4 py-1.5"
              >
                Cancel
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500">
            All notifications for this property (tasks, decisions, completions,
            budget alerts) will post to this URL.
          </p>
        </div>
      ) : (
        <p className="text-xs font-mono text-slate-600 break-all">{preview}</p>
      )}

      {msg && <p className="mt-2 text-xs text-status-ok">{msg}</p>}
      {err && <p className="mt-2 text-xs text-red-600">{err}</p>}
    </div>
  );
}
