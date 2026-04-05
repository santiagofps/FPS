import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { scaffoldInitialTaskForProperty } from '@/lib/flow/scaffold';
import type { Property } from '@/types';

export async function GET() {
  const supabase = getServiceSupabase();
  const { data: properties, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ data: null, error: error.message }, { status: 500 });
  }

  // Attach task counts per property
  const { data: tasks } = await supabase
    .from('tasks')
    .select('property_id, status');

  const counts = new Map<string, { pending: number; blocked: number }>();
  for (const t of tasks ?? []) {
    const row = counts.get(t.property_id) ?? { pending: 0, blocked: 0 };
    if (t.status === 'pending' || t.status === 'in_progress') row.pending++;
    if (t.status === 'blocked') row.blocked++;
    counts.set(t.property_id, row);
  }

  const enriched = (properties as Property[]).map((p) => ({
    ...p,
    task_counts: counts.get(p.id) ?? { pending: 0, blocked: 0 },
  }));

  return NextResponse.json({ data: enriched, error: null });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Property>;
    if (!body.address) {
      return NextResponse.json(
        { data: null, error: 'address is required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();
    const { data: property, error } = await supabase
      .from('properties')
      .insert({
        address: body.address,
        phase: body.phase ?? 'find',
        stage: body.stage ?? null,
        assigned_closer: body.assigned_closer ?? null,
        contract_date: body.contract_date ?? null,
        target_close_date: body.target_close_date ?? null,
        arv: body.arv ?? null,
        budget: body.budget ?? null,
      })
      .select('*')
      .single();

    if (error || !property) {
      return NextResponse.json(
        { data: null, error: error?.message ?? 'insert failed' },
        { status: 500 }
      );
    }

    // Kick off the first task of the flow for this property's phase.
    await scaffoldInitialTaskForProperty(property as Property);

    await supabase.from('activity_log').insert({
      property_id: property.id,
      action: 'property_created',
      actor: 'team',
      details: property.address,
    });

    return NextResponse.json({ data: property, error: null }, { status: 201 });
  } catch (err) {
    console.error('[POST /properties]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
