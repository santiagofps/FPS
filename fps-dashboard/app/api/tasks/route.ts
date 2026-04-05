import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const assignee = url.searchParams.get('assignee');
  const status = url.searchParams.get('status');
  const propertyId = url.searchParams.get('property_id');

  const supabase = getServiceSupabase();
  let query = supabase
    .from('tasks')
    .select('*, properties(address, phase, stage)')
    .order('created_at', { ascending: false });

  if (assignee) query = query.eq('assigned_person', assignee);
  if (status) query = query.eq('status', status);
  if (propertyId) query = query.eq('property_id', propertyId);

  const { data, error } = await query;
  if (error) {
    return NextResponse.json(
      { data: null, error: error.message },
      { status: 500 }
    );
  }
  return NextResponse.json({ data, error: null });
}
