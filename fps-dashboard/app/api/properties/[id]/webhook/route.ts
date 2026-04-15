import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';

/**
 * GET:   return the single webhook URL configured for this property (or null).
 * PUT:   set/replace the webhook URL (applies to all 4 thread slots so every
 *        notification for this property goes to the same space).
 * DELETE: remove all webhooks for this property.
 *
 * This is the post-activation counterpart of the webhook field in the
 * Activate dialog. Lets you wire up or rotate a Google Chat webhook
 * without touching SQL.
 */
const THREADS = ['TC', 'Construction', 'Finance', 'PM'] as const;

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from('property_gchat_webhooks')
    .select('webhook_url')
    .eq('property_id', params.id)
    .limit(1);
  if (error) {
    return NextResponse.json(
      { data: null, error: error.message },
      { status: 500 }
    );
  }
  return NextResponse.json({
    data: { webhook_url: data?.[0]?.webhook_url ?? null },
    error: null,
  });
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json()) as { webhook_url?: string };
    const url = (body.webhook_url ?? '').trim();
    if (!url) {
      return NextResponse.json(
        { data: null, error: 'webhook_url required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Upsert one row per thread slot so the existing postToGChat lookup
    // always finds a match regardless of which role fires the event.
    const rows = THREADS.map((thread) => ({
      property_id: params.id,
      thread_name: thread,
      webhook_url: url,
    }));

    const { error } = await supabase
      .from('property_gchat_webhooks')
      .upsert(rows, { onConflict: 'property_id,thread_name' });

    if (error) {
      return NextResponse.json(
        { data: null, error: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json({ data: { webhook_url: url }, error: null });
  } catch {
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = getServiceSupabase();
  const { error } = await supabase
    .from('property_gchat_webhooks')
    .delete()
    .eq('property_id', params.id);
  if (error) {
    return NextResponse.json(
      { data: null, error: error.message },
      { status: 500 }
    );
  }
  return NextResponse.json({ data: { ok: true }, error: null });
}
