// Six hand-drawn picture-book scenes for The Twin Lanterns.
// Each painter draws the same scene twice; `alt` is the set of difference
// ids that are "switched on" for the twin picture (empty for the original).
// A difference is a missing prop, an added prop, a colour change or a moved
// detail, and every one is registered with its click circle in LEVELS.

const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const C = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const E = (c, x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); };
const TRI = (c, x1, y1, x2, y2, x3, y3, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill(); };
const LINE = (c, x1, y1, x2, y2, col, w = 3) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
const TXT = (c, s, x, y, size, col, align = 'center') => { c.fillStyle = col; c.font = `bold ${size}px Georgia, serif`; c.textAlign = align; c.fillText(s, x, y); };
function sky(c, top, bottom) { const g = c.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, 560, 420); }
function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') { E(c, x, y, 34 * s, 15 * s, col); E(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, col); E(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, col); }
function sun(c, x, y, r, col = '#ffd94d') { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; LINE(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 15), y + Math.sin(a) * (r + 15), '#ffb84d', 4); } C(c, x, y, r, col); C(c, x - r * .35, y - 3, 3, '#8a5a1d'); C(c, x + r * .35, y - 3, 3, '#8a5a1d'); c.strokeStyle = '#8a5a1d'; c.lineWidth = 3; c.beginPath(); c.arc(x, y + 2, r * .45, .3, Math.PI - .3); c.stroke(); }
function bird(c, x, y, s, col = '#33506e') { c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke(); c.beginPath(); c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke(); }
function tree(c, x, y, s, leaf = '#3e8e4f', fruit = null) {
  R(c, x - 5 * s, y - 46 * s, 10 * s, 48 * s, '#7a4b24');
  C(c, x, y - 78 * s, 34 * s, leaf); C(c, x - 26 * s, y - 58 * s, 24 * s, leaf); C(c, x + 26 * s, y - 58 * s, 24 * s, leaf);
  C(c, x - 12 * s, y - 88 * s, 20 * s, 'rgba(255,255,255,.16)');
  if (fruit) for (const [fx, fy] of [[-20, -70], [14, -92], [24, -52], [-4, -58], [-30, -48]]) C(c, x + fx * s, y + fy * s, 5 * s, fruit);
}
function lamp(c, x, y, lit = true) {
  R(c, x - 3, y - 92, 6, 92, '#2c3e57'); R(c, x - 12, y - 4, 24, 6, '#2c3e57');
  if (lit) { const g = c.createRadialGradient(x, y - 104, 2, x, y - 104, 42); g.addColorStop(0, 'rgba(255,214,120,.85)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y - 104, 42, 0, 7); c.fill(); }
  R(c, x - 11, y - 118, 22, 26, lit ? '#ffd98a' : '#5a6b84'); TRI(c, x - 15, y - 118, x + 15, y - 118, x, y - 132, '#2c3e57');
  c.strokeStyle = '#2c3e57'; c.lineWidth = 3; c.strokeRect(x - 11, y - 118, 22, 26);
}
function house(c, x, y, w, h, wall, roof) {
  R(c, x, y - h, w, h, wall); TRI(c, x - 10, y - h, x + w + 10, y - h, x + w / 2, y - h - 42, roof);
  R(c, x + w / 2 - 14, y - 52, 28, 52, '#6b4226'); C(c, x + w / 2 + 8, y - 26, 3.5, '#ffd94d');
  for (const wx of [x + 14, x + w - 40]) { R(c, wx, y - h + 22, 26, 30, '#bfe3f2'); c.strokeStyle = '#6b4226'; c.lineWidth = 3; c.strokeRect(wx, y - h + 22, 26, 30); LINE(c, wx + 13, y - h + 22, wx + 13, y - h + 52, '#6b4226', 2); }
}
function flower(c, x, y, petal, s = 1) {
  LINE(c, x, y, x, y - 16 * s, '#3e8e4f', 3);
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2; C(c, x + Math.cos(a) * 7 * s, y - 20 * s + Math.sin(a) * 7 * s, 6 * s, petal); }
  C(c, x, y - 20 * s, 4.5 * s, '#ffd94d');
}
function star(c, x, y, r, col = '#ffe9a8') { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
function cat(c, x, y, col = '#3a3a44') {
  E(c, x, y - 12, 20, 13, col); C(c, x + 18, y - 24, 11, col);
  TRI(c, x + 10, y - 32, x + 15, y - 44, x + 19, y - 31, col); TRI(c, x + 20, y - 33, x + 27, y - 43, x + 29, y - 30, col);
  c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(x - 22, y - 16, 14, Math.PI * .4, Math.PI * 1.25); c.stroke();
  C(c, x + 21, y - 25, 2.2, '#ffd94d');
}
function flag(c, x, y, col) { LINE(c, x, y, x, y - 44, '#5a4632', 4); TRI(c, x, y - 44, x + 34, y - 36, x, y - 27, col); }

// ---------- Level 1: Lantern Harbour ----------
function harbour(c, alt) {
  sky(c, '#7ec3e8', '#dff3fb'); sun(c, 78, 66, 30);
  cloud(c, 240, 58, 1); cloud(c, 440, 44, .8);
  if (!alt.has('cloud')) cloud(c, 350, 104, .65);
  bird(c, 180, 96, 1); bird(c, 222, 78, .8); if (alt.has('bird')) bird(c, 300, 128, .9, '#b8452e');
  // lighthouse hill
  E(c, 492, 268, 96, 66, '#69a85e');
  R(c, 462, 96, 44, 128, '#f4f1e6');
  R(c, 462, 122, 44, 22, alt.has('stripe') ? '#2e7fb8' : '#d94f3d');
  R(c, 462, 166, 44, 22, alt.has('stripe') ? '#2e7fb8' : '#d94f3d');
  R(c, 456, 78, 56, 20, '#33506e'); R(c, 470, 58, 28, 22, '#ffd98a'); TRI(c, 464, 58, 504, 58, 484, 38, '#d94f3d');
  R(c, 476, 192, 16, 32, '#33506e');
  tree(c, 420, 252, .8);
  // sea
  R(c, 0, 252, 560, 168, '#2e7fb8');
  const g = c.createLinearGradient(0, 252, 0, 420); g.addColorStop(0, 'rgba(255,255,255,.25)'); g.addColorStop(1, 'rgba(0,40,90,.35)'); c.fillStyle = g; c.fillRect(0, 252, 560, 168);
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [x, y, w] of [[40, 292, 44], [150, 330, 56], [60, 372, 64], [300, 386, 52], [430, 344, 48], [210, 282, 38], [480, 396, 44], [330, 312, 36]]) { c.beginPath(); c.arc(x, y, w / 2, Math.PI * 1.08, Math.PI * 1.55); c.stroke(); }
  // big boat
  const bx = 150, by = 300;
  TRI(c, bx - 78, by, bx + 84, by, bx + 58, by + 40, '#8a4b24'); R(c, bx - 78, by - 8, 162, 10, '#a8622f');
  LINE(c, bx, by - 4, bx, by - 128, '#5a4632', 6);
  TRI(c, bx + 6, by - 124, bx + 6, by - 14, bx + 66, by - 14, alt.has('sail') ? '#ffd94d' : '#f8f3e2');
  TRI(c, bx - 6, by - 112, bx - 6, by - 14, bx - 52, by - 14, '#f2a541');
  if (!alt.has('portholes')) for (const px of [-44, -8, 28]) { C(c, bx + px, by + 18, 8, '#ffe9a8'); c.strokeStyle = '#5a3420'; c.lineWidth = 3; c.beginPath(); c.arc(bx + px, by + 18, 8, 0, 7); c.stroke(); }
  flag(c, bx, by - 128, '#2e8e6e');
  // small boat + fisherman
  const sx = 372, sy = 356;
  TRI(c, sx - 52, sy, sx + 56, sy, sx + 36, sy + 26, '#2e8e6e'); R(c, sx - 52, sy - 6, 108, 8, '#3aa87f');
  C(c, sx - 6, sy - 34, 11, '#f2c094'); TRI(c, sx - 24, sy - 40, sx + 12, sy - 40, sx - 6, sy - 56, '#ffd94d');
  R(c, sx - 16, sy - 24, 20, 22, '#d94f3d');
  LINE(c, sx + 2, sy - 20, sx + 62, sy - 52, '#5a4632', 3); LINE(c, sx + 62, sy - 52, sx + 62, sy - 6, 'rgba(255,255,255,.8)', 1.5);
  if (alt.has('fish')) { E(c, sx + 62, sy + 4, 13, 7, '#f2784b'); TRI(c, sx + 72, sy + 4, sx + 86, sy - 4, sx + 86, sy + 12, '#f2784b'); C(c, sx + 55, sy + 2, 2.4, '#33240d'); }
  // dock + crates + gull
  R(c, 0, 330, 96, 12, '#8a5a30'); for (const px of [14, 48, 82]) R(c, px, 342, 9, 44, '#6b4226');
  R(c, 12, 296, 36, 34, '#c98d4b'); c.strokeStyle = '#8a5a30'; c.lineWidth = 3; c.strokeRect(12, 296, 36, 34); LINE(c, 12, 296, 48, 330, '#8a5a30', 3);
  if (!alt.has('crate')) { R(c, 52, 306, 30, 24, '#b57a3a'); c.strokeRect(52, 306, 30, 24); }
  E(c, 70, 282, 15, 9, '#ffffff'); C(c, 83, 274, 7, '#ffffff'); TRI(c, 89, 274, 100, 277, 89, 280, '#f2a541'); C(c, 85, 272, 2, '#33240d');
  lamp(c, 104, 332);
  if (alt.has('buoy')) { E(c, 262, 396, 17, 12, '#d94f3d'); R(c, 245, 390, 34, 7, '#ffffff'); C(c, 262, 380, 6, '#ffd94d'); }
}

// ---------- Level 2: The Corner Bakery ----------
function bakery(c, alt) {
  sky(c, '#f7e3c3', '#f3d3a7'); R(c, 0, 0, 560, 420, 'rgba(214,164,110,.25)');
  R(c, 0, 348, 560, 72, '#b57a4a'); for (let x = 0; x < 560; x += 70) LINE(c, x, 348, x - 24, 420, 'rgba(90,52,32,.4)', 3);
  // back wall tiles
  c.strokeStyle = 'rgba(160,110,70,.35)'; c.lineWidth = 2;
  for (let x = 0; x <= 560; x += 56) LINE(c, x, 0, x, 348, 'rgba(160,110,70,.35)', 2);
  for (let y = 0; y <= 348; y += 58) LINE(c, 0, y, 560, y, 'rgba(160,110,70,.35)', 2);
  // window with awning
  R(c, 36, 52, 168, 158, '#bfe3f2'); c.strokeStyle = '#6b4226'; c.lineWidth = 7; c.strokeRect(36, 52, 168, 158);
  LINE(c, 120, 52, 120, 210, '#6b4226', 5); LINE(c, 36, 131, 204, 131, '#6b4226', 5);
  sun(c, 76, 92, 17); cloud(c, 162, 86, .5); tree(c, 172, 212, .62);
  for (let i = 0; i < 6; i++) { const col = i % 2 ? '#f8f3e2' : (alt.has('awning') ? '#2e8e6e' : '#d94f3d'); R(c, 26 + i * 32, 22, 32, 34, col); E(c, 42 + i * 32, 56, 16, 8, col); }
  // sign
  R(c, 252, 34, 272, 58, '#6b4226'); R(c, 260, 42, 256, 42, '#8a5a30');
  TXT(c, alt.has('sign') ? 'BAKERY · OPEN LATE' : 'THE CORNER BAKERY', 388, 71, 24, '#ffe9bb');
  // shelf with jars
  R(c, 262, 138, 262, 10, '#6b4226');
  const jarCols = ['#d94f3d', '#f2a541', '#2e8e6e', '#7a4fa3', '#2e7fb8'];
  jarCols.forEach((col, i) => { const x = 286 + i * 50; if (i === 2 && alt.has('jar')) return; R(c, x - 15, 102, 30, 36, col); R(c, x - 17, 94, 34, 10, '#5a4632'); C(c, x - 5, 114, 5, 'rgba(255,255,255,.5)'); });
  // clock
  C(c, 492, 196, 30, '#f8f3e2'); c.strokeStyle = '#6b4226'; c.lineWidth = 5; c.beginPath(); c.arc(492, 196, 30, 0, 7); c.stroke();
  LINE(c, 492, 196, 492, 176, '#33240d', 4); LINE(c, 492, 196, alt.has('clock') ? 478 : 508, alt.has('clock') ? 208 : 204, '#33240d', 4);
  // counter
  R(c, 30, 288, 500, 66, '#8a5a30'); R(c, 20, 274, 520, 18, '#a8622f');
  R(c, 52, 304, 120, 38, 'rgba(255,233,187,.25)'); R(c, 392, 304, 116, 38, 'rgba(255,233,187,.25)');
  // bread loaves on counter
  const loaf = (x, y, col) => { E(c, x, y, 34, 19, col); for (const dx of [-16, 0, 16]) LINE(c, x + dx - 5, y - 12, x + dx + 5, y - 4, 'rgba(120,70,30,.7)', 3); };
  loaf(96, 262, '#e0a458'); loaf(168, 264, '#c98d4b');
  if (!alt.has('loaf')) loaf(240, 262, '#e8b06a');
  // cake stand
  LINE(c, 330, 274, 330, 246, '#8a8f99', 5); E(c, 330, 276, 26, 6, '#8a8f99'); E(c, 330, 246, 44, 8, '#d7dbe2');
  R(c, 298, 216, 64, 30, alt.has('cake') ? '#7a4fa3' : '#f2a7bb'); R(c, 298, 216, 64, 10, '#ffffff');
  for (const dx of [-22, 0, 22]) C(c, 330 + dx, 210, 7, '#d94f3d');
  if (alt.has('candle')) { R(c, 327, 188, 6, 20, '#ffd94d'); E(c, 330, 182, 5, 8, '#ff9d3c'); }
  // croissant basket + cat
  TRI(c, 420, 274, 500, 274, 486, 240, '#c98d4b'); TRI(c, 420, 274, 434, 240, 500, 274, '#b57a3a');
  for (const [x, y] of [[442, 240], [466, 234], [486, 242]]) { E(c, x, y, 17, 10, '#e0a458', -.4); LINE(c, x - 8, y - 6, x + 8, y + 4, 'rgba(120,70,30,.6)', 3); }
  cat(c, 500, 352, alt.has('cat') ? '#e08a3c' : '#3a3a44');
  // hanging lamp + plant
  LINE(c, 120, 0, 120, 240, '#5a4632', 3); TRI(c, 92, 268, 148, 268, 120, 238, '#2e8e6e'); C(c, 120, 272, 9, '#ffd98a');
  TRI(c, 36, 348, 76, 348, 68, 314, '#b8452e'); for (const [x, y] of [[44, 306], [58, 296], [70, 308]]) flower(c, x, y + 18, '#f2a7bb', .8);
  if (alt.has('mouse')) { E(c, 150, 398, 18, 11, '#9aa3b2'); C(c, 166, 390, 9, '#9aa3b2'); C(c, 162, 381, 6, '#f2a7bb'); C(c, 170, 389, 2, '#33240d'); c.strokeStyle = '#f2a7bb'; c.lineWidth = 3; c.beginPath(); c.arc(126, 398, 12, Math.PI * .2, Math.PI * 1.1); c.stroke(); }
}

// ---------- Level 3: Marigold Garden ----------
function garden(c, alt) {
  sky(c, '#8fd0f0', '#e6f7e2'); sun(c, 496, 62, 28); cloud(c, 120, 54, .9); cloud(c, 320, 40, .7);
  E(c, 90, 300, 220, 90, '#8fce7a'); E(c, 480, 310, 220, 96, '#7cc468');
  R(c, 0, 300, 560, 120, '#69b45a');
  // fence
  for (let x = 8; x < 560; x += 44) { R(c, x, 226, 12, 84, '#f4ead2'); TRI(c, x - 2, 226, x + 14, 226, x + 6, 210, '#f4ead2'); }
  R(c, 0, 248, 560, 9, '#e6d7b8'); R(c, 0, 282, 560, 9, '#e6d7b8');
  tree(c, 84, 300, 1.25, '#3e8e4f', alt.has('apples') ? null : '#d94f3d');
  tree(c, 486, 296, 1.05, '#4aa35e', '#f2a541');
  // cottage
  house(c, 216, 306, 128, 96, '#fdf3d8', alt.has('roof') ? '#2e7fb8' : '#b8452e');
  R(c, 306, 176, 20, 40, '#9a6a4a');
  if (!alt.has('smoke')) { C(c, 322, 162, 10, 'rgba(255,255,255,.9)'); C(c, 336, 146, 13, 'rgba(255,255,255,.8)'); C(c, 354, 128, 16, 'rgba(255,255,255,.65)'); }
  // path
  TRI(c, 268, 306, 292, 306, 330, 420, '#e8d9ae'); TRI(c, 268, 306, 330, 420, 226, 420, '#e8d9ae');
  for (const [x, y, r] of [[278, 336, 13], [272, 368, 16], [284, 400, 18]]) E(c, x, y, r, r * .45, '#cbb98a');
  // flower beds
  const bed = (x0, cols) => { E(c, x0 + 70, 392, 82, 26, '#6b4a2c'); cols.forEach((col, i) => flower(c, x0 + 8 + i * 26, 396 - (i % 2) * 12, col, 1.05)); };
  bed(18, ['#f2784b', '#f2a7bb', '#ffd94d', '#b388e8', '#f2784b']);
  bed(392, alt.has('flowers') ? ['#2e7fb8', '#2e7fb8', '#ffd94d', '#f2a7bb', '#2e7fb8'] : ['#f2a7bb', '#ffd94d', '#f2784b', '#b388e8', '#f2a7bb']);
  // beehive + bees
  E(c, 150, 330, 30, 36, '#f2c94c'); for (const dy of [-18, -4, 10, 24]) LINE(c, 124, 330 + dy, 176, 330 + dy, '#c9973a', 4);
  E(c, 150, 344, 9, 7, '#6b4226'); R(c, 138, 362, 24, 8, '#8a5a30');
  const bee = (x, y) => { E(c, x, y, 9, 7, '#ffd94d'); LINE(c, x - 2, y - 6, x - 2, y + 6, '#33240d', 3); E(c, x, y - 10, 7, 4, 'rgba(255,255,255,.85)'); };
  bee(196, 306); bee(112, 288); if (alt.has('bee')) bee(238, 330);
  // watering can + gnome + butterfly + birdhouse
  R(c, 356, 356, 40, 30, alt.has('can') ? '#d94f3d' : '#2e8e6e'); TRI(c, 396, 362, 424, 344, 398, 376, alt.has('can') ? '#d94f3d' : '#2e8e6e');
  c.strokeStyle = '#33506e'; c.lineWidth = 4; c.beginPath(); c.arc(376, 356, 16, Math.PI, 0); c.stroke();
  if (!alt.has('gnome')) { TRI(c, 452, 318, 482, 318, 467, 272, '#d94f3d'); C(c, 467, 326, 13, '#f2c094'); E(c, 467, 346, 14, 16, '#f4f1e6'); R(c, 452, 352, 30, 22, '#2e7fb8'); }
  const bf = (x, y, col) => { E(c, x - 11, y, 12, 8, col, -.5); E(c, x + 11, y, 12, 8, col, .5); E(c, x, y + 3, 3.5, 10, '#33240d'); };
  bf(168, 168, '#b388e8'); if (alt.has('butterfly')) bf(404, 140, '#f2784b');
  R(c, 36, 150, 34, 40, '#c98d4b'); TRI(c, 30, 150, 76, 150, 53, 126, '#b8452e'); C(c, 53, 168, 8, '#5a3420'); LINE(c, 53, 190, 53, 206, '#8a5a30', 4);
  bird(c, 250, 110, .9); bird(c, 292, 92, .75);
}

// ---------- Level 4: Night Train Station ----------
function station(c, alt) {
  sky(c, '#16264d', '#2c4470');
  for (const [x, y, r] of [[40, 40, 3], [120, 70, 2.4], [210, 34, 3], [330, 58, 2.4], [430, 30, 3], [520, 84, 2.4], [70, 120, 2.2], [270, 96, 2.2]]) star(c, x, y, r + 3);
  if (alt.has('star')) star(c, 380, 108, 9, '#ffd94d');
  C(c, 492, 58, 26, '#f4ead2'); if (!alt.has('moon')) C(c, 480, 50, 22, '#1d3260');
  // station building
  R(c, 24, 120, 300, 176, '#5a3d5e'); TRI(c, 10, 122, 338, 122, 174, 66, '#3c2a44');
  R(c, 96, 84, 156, 34, '#f4ead2'); TXT(c, alt.has('sign') ? 'MOONVALE · 9¾' : 'MOONVALE STATION', 174, 108, 19, '#3c2a44');
  for (const wx of [48, 128, 224]) { R(c, wx, 150, 52, 66, '#ffd98a'); c.strokeStyle = '#3c2a44'; c.lineWidth = 4; c.strokeRect(wx, 150, 52, 66); LINE(c, wx + 26, 150, wx + 26, 216, '#3c2a44', 3); }
  R(c, 150, 232, 48, 64, '#3c2a44'); C(c, 188, 266, 4, '#ffd94d');
  // clock tower
  R(c, 352, 96, 62, 200, '#6b4a70'); TRI(c, 344, 98, 422, 98, 383, 52, '#3c2a44');
  C(c, 383, 140, 24, '#f4ead2'); c.strokeStyle = '#3c2a44'; c.lineWidth = 4; c.beginPath(); c.arc(383, 140, 24, 0, 7); c.stroke();
  LINE(c, 383, 140, 383, 124, '#33240d', 4); LINE(c, 383, 140, alt.has('clock') ? 368 : 398, alt.has('clock') ? 150 : 146, '#33240d', 4);
  if (!alt.has('flag')) flag(c, 383, 52, '#f2a541');
  // platform + tracks
  R(c, 0, 296, 560, 34, '#7a7f8c'); R(c, 0, 296, 560, 6, '#ffd94d');
  R(c, 0, 330, 560, 90, '#2a2f3d');
  for (let x = 6; x < 560; x += 42) R(c, x, 356, 26, 10, '#5a4632');
  LINE(c, 0, 352, 560, 352, '#c7ccd6', 5); LINE(c, 0, 372, 560, 372, '#c7ccd6', 5);
  // train
  const ty = 300;
  R(c, 356, ty - 84, 190, 78, alt.has('train') ? '#2e8e6e' : '#b8452e');
  R(c, 356, ty - 84, 190, 16, '#3c2a44');
  for (const wx of [372, 418, 464]) { R(c, wx, ty - 60, 34, 34, '#ffe9a8'); c.strokeStyle = '#3c2a44'; c.lineWidth = 3; c.strokeRect(wx, ty - 60, 34, 34); }
  C(c, 389, ty - 40, 8, '#f2c094'); TRI(c, 378, ty - 46, 400, ty - 46, 389, ty - 58, '#2e7fb8');
  for (const wx of [386, 448, 510]) { C(c, wx, ty + 2, 15, '#23272f'); C(c, wx, ty + 2, 6, '#8a8f99'); }
  R(c, 520, ty - 118, 26, 36, '#3c2a44');
  if (!alt.has('steam')) { C(c, 536, ty - 134, 13, 'rgba(255,255,255,.9)'); C(c, 522, ty - 156, 17, 'rgba(255,255,255,.75)'); C(c, 500, ty - 176, 21, 'rgba(255,255,255,.55)'); }
  C(c, 552, ty - 34, 9, '#ffd94d');
  // bench, suitcases, lamp, cat, owl
  R(c, 56, 272, 110, 10, '#8a5a30'); R(c, 56, 248, 110, 9, '#8a5a30'); for (const px of [64, 148]) R(c, px, 282, 9, 16, '#3c2a44');
  R(c, 196, 262, 44, 34, '#c98d4b'); c.strokeStyle = '#6b4226'; c.lineWidth = 3; c.strokeRect(196, 262, 44, 34); LINE(c, 218, 262, 218, 296, '#6b4226', 3);
  if (alt.has('case')) { R(c, 202, 232, 34, 30, '#2e7fb8'); c.strokeRect(202, 232, 34, 30); }
  lamp(c, 288, 298);
  cat(c, 120, 300, '#23272f');
  if (!alt.has('owl')) { E(c, 452, 84, 15, 19, '#8a5a30'); C(c, 446, 78, 6, '#f4ead2'); C(c, 458, 78, 6, '#f4ead2'); C(c, 446, 78, 2.6, '#33240d'); C(c, 458, 78, 2.6, '#33240d'); TRI(c, 448, 86, 456, 86, 452, 92, '#f2a541'); LINE(c, 420, 104, 486, 100, '#5a4632', 5); }
}

// ---------- Level 5: The Old Library ----------
function library(c, alt) {
  R(c, 0, 0, 560, 420, '#4a3226');
  R(c, 0, 352, 560, 68, '#6b4226'); for (let x = 0; x < 560; x += 80) LINE(c, x, 352, x - 30, 420, 'rgba(40,24,12,.5)', 3);
  E(c, 280, 392, 210, 30, alt.has('rug') ? '#2e6e8e' : '#8e2e3c'); E(c, 280, 392, 168, 21, 'rgba(255,233,187,.28)');
  // bookshelves
  const shelf = (x, y, w, seed) => {
    R(c, x, y, w, 118, '#5a3a22');
    const cols = ['#b8452e', '#2e7fb8', '#2e8e6e', '#f2a541', '#7a4fa3', '#c98d4b', '#8e2e3c'];
    for (let row = 0; row < 2; row++) {
      let bx = x + 8;
      for (let i = 0; bx < x + w - 18; i++) {
        const bw = 13 + ((seed + i * 7 + row * 3) % 9), bh = 38 + ((seed + i * 5) % 10);
        if (!(alt.has('book') && x === 24 && row === 0 && i === 4)) { R(c, bx, y + 52 + row * 56 - bh, bw, bh, cols[(seed + i + row * 3) % cols.length]); R(c, bx + 2, y + 52 + row * 56 - bh + 5, bw - 4, 3, 'rgba(255,233,187,.7)'); }
        bx += bw + 3;
      }
      R(c, x + 4, y + 54 + row * 56, w - 8, 6, '#3c2614');
    }
  };
  shelf(24, 36, 220, 2); shelf(316, 36, 220, 5); shelf(24, 196, 150, 8);
  // arched window centre
  c.fillStyle = '#16264d'; c.beginPath(); c.moveTo(238, 196); c.lineTo(238, 96); c.arc(280, 96, 42, Math.PI, 0); c.lineTo(322, 196); c.closePath(); c.fill();
  c.strokeStyle = '#8a5a30'; c.lineWidth = 7; c.stroke();
  LINE(c, 280, 54, 280, 196, '#8a5a30', 5); LINE(c, 238, 140, 322, 140, '#8a5a30', 5);
  C(c, 300, 92, 13, '#f4ead2'); if (!alt.has('moon')) C(c, 293, 87, 11, '#16264d');
  star(c, 258, 84, 6); star(c, 262, 168, 5); if (alt.has('star')) star(c, 302, 166, 7, '#ffd94d');
  // globe, ladder, armchair + reader lamp
  C(c, 452, 262, 34, '#2e7fb8'); E(c, 438, 248, 15, 10, '#3e9e5e', -.5); E(c, 466, 276, 13, 9, '#3e9e5e', .4); E(c, 452, 288, 10, 6, '#69b45a');
  c.strokeStyle = '#c98d4b'; c.lineWidth = 4; c.beginPath(); c.arc(452, 262, 40, Math.PI * .15, Math.PI * .95); c.stroke();
  LINE(c, 452, 302, 452, 330, '#6b4226', 6); E(c, 452, 334, 26, 7, '#6b4226');
  LINE(c, 196, 352, 238, 150, '#8a5a30', 7); LINE(c, 228, 352, 268, 150, '#8a5a30', 7);
  for (let i = 0; i < 6; i++) LINE(c, 204 + i * 7, 322 - i * 32, 236 + i * 7, 322 - i * 32, '#a8622f', 6);
  E(c, 96, 330, 52, 34, alt.has('chair') ? '#2e8e6e' : '#8e2e3c'); R(c, 52, 272, 88, 52, alt.has('chair') ? '#2e8e6e' : '#8e2e3c');
  E(c, 52, 316, 16, 30, 'rgba(0,0,0,.18)'); E(c, 140, 316, 16, 30, 'rgba(0,0,0,.18)');
  if (!alt.has('cushion')) { R(c, 76, 296, 40, 34, '#f2c94c'); }
  // open book on table + teacup + candles
  R(c, 246, 322, 116, 10, '#5a3a22'); for (const px of [258, 338]) R(c, px, 332, 9, 30, '#3c2614');
  TRI(c, 304, 322, 268, 306, 268, 322, '#f8f3e2'); TRI(c, 304, 322, 340, 306, 340, 322, '#efe4c8');
  for (let i = 0; i < 3; i++) { LINE(c, 276, 312 + i * 4, 298, 318 + i * 4, '#b8a888', 2); LINE(c, 310, 318 + i * 4, 332, 312 + i * 4, '#b8a888', 2); }
  if (alt.has('tea')) { E(c, 382, 318, 16, 9, '#f4f1e6'); R(c, 368, 304, 28, 14, '#2e7fb8'); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.beginPath(); c.arc(382, 292, 7, Math.PI * .2, Math.PI * 1.2); c.stroke(); }
  const candle = (x) => { R(c, x - 5, 292, 10, 30, '#f4ead2'); E(c, x, 284, 5, 9, '#ffb84d'); C(c, x, 286, 3, '#ffe9a8'); };
  candle(222); if (!alt.has('candle')) candle(392);
  cat(c, 500, 368, '#e08a3c');
  if (alt.has('glasses')) { c.strokeStyle = '#ffd94d'; c.lineWidth = 3; c.beginPath(); c.arc(288, 338, 9, 0, 7); c.stroke(); c.beginPath(); c.arc(310, 338, 9, 0, 7); c.stroke(); LINE(c, 297, 338, 301, 338, '#ffd94d', 3); }
}

// ---------- Level 6: Lantern Night Market ----------
function market(c, alt) {
  sky(c, '#1c2a52', '#463a6e');
  for (const [x, y] of [[36, 36], [140, 24], [250, 44], [360, 26], [470, 40], [530, 90], [90, 84]]) star(c, x, y, 5);
  C(c, 64, 66, 22, '#f4ead2'); C(c, 54, 59, 18, '#222f57');
  // string lanterns
  const lantern = (x, y, col, s = 1) => { LINE(c, x, y - 26 * s, x, y - 14 * s, '#2a2138', 2.5); E(c, x, y, 15 * s, 18 * s, col); E(c, x, y, 7 * s, 18 * s, 'rgba(255,255,255,.35)'); R(c, x - 7 * s, y - 19 * s, 14 * s, 5 * s, '#8a5a1d'); LINE(c, x, y + 18 * s, x, y + 30 * s, '#f2c94c', 3); };
  c.strokeStyle = 'rgba(20,16,40,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 30); c.quadraticCurveTo(280, 96, 560, 24); c.stroke();
  const cols = ['#d94f3d', '#f2a541', '#f2c94c', '#2e8e6e', '#f2784b', '#b388e8', '#d94f3d'];
  cols.forEach((col, i) => { const x = 52 + i * 76, y = 62 + Math.sin(i / 6 * Math.PI) * 26; if (i === 3 && alt.has('lantern')) return; lantern(x, y, i === 5 && alt.has('lampcol') ? '#2e7fb8' : col, 1); });
  // stalls
  const stall = (x, awn, sign) => {
    R(c, x, 250, 150, 104, '#6b4226'); R(c, x - 6, 240, 162, 16, '#8a5a30');
    for (let i = 0; i < 5; i++) { const col = i % 2 ? '#f8f3e2' : awn; TRI(c, x - 14 + i * 36, 196, x + 22 + i * 36, 196, x + 4 + i * 36, 148, col); }
    R(c, x + 28, 204, 94, 28, '#f4ead2'); TXT(c, sign, x + 75, 224, 17, '#6b2e1d');
    for (const px of [x + 4, x + 138]) R(c, px, 196, 8, 158, '#5a3420');
  };
  stall(28, '#d94f3d', alt.has('sign') ? 'NOODLES 24H' : 'NOODLES');
  stall(382, alt.has('awning') ? '#2e7fb8' : '#2e8e6e', 'SWEETS');
  // noodle stall: pots + bowls + steam
  E(c, 78, 238, 30, 12, '#3c3f47'); R(c, 50, 238, 56, 22, '#565b66');
  if (!alt.has('steam')) for (const dx of [-14, 2, 16]) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3.5; c.beginPath(); c.arc(78 + dx, 216, 8, Math.PI * .15, Math.PI * 1.15); c.stroke(); }
  for (const bx of [128, 158]) { E(c, bx, 244, 17, 9, '#f4f1e6'); E(c, bx, 241, 14, 6, '#f2c94c'); }
  // sweets stall: jars + candy
  ['#f2784b', '#f2a7bb', '#b388e8'].forEach((col, i) => { const x = 420 + i * 44; R(c, x - 16, 216, 32, 26, 'rgba(220,240,250,.55)'); for (let j = 0; j < 5; j++) C(c, x - 8 + (j % 3) * 8, 234 - Math.floor(j / 3) * 9, 5, col); R(c, x - 18, 208, 36, 8, '#8a5a1d'); });
  if (alt.has('lollipop')) { LINE(c, 524, 240, 524, 196, '#f4f1e6', 4); C(c, 524, 182, 17, '#f2784b'); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.arc(524, 182, 10, 0, 4.4); c.stroke(); }
  // centre: performer with drum + crowd silhouettes
  R(c, 0, 354, 560, 66, '#2c2140');
  C(c, 280, 238, 17, '#f2c094'); TRI(c, 258, 230, 302, 230, 280, 198, '#d94f3d'); C(c, 280, 198, 6, '#ffd94d');
  R(c, 262, 254, 36, 52, alt.has('coat') ? '#2e7fb8' : '#7a4fa3');
  E(c, 280, 322, 40, 26, '#b8452e'); E(c, 280, 306, 40, 13, '#f4ead2');
  LINE(c, 266, 266, 240, 296, '#f2c094', 8); LINE(c, 294, 266, 322, 292, '#f2c094', 8);
  LINE(c, 240, 296, 228, 282, '#c98d4b', 5); LINE(c, 322, 292, 336, 278, '#c98d4b', 5);
  const person = (x, col, hat) => { C(c, x, 356, 14, '#f2c094'); if (hat) TRI(c, x - 18, 350, x + 18, 350, x, 330, hat); R(c, x - 15, 368, 30, 52, col); };
  person(196, '#2e7fb8', '#f2c94c'); person(356, '#2e8e6e', null);
  if (!alt.has('child')) { C(c, 322, 384, 11, '#f2c094'); R(c, 311, 394, 22, 30, '#f2784b'); }
  cat(c, 110, 398, '#23272f');
  if (alt.has('balloon')) { LINE(c, 196, 352, 176, 300, 'rgba(255,255,255,.7)', 2); E(c, 172, 278, 20, 25, '#d94f3d'); TRI(c, 167, 302, 177, 302, 172, 310, '#b8452e'); E(c, 164, 268, 6, 10, 'rgba(255,255,255,.5)'); }
  lamp(c, 512, 356); lamp(c, 44, 356, !alt.has('darklamp'));
}

