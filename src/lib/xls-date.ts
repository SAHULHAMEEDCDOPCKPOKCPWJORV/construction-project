const M = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
/** Accepts Excel numbers, YYYY-MM-DD, DD-MM-YYYY, DD/MM/YY and 05-Jan-26. Day comes first, as in India. */
export function isoFrom(v: unknown): string | null {
  if (v == null || v === '') return null; if (typeof v === 'number') return v > 20000 && v < 90000 ? new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10) : null;
  const s = String(v).trim(); let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s), y: number, mo: number, d: number;
  if (m) [y, mo, d] = [+m[1], +m[2], +m[3]]; else if ((m = /(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{2,4})/.exec(s))) [d, mo, y] = [+m[1], +m[2], +m[3]]; else if ((m = /(\d{1,2})[-/. ]?([a-z]{3})[a-z]*[-/. ,]*(\d{2,4})/i.exec(s))) [d, mo, y] = [+m[1], M.indexOf(m[2].toLowerCase()) + 1, +m[3]]; else return null;
  if (y < 100) y += 2000; const t = new Date(Date.UTC(y, mo - 1, d)); return t.getUTCMonth() === mo - 1 && t.getUTCDate() === d ? t.toISOString().slice(0, 10) : null;
}
/** A date typed by hand, day first: 31-12-2026, 31/12/26, 31.12, 311226, 5 jan, 31, or "today". A missing month or year is taken from `today`. */
export function typedDate(v: string, today: string): string | null {
  const s = v.trim().toLowerCase(); if (!s) return null; if (s === 't' || s === 'today') return today; if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) return isoFrom(s);
  let p = s.split(/[-/., ]+/).filter(Boolean); const [ty, tm] = today.split('-');
  if (p.length === 1) { const w = /^(\d{1,2})([a-z]{3,})(\d{2}|\d{4})?$/.exec(s); if (w) p = [w[1], w[2], w[3]].filter(Boolean); else if (/^(\d{4}|\d{6}|\d{8})$/.test(s)) p = [s.slice(0, 2), s.slice(2, 4), s.slice(4)].filter(Boolean); }
  if (p.length > 3 || !/^\d{1,2}$/.test(p[0]) || (p[2] && !/^(\d{2}|\d{4})$/.test(p[2]))) return null;
  const mo = !p[1] ? +tm : /^\d{1,2}$/.test(p[1]) ? +p[1] : /^[a-z]{3,}$/.test(p[1]) ? M.indexOf(p[1].slice(0, 3)) + 1 : 0, y = !p[2] ? +ty : p[2].length === 2 ? 2000 + +p[2] : +p[2]; if (!mo || y < 2000 || y > 2099) return null;
  return isoFrom(`${y}-${mo}-${p[0]}`);
}
