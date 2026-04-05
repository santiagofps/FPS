import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { checkBudgetAlerts } from '@/lib/flow/budget';
import type { Property } from '@/types';

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = getServiceSupabase();
  const { data: property, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !property) {
    return NextResponse.json(
      { data: null, error: 'not found' },
      { status: 404 }
    );
  }

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('property_id', params.id)
    .order('created_at', { ascending: true });

  const { data: activity } = await supabase
    .from('activity_log')
    .select('*')
    .eq('property_id', params.id)
    .order('created_at', { ascending: false })
    .limit(50);

  return NextResponse.json({
    data: { property, tasks: tasks ?? [], activity: activity ?? [] },
    error: null,
  });
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json()) as Partial<Property>;
    const supabase = getServiceSupabase();

    const allowed: (keyof Property)[] = [
      'address',
      'phase',
      'stage',
      'status',
      'assigned_closer',
      'contract_date',
      'target_close_date',
      'arv',
      'budget',
      'budget_spent',
    ];
    const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
    for (const k of allowed) {
      if (k in body) update[k] = body[k];
    }

    const { data: property, error } = await supabase
      .from('properties')
      .update(update)
      .eq('id', params.id)
      .select('*')
      .single();

    if (error || !property) {
      return NextResponse.json(
        { data: null, error: error?.message ?? 'update failed' },
        { status: 500 }
      );
    }

    if ('budget_spent' in body || 'budget' in body) {
      await checkBudgetAlerts(property as Property);
    }

    return NextResponse.json({ data: property, error: null });
  } catch (err) {
    console.error('[PATCH /properties/:id]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
