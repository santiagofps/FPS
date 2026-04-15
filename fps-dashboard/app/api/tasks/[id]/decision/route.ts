import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { advanceFlowFromTask } from '@/lib/flow/scaffold';
import type { DecisionAnswer, Task } from '@/types';

/**
 * Answer a decision task (yes/no) and advance to the correct branch.
 *
 * Body: { answer: 'yes' | 'no', completed_by?: string }
 */
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json()) as {
      answer?: DecisionAnswer;
      completed_by?: string;
    };
    if (body.answer !== 'yes' && body.answer !== 'no') {
      return NextResponse.json(
        { data: null, error: 'answer must be yes or no' },
        { status: 400 }
      );
    }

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
    if (current.type !== 'decision') {
      return NextResponse.json(
        { data: null, error: 'not a decision task' },
        { status: 400 }
      );
    }

    // Atomic conditional update: only flip pending/in-progress → complete.
    // Prevents races that would otherwise branch the flow twice.
    const { data: task } = await supabase
      .from('tasks')
      .update({
        status: 'complete',
        completed_at: new Date().toISOString(),
        completed_by: body.completed_by ?? null,
        decision_answer: body.answer,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id)
      .in('status', ['pending', 'in_progress'])
      .select('*')
      .maybeSingle();

    if (!task) {
      return NextResponse.json({ data: current, error: null });
    }

    await supabase.from('activity_log').insert({
      property_id: task.property_id,
      task_id: task.id,
      action: 'decision_answered',
      actor: body.completed_by ?? 'team',
      details: `${task.title} → ${body.answer}`,
    });

    const nextTask = await advanceFlowFromTask(task as Task, body.answer);

    return NextResponse.json({
      data: { task, next_task: nextTask },
      error: null,
    });
  } catch (err) {
    console.error('[POST /tasks/:id/decision]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
