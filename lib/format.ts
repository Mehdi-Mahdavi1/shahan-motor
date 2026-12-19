export const faDate = (iso: string) => (iso ? new Date(iso).toLocaleDateString('fa-IR') : '');
export function parseFaq(text: string) {
  return text.split(/\n\s*\n/).map((b) => b.trim().split('\n')).filter((l) => l.length >= 2 && l[0].trim()).map((l) => ({ q: l[0].trim(), a: l.slice(1).join(' ').trim() }));
}
export const toLatinDigits = (s: string) => s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
