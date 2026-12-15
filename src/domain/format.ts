export function fmtTime(min: number, opts: { short?: boolean } = {}): string {
  const h24 = Math.floor(min / 60) % 24;
  const m = min % 60;
  const ap = h24 >= 12 ? 'pm' : 'am';
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const mm = m === 0 && opts.short ? '' : `:${String(m).padStart(2, '0')}`;
  return `${h}${mm} ${ap}`;
}
export function join(parts: string[]): string {
  if (parts.length <= 1) return parts[0] ?? '';
  return parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
}
export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
