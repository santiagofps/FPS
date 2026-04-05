import { NextResponse } from 'next/server';
import { postToGChat } from '@/lib/gchat/notify';
import type { GChatThread } from '@/types';

/**
 * Manual notification poster — used by the dashboard to send ad-hoc
 * messages to a property thread (e.g. "I'm blocked on this", "question").
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      property_id?: string;
      thread?: GChatThread;
      text?: string;
    };
    if (!body.property_id || !body.thread || !body.text) {
      return NextResponse.json(
        { data: null, error: 'property_id, thread, text required' },
        { status: 400 }
      );
    }
    const result = await postToGChat({
      propertyId: body.property_id,
      thread: body.thread,
      text: body.text,
    });
    return NextResponse.json({ data: { sent: result !== null }, error: null });
  } catch (err) {
    console.error('[POST /notifications/send]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
