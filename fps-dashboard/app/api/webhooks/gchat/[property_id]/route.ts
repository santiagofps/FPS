import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { advanceFlowFromTask } from '@/lib/flow/scaffold';
import type { Task, DecisionAnswer } from '@/types';

/**
 * Inbound Google Chat webhook.
 *
 * Google Chat bot/app posts here when a user replies in a property thread.
 * We parse the message body for:
 *   - "done"       → mark latest pending task for that thread as complete
 *   - "yes" / "no" → answer latest pending decision task
 *
 * The chat app must include `user.displayName` and `thread.name` (or the
 * thread identifier we stored in `gchat_thread_key`). Unknown messages
 * are logged and ignored.
 */

interface GChatEvent {
  type?: string;
  message?: {
    text?: string;
    thread?: { name?: string };
    sender?: { displayName?: string };
  };
}

export async function POST(
  req: Request,
  { params }: { params: { property_id: string } }
) {
  try {
    const event = (await req.json()) as GChatEvent;
    const rawText = event.message?.text?.trim().toLowerCase() ?? '';
    const sender = event.message?.sender?.displayName ?? 'gchat user';

    if (!rawText) {
      return NextResponse.json({ data: null, error: 'empty message' });
    }

    // Strip bot @-mentions
    const text = rawText.replace(/@\S+/g, '').trim();
    const supabase = getServiceSupabase();

    // Find the most recent pending task for this property.
    const { data: pending } = await supabase
      .from('tasks')
      .select('*')
      .eq('property_id', params.property_id)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      .limit(1);

    const task = (pending?.[0] ?? null) as Task | null;

    if (!task) {
      return NextResponse.json({
        data: { action: 'noop', reason: 'no pending task' },
        error: null,
      });
    }

    // "done"
    if (/\bdone\b/.test(text) && task.type !== 'decision') {
      await supabase
        .from('tasks')
        .update({
          status: 'complete',
          completed_at: new Date().toISOString(),
          completed_by: sender,
        })
        .eq('id', task.id);

      await supabase.from('activity_log').insert({
        property_id: params.property_id,
        task_id: task.id,
        action: 'task_completed',
        actor: sender,
        details: `via gchat: ${task.title}`,
      });

      await advanceFlowFromTask(task);
      return NextResponse.json({
        data: { action: 'completed', task_id: task.id },
        error: null,
      });
    }

    // "yes" / "no"
    const yesNo: DecisionAnswer | null = /\byes\b/.test(text)
      ? 'yes'
      : /\bno\b/.test(text)
        ? 'no'
        : null;

    if (yesNo && task.type === 'decision') {
      await supabase
        .from('tasks')
        .update({
          status: 'complete',
          completed_at: new Date().toISOString(),
          completed_by: sender,
          decision_answer: yesNo,
        })
        .eq('id', task.id);

      await supabase.from('activity_log').insert({
        property_id: params.property_id,
        task_id: task.id,
        action: 'decision_answered',
        actor: sender,
        details: `via gchat: ${task.title} → ${yesNo}`,
      });

      await advanceFlowFromTask(task, yesNo);
      return NextResponse.json({
        data: { action: 'decided', answer: yesNo },
        error: null,
      });
    }

    // Unrecognized — treat as a note on the latest task.
    await supabase
      .from('tasks')
      .update({ notes: text })
      .eq('id', task.id);

    return NextResponse.json({ data: { action: 'note' }, error: null });
  } catch (err) {
    console.error('[POST /webhooks/gchat/:property_id]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
