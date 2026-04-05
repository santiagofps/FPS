import { NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/server';
import { scaffoldInitialTaskForProperty } from '@/lib/flow/scaffold';
import type { Property } from '@/types';

/**
 * Manually kick off flow scaffolding for a property. Useful when a
 * property is created directly in the DB and needs its first task.
 *
 * Body: { property_id: string }
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { property_id?: string };
    if (!body.property_id) {
      return NextResponse.json(
        { data: null, error: 'property_id required' },
        { status: 400 }
      );
    }
    const supabase = getServiceSupabase();
    const { data: property } = await supabase
      .from('properties')
      .select('*')
      .eq('id', body.property_id)
      .single();
    if (!property) {
      return NextResponse.json(
        { data: null, error: 'property not found' },
        { status: 404 }
      );
    }
    const task = await scaffoldInitialTaskForProperty(property as Property);
    return NextResponse.json({ data: { task }, error: null });
  } catch {
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
