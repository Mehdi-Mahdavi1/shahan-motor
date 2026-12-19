import Link from 'next/link';
import type { ReactNode } from 'react';

export const slugify = (s: string) => s.trim().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}-]/gu, '');
export const headings = (md: string) => md.split('\n').filter((l) => l.startsWith('## ')).map((l) => ({ id: slugify(l.slice(3)), text: l.slice(3).trim() }));

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) out.push(<strong key={k++}>{m[3]}</strong>);
    else if (/^(https?:\/\/|\/|#|tel:|mailto:)/.test(m[2])) {
      const cls = 'font-bold text-gold-text underline';
      out.push(/^https?:/.test(m[2]) ? <a key={k++} href={m[2]} target="_blank" rel="noopener noreferrer" className={cls}>{m[1]}</a> : <Link key={k++} href={m[2]} className={cls}>{m[1]}</Link>);
    } else out.push(m[0]);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export default function Markdown({ content }: { content: string }) {
  const lines = content.replace(/\r/g, '').split('\n');
  const els: ReactNode[] = [];
  let i = 0, k = 0;
  const P = 'text-[15px] leading-[2.1] text-[#3C465C] md:text-base';
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('## ')) { els.push(<h2 key={k++} id={slugify(l.slice(3))} className="mt-3 scroll-mt-24 text-[21px] font-extrabold leading-[1.7] md:text-[26px]">{l.slice(3)}</h2>); i++; }
    else if (l.startsWith('### ')) { els.push(<h3 key={k++} className="mt-1 text-lg font-bold leading-8 md:text-xl">{l.slice(4)}</h3>); i++; }
    else if (/^!\[[^\]]*\]\([^)\s]+\)$/.test(l.trim())) { const m = l.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)!; els.push(<img key={k++} src={m[2]} alt={m[1]} loading="lazy" className="w-full rounded-2xl" />); i++; }
    else if (l.startsWith('- ')) { const items: string[] = []; while (i < lines.length && lines[i].startsWith('- ')) items.push(lines[i++].slice(2)); els.push(<ul key={k++} className={`list-disc space-y-2 ps-6 ${P}`}>{items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ul>); }
    else if (l.trim().startsWith('|')) {
      const rows: string[][] = []; while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
      const body = rows.slice(1).filter((r) => !r.every((c) => /^:?-+:?$/.test(c)));
      els.push(<div key={k++} className="overflow-x-auto rounded-2xl border border-line"><table className="w-full min-w-[420px] border-collapse text-sm"><thead><tr className="bg-soft">{rows[0].map((c, j) => <th key={j} className="p-3.5 text-start">{inline(c)}</th>)}</tr></thead><tbody>{body.map((r, j) => <tr key={j} className="border-t border-line">{r.map((c, n) => <td key={n} className="p-3.5 text-[#3C465C]">{inline(c)}</td>)}</tr>)}</tbody></table></div>);
    } else { const buf: string[] = []; while (i < lines.length && lines[i].trim() && !/^(## |### |- |\||!\[)/.test(lines[i])) buf.push(lines[i++]); els.push(<p key={k++} className={P}>{inline(buf.join(' '))}</p>); }
  }
  return <div className="flex flex-col gap-4">{els}</div>;
}
