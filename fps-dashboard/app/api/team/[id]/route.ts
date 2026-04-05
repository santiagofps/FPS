import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import type { TeamMember } from '@/types';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = (await req.json()) as Partial<TeamMember>;
    const supabase = getServiceSupabase();
    const { data, error } = await supabase
      .from('team_members')
      .update({
        ...(body.name && { name: body.name }),
        ...(body.role && { role: body.role }),
        ...(body.flow_roles && { flow_roles: body.flow_roles }),
        ...(body.gchat_id !== undefined && { gchat_id: body.gchat_id }),
        ...(body.active !== undefined && { active: body.active }),
      })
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
