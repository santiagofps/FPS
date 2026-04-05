import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';

export const revalidate = 300; // 5 min ISR — flow steps rarely change

export async function GET() {
  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from('flow_steps')
    .select('*')
    .order('phase', { ascending: true })
    .order('stage', { ascending: true })
    .order('step_number', { ascending: true });
  if (error) {
    return NextResponse.json(
      { data: null, error: error.message },
      { status: 500 }
    );
  }
  return NextResponse.json({ data, error: null });
}
