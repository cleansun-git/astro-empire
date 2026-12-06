// Shared drawing for the YouTube profile picture and banner: gradients, stars, and the colony ship flying right.
const MS = '<stop offset="0" stop-color="#3b4054"/><stop offset=".15" stop-color="#5a617a"/><stop offset=".45" stop-color="#d9dee8"/><stop offset=".6" stop-color="#f7f9fd"/><stop offset="1" stop-color="#3b4054"/>';
const FL = '<stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#cdeeff"/><stop offset=".42" stop-color="#ffc061"/><stop offset="1" stop-color="#ff5a68" stop-opacity="0"/>';
function brandDefs() {
  return `<defs>
<radialGradient id="sky" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1b2770"/><stop offset="1" stop-color="#060a22"/></radialGradient>
<radialGradient id="neb1" r="50%"><stop offset="0" stop-color="#3c4fd0" stop-opacity=".4"/><stop offset="1" stop-color="#3c4fd0" stop-opacity="0"/></radialGradient>
<radialGradient id="neb2" r="50%"><stop offset="0" stop-color="#1f8a8a" stop-opacity=".32"/><stop offset="1" stop-color="#1f8a8a" stop-opacity="0"/></radialGradient>
<radialGradient id="sun" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".14" stop-color="#fff3d0" stop-opacity=".5"/><stop offset="1" stop-color="#f5c84c" stop-opacity="0"/></radialGradient>
<radialGradient id="limb" r="50%"><stop offset="0" stop-color="#0b1a4a"/><stop offset=".99" stop-color="#14356f"/><stop offset="1" stop-color="#3a7cc4"/></radialGradient>
<radialGradient id="home" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#c8f5d2"/><stop offset=".45" stop-color="#5bb978"/><stop offset="1" stop-color="#1c5a44"/></radialGradient>
<radialGradient id="shade" cx="28%" cy="25%" r="85%"><stop offset=".55" stop-color="#060a22" stop-opacity="0"/><stop offset="1" stop-color="#060a22" stop-opacity=".75"/></radialGradient>
<radialGradient id="atm" r="50%"><stop offset=".7" stop-color="#7fe0b0" stop-opacity=".45"/><stop offset="1" stop-color="#7fe0b0" stop-opacity="0"/></radialGradient>
<linearGradient id="mH" x1="0" y1="0" x2="0" y2="1">${MS}</linearGradient>
<linearGradient id="fh" x1="1" y1="0" x2="0" y2="0">${FL}</linearGradient>
<radialGradient id="pg" r="50%"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a68" stop-opacity="0"/></radialGradient>
<radialGradient id="cab" r="60%"><stop offset="0" stop-color="#f5c84c" stop-opacity=".22"/><stop offset="1" stop-color="#f5c84c" stop-opacity="0"/></radialGradient>
<radialGradient id="seat1" r="50%"><stop offset="0" stop-color="#f5c84c" stop-opacity=".7"/><stop offset="1" stop-color="#f5c84c" stop-opacity="0"/></radialGradient>
</defs>`;
}
function stars(W, H, n, seed) {
  const rnd = () => (seed = seed*16807 % 2147483647) / 2147483647;
  let o = '';
  for (let i = 0; i < n; i++) o += `<circle cx="${(rnd()*W).toFixed(1)}" cy="${(rnd()*H).toFixed(1)}" r="${(rnd()*1.8 + .4).toFixed(2)}" fill="#fff" opacity="${(.25 + rnd()*.65).toFixed(2)}"/>`;
  return o;
}
// Colony ship flying right: tail at x0, nose at x0 + L, centred on y0. Seat #001 glows gold.
function shipLength(D) { return D*(.6 + .12 + 1.1 + 20*.7/5); }
function ship(x0, y0, D) {
  const k = D/100, colsU = 20, rowsV = 5;
  const r = D/2, Dc = D*.7, cell = Dc/rowsV, Lc = colsU*cell, T = D*.6, Ln = D*1.1, L = shipLength(D), Pl = D*.85;
  const P = (u, v) => [x0 + u, y0 + v], pt = (u, v) => P(u, v).map(n => n.toFixed(1)).join(' ');
  const ex = D*.27, bl = D*.24;
  let o = '';
  const [gx, gy] = P(-bl - Pl*.35, 0);
  o += `<ellipse cx="${gx}" cy="${gy}" rx="${Pl*.65}" ry="${D*.5}" fill="url(#pg)"/>`;
  [-ex, 0, ex].forEach(v => { const w = D*.1; o += `<path d="M${pt(-bl, v - w)}Q${pt(-bl - Pl*.55, v - w*1.5)} ${pt(-bl - Pl, v)}Q${pt(-bl - Pl*.55, v + w*1.5)} ${pt(-bl, v + w)}Z" fill="url(#fh)"/>`; });
  [-ex, 0, ex].forEach(v => { o += `<path d="M${pt(0, v - D*.08)}L${pt(-bl, v - D*.12)}L${pt(-bl, v + D*.12)}L${pt(0, v + D*.08)}Z" fill="#2b3044" stroke="#5c6480" stroke-width="${k}"/>`; });
  const fin = (u1, u2, u3, h, s) => `<path d="M${pt(u1, s*r)}L${pt(u2, s*r)}L${pt(u3, s*(r + h))}Z" fill="#8a92a8" stroke="#4b5266" stroke-width="${k}"/>`;
  [-1, 1].forEach(s => { o += fin(-D*.02, T*1.15, -D*.08, D*.42, s) + fin(L - Ln*.98, L - Ln*.5, L - Ln*.92, D*.22, s); });
  o += `<path d="M${pt(0, -r)}L${pt(L - Ln, -r)}C${pt(L - Ln*.45, -r)} ${pt(L - Ln*.06, -r*.42)} ${pt(L, 0)}C${pt(L - Ln*.06, r*.42)} ${pt(L - Ln*.45, r)} ${pt(L - Ln, r)}L${pt(0, r)}Z" fill="url(#mH)" stroke="#3a3f52" stroke-width="${1.2*k}"/>`;
  o += `<path d="M${pt(0, -r)}L${pt(D*.12, -r)}L${pt(D*.12, r)}L${pt(0, r)}Z" fill="#20243a" opacity=".6"/>`;
  [[.5, .07], [.72, .045]].forEach(([f, s]) => { const [wx, wy] = P(L - Ln*f, -r*.15); o += `<circle cx="${wx}" cy="${wy}" r="${D*s}" fill="#8fd3ff" stroke="#e4ecff" stroke-width="${1.5*k}"/>`; });
  const pad = cell*.35, [a1, a2] = [P(T - pad, -Dc/2 - pad), P(T + Lc + pad, Dc/2 + pad)];
  const cx = a1[0], cy = a1[1], cw = a2[0] - a1[0], ch = a2[1] - a1[1];
  o += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${cell*.4}" fill="#0a1236" stroke="#1d2238" stroke-width="${3*k}"/>`;
  o += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${cell*.4}" fill="url(#cab)" stroke="#f5c84c" stroke-opacity=".5" stroke-width="${k}"/>`;
  const sz = cell*.72;
  for (let i = 0; i < 100; i++) {
    const [qx, qy] = P(T + (i % colsU + .5)*cell, -Dc/2 + (Math.floor(i/colsU) + .5)*cell), x = qx - sz/2, y = qy - sz/2;
    o += i === 0
      ? `<circle cx="${qx}" cy="${qy}" r="${cell*1.3}" fill="url(#seat1)"/><rect x="${x}" y="${y}" width="${sz}" height="${sz}" rx="${sz*.2}" fill="#f5c84c"/>`
      : `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" rx="${sz*.2}" fill="none" stroke="#3a4794" stroke-width="${1.2*k}"/>`;
  }
  return o;
}
