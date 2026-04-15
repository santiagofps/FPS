/**
 * Google Chat incoming webhook client.
 *
 * Each property has up to 4 threads (TC, Construction, Finance, PM),
 * stored in `property_gchat_webhooks`. A single top-level GChat space
 * holds all four; the `thread_name` maps to an existing thread/webhook
 * URL that the operator configures once per property.
 */

import type { Task, Property, GChatThread } from '@/types';
import { getServiceSupabase } from '@/lib/supabase/server';

interface SendArgs {
  propertyId: string;
  thread: GChatThread;
  text: string;
}

/**
 * POST a plain-text message to the given property's thread webhook.
 * Returns the webhook response JSON, or null if webhook not configured.
 */
export async function postToGChat(args: SendArgs): Promise<unknown | null> {
  const supabase = getServiceSupabase();

  // Look up any webhook for this property. We first try the exact thread
  // requested; if none exists we fall back to any configured webhook for
  // the property. This lets a property use a single space/URL for all
  // communication without needing to fill in four identical fields.
  const { data: hooks, error } = await supabase
    .from('property_gchat_webhooks')
    .select('webhook_url, thread_name')
    .eq('property_id', args.propertyId);

  if (error) {
    console.error('[gchat] webhook lookup failed', error);
  }

  const exact = hooks?.find((h) => h.thread_name === args.thread);
  const fallback = hooks?.[0];
  const url =
    exact?.webhook_url ??
    fallback?.webhook_url ??
    process.env.GCHAT_DEFAULT_WEBHOOK;

  if (!url) {
    console.warn(
      `[gchat] no webhook configured for property=${args.propertyId}; skipping`
    );
    return null;
  }

  // Thread all messages for a property under a single Google Chat thread.
  // This requires two pieces:
  //   1. `messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD` on the URL
  //      — tells Chat to post as a reply to an existing thread, or start
  //      a new one if none exists with our key.
  //   2. `thread.threadKey` in the body — a stable per-property key so
  //      every subsequent message lands under the same thread.
  const threadedUrl = appendQueryParam(
    url,
    'messageReplyOption',
    'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD'
  );

  const body = {
    text: args.text,
    thread: { threadKey: `property-${args.propertyId}` },
  };

  try {
    const res = await fetch(threadedUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error(
        `[gchat] POST failed ${res.status}: ${await res.text().catch(() => '')}`
      );
      return null;
    }
    return await res.json().catch(() => ({}));
  } catch (err) {
    console.error('[gchat] fetch threw', err);
    return null;
  }
}

function appendQueryParam(url: string, key: string, value: string): string {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
}

export function formatTaskAssigned(task: Task, property: Property): string {
  const lines = [
    '━━━━━━━━━━━━━━━━',
    `📋 ${task.title}`,
    `🏠 ${property.address}`,
    `👤 ${task.assigned_person ?? task.assigned_role}`,
  ];
  if (task.due_date) lines.push(`📅 Due: ${task.due_date}`);
  lines.push('━━━━━━━━━━━━━━━━');
  lines.push('Reply "done" to complete, or add a note.');
  return lines.join('\n');
}

export function formatDecision(task: Task, property: Property): string {
  return [
    '━━━━━━━━━━━━━━━━',
    `🔀 ${task.decision_question ?? task.title}`,
    `🏠 ${property.address}`,
    '━━━━━━━━━━━━━━━━',
    'Reply "yes" or "no"',
  ].join('\n');
}

export function formatTaskCompleted(task: Task, property: Property): string {
  return `✅ ${task.title} — ${property.address}${task.completed_by ? ` (by ${task.completed_by})` : ''}`;
}

export function formatBudgetAlert(
  property: Property,
  percent: number
): string {
  return [
    '⚠️ BUDGET ALERT',
    `🏠 ${property.address}`,
    `Spent ${percent.toFixed(0)}% of budget ($${property.budget_spent ?? 0} / $${property.budget ?? 0})`,
  ].join('\n');
}
