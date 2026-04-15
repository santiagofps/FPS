import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { createTaskFromFlowStep } from '@/lib/flow/scaffold';
import { postToGChat } from '@/lib/gchat/notify';
import type { Property, FlowStep, GChatThread } from '@/types';

/**
 * Activate a property: move into Buy phase (03B - Under Contract),
 * scaffold all 03B tasks, post welcome to each GChat thread, flip status
 * to on_track.
 *
 * Body (optional): { contract_date, target_close_date, webhooks: { TC, Construction, Finance, PM } }
 */
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      contract_date?: string;
      target_close_date?: string;
      webhooks?: Partial<Record<GChatThread, string>>;
    };

    const supabase = getServiceSupabase();
    const { data: propRow } = await supabase
      .from('properties')
      .select('*')
      .eq('id', params.id)
      .single();

    if (!propRow) {
      return NextResponse.json(
        { data: null, error: 'not found' },
        { status: 404 }
      );
    }

    // 1. Save webhooks if provided
    if (body.webhooks) {
      for (const [thread, url] of Object.entries(body.webhooks)) {
        if (!url) continue;
        await supabase.from('property_gchat_webhooks').upsert(
          {
            property_id: params.id,
            thread_name: thread as GChatThread,
            webhook_url: url,
          },
          { onConflict: 'property_id,thread_name' }
        );
      }
    }

    // 2. Update property: phase=buy, stage=03B, status=on_track
    const { data: property } = await supabase
      .from('properties')
      .update({
        phase: 'buy',
        stage: '03B - Under Contract',
        status: 'on_track',
        contract_date: body.contract_date ?? propRow.contract_date,
        target_close_date: body.target_close_date ?? propRow.target_close_date,
      })
      .eq('id', params.id)
      .select('*')
      .single();

    if (!property) {
      return NextResponse.json(
        { data: null, error: 'activation failed' },
        { status: 500 }
      );
    }

    // 3a. Block any pending tasks left over from earlier phases (Find /
    // Analyze). This avoids the trap where activation scaffolds a Buy
    // task while stale Find/Analyze tasks still sit in the queue — which
    // previously led to duplicate and phase-mismatched tasks.
    await supabase
      .from('tasks')
      .update({ status: 'blocked', updated_at: new Date().toISOString() })
      .eq('property_id', params.id)
      .in('status', ['pending', 'in_progress']);

    // 3b. Scaffold: create just the first 03B task; subsequent tasks auto-fire on completion.
    const { data: firstStep } = await supabase
      .from('flow_steps')
      .select('*')
      .eq('phase', 'buy')
      .eq('stage', '03B - Under Contract')
      .order('step_number', { ascending: true })
      .limit(1)
      .maybeSingle();

    if (firstStep) {
      await createTaskFromFlowStep(property as Property, firstStep as FlowStep);
    }

    // 4. Welcome message to each configured thread
    const welcome = `🚀 FPS Dashboard activated for ${property.address}.\nTasks will flow into this thread as they become due.`;
    for (const t of ['TC', 'Construction', 'Finance', 'PM'] as GChatThread[]) {
      await postToGChat({ propertyId: params.id, thread: t, text: welcome });
    }

    await supabase.from('activity_log').insert({
      property_id: params.id,
      action: 'phase_advanced',
      actor: 'team',
      details: 'Activated → Buy / 03B - Under Contract',
    });

    return NextResponse.json({ data: property, error: null });
  } catch (err) {
    console.error('[POST /properties/:id/activate]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
