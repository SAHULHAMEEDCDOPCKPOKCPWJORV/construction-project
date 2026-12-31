// Draws the 3D symbol and makes every icon from it. Run: npm run brand
import fs from 'node:fs'; import sharp from 'sharp';
const C = Math.cos(Math.PI / 6), S = 0.5;
/** Light comes from the upper left: tops are brightest, right sides are in shade. Each entry is [from, to] of a gradient. */
const TONE = {
  o: { top: ['#ffc98f', '#ff9d47'], left: ['#ff8a2b', '#ea5f07'], right: ['#c94d05', '#97360a'], edge: '#ffe1c2' },
  y: { top: ['#fff3b0', '#ffe04d'], left: ['#ffd62e', '#f2b705'], right: ['#d19a00', '#a87600'], edge: '#fffbe0' },
  w: { top: ['#ffffff', '#e9f0fc'], left: ['#d3def2', '#b3c3e2'], right: ['#93a7cf', '#7289b8'], edge: '#ffffff' },
};
/** One isometric picture. `u` is the size of a block in pixels, `at` the screen place of the ground point 0,0,0. */
function draw({ u, at, small = false }) {
  const P = (x, y, z) => [at[0] + (x - y) * C * u, at[1] + (x + y) * S * u - z * u].map(n => +n.toFixed(1)), pts = a => a.map(p => p.join(',')).join(' ');
  const box = (x, y, z, w, d, h, t, r = small ? 5 : 7) => { const T = TONE[t], f = (a, side) => `<polygon points="${pts(a)}" fill="url(#${t}-${side})" stroke="url(#${t}-${side})" stroke-width="${r}" stroke-linejoin="round"/>`, i = r / u / 2.2, X = x + i, Y = y + i, Z = z + i, W = w - 2 * i, D = d - 2 * i, H = h - 2 * i;
    const top = [P(X, Y, Z + H), P(X + W, Y, Z + H), P(X + W, Y + D, Z + H), P(X, Y + D, Z + H)], left = [P(X, Y + D, Z + H), P(X + W, Y + D, Z + H), P(X + W, Y + D, Z), P(X, Y + D, Z)], right = [P(X + W, Y, Z + H), P(X + W, Y + D, Z + H), P(X + W, Y + D, Z), P(X + W, Y, Z)];
    return f(right, 'right') + f(left, 'left') + f(top, 'top') + (w > 0.5 && !small ? `<polyline points="${pts([top[3], top[2], top[1]])}" fill="none" stroke="${T.edge}" stroke-opacity=".75" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` : ''); };
  const shade = (x, y, w, d, z = 0) => `<polygon points="${pts([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)])}" fill="#0a1a3d" opacity=".28" filter="url(#soft)"/>`;
  const line = (a, b, w, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const m = small ? 0.4 : 0.28, mx = 0.5 - m / 2, my = small ? 2.3 : 2.36, top = small ? 2.72 : 3.12, j = small ? 0.38 : 0.25, up = small ? 1.12 : 1.36;
  let s = small ? '' : box(-0.25, -0.25, -0.32, 2.5, 3.2, 0.32, 'w') + shade(0.2, 0.12, 2, 2.15);
  s += box(0, 0, 0, 1, 1, 1, 'o') + shade(0.12, 0.12, 0.76, 0.76, 1) + box(1, 0, 0, 1, 1, 1, 'o') + box(0, 1, 0, 1, 1, 1, 'o') + box(1, 1, 0, 1, 1, 1, 'o');
  s += line(P(0.5, 0.5, up + 1), P(0.5, 0.5, top + 0.1), small ? 14 : 6, '#f4f8ff') + box(0, 0, up, 1, 1, 1, 'o');
  s += box(mx, my, 0, m, m, top, 'y') + box(0.5 - j / 2, -0.15, top, j, small ? 3.1 : 3.55, j, 'y');
  if (!small) { const apex = P(0.5, my + m / 2, top + 0.98); s += line(P(0.5, 0.1, top + j), apex, 6, '#ffd62e') + line(P(0.5, 3.2, top + j), apex, 6, '#ffd62e') + box(mx + 0.04, my + 0.04, top + j, m - 0.08, m - 0.08, 0.72, 'y', 5) + box(0.27, 2.92, top - 0.42, 0.46, 0.46, 0.42, 'y'); }
  return s;
}
const grad = Object.entries(TONE).map(([t, T]) => ['top', 'left', 'right'].map(k => `<linearGradient id="${t}-${k}" x1="${k === 'right' ? 1 : 0}" y1="0" x2="${k === 'top' ? 1 : 0.35}" y2="1"><stop offset="0" stop-color="${T[k][0]}"/><stop offset="1" stop-color="${T[k][1]}"/></linearGradient>`).join('')).join('');
const defs = `<defs>${grad}<linearGradient id="tile" x1=".15" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="#2f7fd6"/><stop offset=".5" stop-color="#164c94"/><stop offset="1" stop-color="#0b2350"/></linearGradient><radialGradient id="glow" cx=".3" cy=".08" r=".75"><stop offset="0" stop-color="#bfe2ff" stop-opacity=".6"/><stop offset="1" stop-color="#bfe2ff" stop-opacity="0"/></radialGradient><linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter><filter id="drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="13" flood-color="#030b1f" flood-opacity=".5"/></filter></defs>`;
const tile = r => `<rect width="512" height="512" rx="${r}" fill="url(#tile)"/><rect width="512" height="512" rx="${r}" fill="url(#glow)"/>`, rim = '<rect x="4" y="4" width="504" height="504" rx="114" fill="none" stroke="url(#rim)" stroke-width="8"/>';
const open = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="INFRONEX symbol">', art = `<g filter="url(#drop)">${draw({ u: 71, at: [279, 268] })}</g>`, tiny = draw({ u: 88, at: [286, 293], small: true });
const symbol = open + defs + tile(118) + rim + art + '</svg>', mask = open + defs + tile(0) + `<g transform="translate(51 51) scale(.8)">${art}</g></svg>`, fav = open + defs + tile(100) + tiny + '</svg>';
const flat = draw({ u: 71, at: [279, 268] }).replace(/<polyline[^>]*>|<polygon[^>]*filter[^>]*>/g, ''), mono = open + flat.replace(/url\(#\w-top\)/g, '#111').replace(/url\(#\w-left\)/g, '#444').replace(/url\(#\w-right\)/g, '#777').replace(/#ffd62e/g, '#111') + '</svg>';
const badge = open + flat.replace(/url\(#\w-(top|left|right)\)|#ffd62e/g, '#fff') + '</svg>';
const png = (s, n, f) => sharp(Buffer.from(s), { density: Math.max(72, Math.round((72 * n * 2) / 512)) }).resize(n, n).png().toFile(f), buf = (s, n) => sharp(Buffer.from(s), { density: 144 }).resize(n, n).png().toBuffer();
fs.writeFileSync('public/brand/symbol.svg', symbol); fs.writeFileSync('public/brand/symbol-mono.svg', mono); fs.writeFileSync('src/app/icon.svg', fav);
fs.writeFileSync('public/brand/logo-horizontal.svg', symbol.replace('viewBox="0 0 512 512"', 'viewBox="0 0 1960 512"').replace('</svg>', '<text x="600" y="345" font-family="Archivo, Arial, sans-serif" font-weight="700" font-size="236" fill="#14213d">INFRONEX</text></svg>'));
await png(symbol, 192, 'public/icons/icon-192.png'); await png(symbol, 512, 'public/icons/icon-512.png'); await png(mask, 512, 'public/icons/maskable-512.png'); await png(mask, 180, 'public/icons/apple-touch-icon.png'); await png(fav, 48, 'public/icons/favicon-48.png'); await png(badge, 72, 'public/icons/badge-72.png');
// favicon.ico with 16, 32 and 48 pixel pictures, for browsers and bookmarks that ask for that file.
const imgs = await Promise.all([16, 32, 48].map(async n => [n, await buf(fav, n)])), head = Buffer.alloc(6 + 16 * imgs.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4); let off = head.length;
imgs.forEach(([n, b], i) => { const p = 6 + 16 * i; head[p] = n; head[p + 1] = n; head.writeUInt16LE(1, p + 4); head.writeUInt16LE(32, p + 6); head.writeUInt32LE(b.length, p + 8); head.writeUInt32LE(off, p + 12); off += b.length; });
fs.writeFileSync('src/app/favicon.ico', Buffer.concat([head, ...imgs.map(i => i[1])]));
