import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data || !String(data.phone ?? '').trim()) return NextResponse.json({ ok: false }, { status: 400 });
  // TODO: connect to your CRM / SMS / email provider here.
  console.log('lead', data);
  return NextResponse.json({ ok: true });
}