export const LEVELS = [
  { name: 'Lantern Harbour', time: 120, paint: harbour, diffs: [
    { id: 'cloud', x: 350, y: 104, r: 40, label: 'a cloud has drifted away' },
    { id: 'bird', x: 300, y: 128, r: 30, label: 'a red bird joined the sky' },
    { id: 'stripe', x: 484, y: 144, r: 38, label: 'the lighthouse stripes turned blue' },
    { id: 'sail', x: 186, y: 232, r: 42, label: 'the big sail turned gold' },
    { id: 'portholes', x: 142, y: 318, r: 44, label: 'the portholes vanished' },
    { id: 'fish', x: 434, y: 360, r: 34, label: 'the fisherman caught one!' },
    { id: 'crate', x: 67, y: 318, r: 30, label: 'a crate is missing from the dock' },
    { id: 'buoy', x: 262, y: 392, r: 32, label: 'a buoy bobbed up' },
  ] },
  { name: 'The Corner Bakery', time: 115, paint: bakery, diffs: [
    { id: 'awning', x: 120, y: 40, r: 52, label: 'the awning stripes turned green' },
    { id: 'sign', x: 388, y: 63, r: 60, label: 'the sign changed its mind' },
    { id: 'jar', x: 386, y: 118, r: 32, label: 'a jam jar is missing' },
    { id: 'clock', x: 492, y: 196, r: 36, label: 'the clock runs backwards' },
    { id: 'loaf', x: 240, y: 262, r: 40, label: 'one loaf got eaten' },
    { id: 'cake', x: 330, y: 228, r: 44, label: 'the cake turned purple' },
    { id: 'candle', x: 330, y: 196, r: 28, label: 'someone lit a candle' },
    { id: 'cat', x: 502, y: 330, r: 40, label: 'the cat changed colour' },
    { id: 'mouse', x: 152, y: 394, r: 36, label: 'a mouse moved in' },
  ] },
  { name: 'Marigold Garden', time: 110, paint: garden, diffs: [
    { id: 'apples', x: 84, y: 222, r: 52, label: 'the apples all fell' },
    { id: 'roof', x: 280, y: 196, r: 48, label: 'the roof was repainted blue' },
    { id: 'smoke', x: 338, y: 142, r: 38, label: 'the chimney stopped smoking' },
    { id: 'flowers', x: 462, y: 382, r: 54, label: 'the flower bed turned blue' },
    { id: 'bee', x: 238, y: 330, r: 30, label: 'an extra bee is on duty' },
    { id: 'can', x: 388, y: 362, r: 40, label: 'the watering can turned red' },
    { id: 'gnome', x: 467, y: 318, r: 44, label: 'the gnome has wandered off' },
    { id: 'butterfly', x: 404, y: 140, r: 34, label: 'an orange butterfly arrived' },
  ] },
  { name: 'Moonvale Station', time: 105, paint: station, diffs: [
    { id: 'star', x: 380, y: 108, r: 30, label: 'a gold star appeared' },
    { id: 'moon', x: 488, y: 56, r: 38, label: 'the moon became full' },
    { id: 'sign', x: 174, y: 101, r: 58, label: 'the station sign is lying' },
    { id: 'clock', x: 383, y: 140, r: 36, label: 'the tower clock disagrees' },
    { id: 'flag', x: 400, y: 40, r: 30, label: 'the tower flag is gone' },
    { id: 'train', x: 450, y: 258, r: 56, label: 'the train turned green' },
    { id: 'steam', x: 518, y: 140, r: 44, label: 'the steam vanished' },
    { id: 'case', x: 219, y: 246, r: 34, label: 'an extra suitcase appeared' },
    { id: 'owl', x: 452, y: 84, r: 36, label: 'the owl flew away' },
  ] },
  { name: 'The Old Library', time: 100, paint: library, diffs: [
    { id: 'rug', x: 280, y: 392, r: 56, label: 'the rug turned teal' },
    { id: 'book', x: 108, y: 72, r: 34, label: 'a book is missing from the shelf' },
    { id: 'moon', x: 298, y: 90, r: 32, label: 'the moon became full' },
    { id: 'star', x: 302, y: 166, r: 28, label: 'a gold star appeared' },
    { id: 'chair', x: 62, y: 288, r: 30, label: 'the armchair turned green' },
    { id: 'cushion', x: 100, y: 315, r: 28, label: 'the cushion is gone' },
    { id: 'tea', x: 382, y: 312, r: 32, label: 'someone brought tea' },
    { id: 'candle', x: 392, y: 300, r: 32, label: 'a candle went out' },
    { id: 'glasses', x: 299, y: 338, r: 32, label: 'reading glasses appeared' },
  ] },
  { name: 'Lantern Night Market', time: 95, paint: market, diffs: [
    { id: 'lantern', x: 280, y: 88, r: 38, label: 'a lantern went missing' },
    { id: 'lampcol', x: 432, y: 76, r: 36, label: 'a lantern turned blue' },
    { id: 'sign', x: 103, y: 218, r: 52, label: 'the noodle sign changed' },
    { id: 'awning', x: 457, y: 172, r: 56, label: 'the sweets awning turned blue' },
    { id: 'steam', x: 78, y: 212, r: 40, label: 'the noodle steam vanished' },
    { id: 'lollipop', x: 524, y: 198, r: 40, label: 'a giant lollipop appeared' },
    { id: 'coat', x: 280, y: 278, r: 42, label: 'the drummer changed coats' },
    { id: 'child', x: 322, y: 396, r: 34, label: 'the child slipped away' },
    { id: 'balloon', x: 176, y: 292, r: 44, label: 'a red balloon floated in' },
    { id: 'darklamp', x: 44, y: 252, r: 40, label: 'a street lamp went dark' },
  ] },
];
