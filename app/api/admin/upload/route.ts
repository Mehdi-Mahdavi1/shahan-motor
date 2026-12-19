import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { DATA_DIR } from '@/lib/store';

function kind(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
  if (b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'png';
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') return 'webp';
  if (b.subarray(0, 3).toString() === 'GIF') return 'gif';
  return null;
}
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const file = (await req.formData()).get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'فایلی ارسال نشد.' }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'حجم تصویر باید کمتر از ۵ مگابایت باشد.' }, { status: 400 });
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = kind(buf);
  if (!ext) return NextResponse.json({ error: 'فقط تصویر JPG، PNG، WebP یا GIF مجاز است.' }, { status: 400 });
  const name = `${randomBytes(12).toString('hex')}.${ext}`;
  fs.mkdirSync(path.join(DATA_DIR, 'uploads'), { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, 'uploads', name), buf);
  return NextResponse.json({ url: `/uploads/${name}` });
}
