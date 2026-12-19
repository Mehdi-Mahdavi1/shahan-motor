import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR } from '@/lib/store';

const types: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const m = /^[a-f0-9]{16,}\.(jpg|png|webp|gif)$/.exec(file);
  if (!m) return new Response('Not found', { status: 404 });
  try {
    const buf = fs.readFileSync(path.join(DATA_DIR, 'uploads', file));
    return new Response(buf, { headers: { 'Content-Type': types[m[1]], 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
  } catch { return new Response('Not found', { status: 404 }); }
}
