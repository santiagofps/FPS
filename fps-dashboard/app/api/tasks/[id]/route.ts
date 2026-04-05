import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import type { Task } from '@/types';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json()) as Partial<Task>;
    const supabase = getServiceSupabase();

    const allowed: (keyof Task)[] = [
      'title',
      'description',
      'assigned_role',
      'assigned_person',
      'status',
      'due_date',
      'notes',
    ];
    const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
    for (const k of allowed) if (k in body) update[k] = body[k];

    const { data, error } = await supabase
      .from('tasks')
      .update(update)
      .eq('id', params.id)
      .select('*')
      .single();

    if (error || !data) {
      return NextResponse.json(
        { data: null, error: error?.message ?? 'update failed' },
        { status: 500 }
      );
    }
    return NextResponse.json({ data, error: null });
  } catch {
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
