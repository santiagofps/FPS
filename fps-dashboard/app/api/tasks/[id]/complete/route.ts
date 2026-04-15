import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { advanceFlowFromTask } from '@/lib/flow/scaffold';
import {
  postToGChat,
  formatTaskCompleted,
} from '@/lib/gchat/notify';
import type { Task, Property, GChatThread } from '@/types';

/**
 * Mark a task complete, trigger the next flow step, and post to GChat.
 *
 * Body: { completed_by?: string, notes?: string }
 */
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      completed_by?: string;
      notes?: string;
    };
    const supabase = getServiceSupabase();

    const { data: current } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', params.id)
      .single();

    if (!current) {
      return NextResponse.json(
        { data: null, error: 'not found' },
        { status: 404 }
      );
    }

    if (current.status === 'complete') {
      return NextResponse.json({ data: current, error: null });
    }

    if (current.type === 'decision') {
      return NextResponse.json(
        { data: null, error: 'decision tasks must use /decision endpoint' },
        { status: 400 }
      );
    }

    // Atomic conditional update: only flip pending/in-progress → complete.
    // If a concurrent request already completed this task we get 0 rows
    // back and bail out, which prevents the flow engine from scaffolding
    // two copies of the next task.
    const { data: task } = await supabase
      .from('tasks')
      .update({
        status: 'complete',
        completed_at: new Date().toISOString(),
        completed_by: body.completed_by ?? null,
        notes: body.notes ?? current.notes,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id)
      .in('status', ['pending', 'in_progress'])
      .select('*')
      .maybeSingle();

    if (!task) {
      // Another request beat us to it — return current state, do not advance.
      return NextResponse.json({ data: current, error: null });
    }

    // Log + notify + advance
    const { data: property } = await supabase
      .from('properties')
      .select('*')
      .eq('id', task.property_id)
      .single();

    await supabase.from('activity_log').insert({
      property_id: task.property_id,
      task_id: task.id,
      action: 'task_completed',
      actor: body.completed_by ?? 'team',
      details: task.title,
    });

    if (property && task.gchat_thread_key) {
      await postToGChat({
        propertyId: task.property_id,
        thread: task.gchat_thread_key as GChatThread,
        text: formatTaskCompleted(task as Task, property as Property),
      });
    }

    const nextTask = await advanceFlowFromTask(task as Task);

    return NextResponse.json({
      data: { task, next_task: nextTask },
      error: null,
    });
  } catch (err) {
    console.error('[POST /tasks/:id/complete]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
