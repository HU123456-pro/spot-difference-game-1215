// The Twin Lanterns — procedural scenes. Every picture is drawn with canvas
// primitives; a "difference" is one element drawn two ways (a = original,
// b = twin). No external assets, so the game plays fully offline.
'use strict';

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 560, 420);
}
function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function lantern(ctx, x, y, s, body, band) {
  glow(ctx, x, y, 46 * s, 'rgba(255,190,90,.55)');
  ctx.strokeStyle = 'rgba(30,20,50,.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 34 * s); ctx.lineTo(x, y - 18 * s); ctx.stroke();
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(x, y, 17 * s, 20 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = band; ctx.lineWidth = 1.6;
  for (const dx of [-11, -5.5, 0, 5.5, 11]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(dx) * s + 2, 20 * s, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(x - 7 * s, y - 23 * s, 14 * s, 5 * s);
  ctx.fillRect(x - 7 * s, y + 18 * s, 14 * s, 5 * s);
  ctx.strokeStyle = '#d94f4f'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x, y + 23 * s); ctx.lineTo(x, y + 38 * s); ctx.stroke();
  circle(ctx, x, y + 40 * s, 3.4 * s, '#d94f4f');
}
function star(ctx, x, y, s, color) {
  ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? s * 0.45 : s, a = -Math.PI / 2 + i * Math.PI / 5;
    const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function house(ctx, x, y, w, h, wall, roof, litWindows) {
  ctx.fillStyle = wall; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = roof; ctx.beginPath();
  ctx.moveTo(x - 10, y); ctx.lineTo(x + w / 2, y - h * 0.42); ctx.lineTo(x + w + 10, y);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < litWindows.length; i++) {
    const wx = x + 14 + (i % 3) * (w - 40) / 2, wy = y + 18 + Math.floor(i / 3) * 44;
    ctx.fillStyle = litWindows[i] ? '#ffd98a' : '#241a3d';
    ctx.fillRect(wx, wy, 20, 26);
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; ctx.strokeRect(wx, wy, 20, 26);
    ctx.beginPath(); ctx.moveTo(wx + 10, wy); ctx.lineTo(wx + 10, wy + 26); ctx.stroke();
  }
}
function cat(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, 20 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x + 18 * s, y - 10 * s, 11 * s, color);
  ctx.beginPath();
  ctx.moveTo(x + 10 * s, y - 18 * s); ctx.lineTo(x + 13 * s, y - 28 * s); ctx.lineTo(x + 18 * s, y - 19 * s);
  ctx.moveTo(x + 20 * s, y - 19 * s); ctx.lineTo(x + 26 * s, y - 27 * s); ctx.lineTo(x + 28 * s, y - 16 * s);
  ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 18 * s, y); ctx.quadraticCurveTo(x - 34 * s, y - 16 * s, x - 28 * s, y - 30 * s); ctx.stroke();
  circle(ctx, x + 21 * s, y - 11 * s, 1.8 * s, '#ffd98a');
}
function tree(ctx, x, y, s, leaf) {
  ctx.fillStyle = '#5a3d26'; ctx.fillRect(x - 6 * s, y - 60 * s, 12 * s, 60 * s);
  circle(ctx, x, y - 92 * s, 42 * s, leaf);
  circle(ctx, x - 34 * s, y - 66 * s, 30 * s, leaf);
  circle(ctx, x + 34 * s, y - 66 * s, 30 * s, leaf);
}
function boat(ctx, x, y, s, sail) {
  ctx.fillStyle = '#7a4a28'; ctx.beginPath();
  ctx.moveTo(x - 52 * s, y); ctx.lineTo(x + 52 * s, y); ctx.lineTo(x + 36 * s, y + 20 * s);
  ctx.lineTo(x - 36 * s, y + 20 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = 4 * s;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 74 * s); ctx.stroke();
  ctx.fillStyle = sail; ctx.beginPath();
  ctx.moveTo(x + 4 * s, y - 72 * s); ctx.lineTo(x + 4 * s, y - 6 * s); ctx.lineTo(x + 44 * s, y - 6 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath();
  ctx.moveTo(x - 4 * s, y - 64 * s); ctx.lineTo(x - 4 * s, y - 6 * s); ctx.lineTo(x - 34 * s, y - 6 * s);
  ctx.closePath(); ctx.fill();
}
function cake(ctx, x, y, s, icing, cherry) {
  ctx.fillStyle = '#f7e3c3'; ctx.fillRect(x - 46 * s, y - 34 * s, 92 * s, 34 * s);
  ctx.fillStyle = icing; ctx.fillRect(x - 46 * s, y - 44 * s, 92 * s, 14 * s);
  for (let i = 0; i < 6; i++) circle(ctx, x - 38 * s + i * 15 * s, y - 28 * s, 6 * s, icing);
  ctx.fillStyle = '#f7e3c3'; ctx.fillRect(x - 32 * s, y - 72 * s, 64 * s, 28 * s);
  ctx.fillStyle = icing; ctx.fillRect(x - 32 * s, y - 80 * s, 64 * s, 12 * s);
  if (cherry) { circle(ctx, x, y - 88 * s, 8 * s, '#c92a3a'); circle(ctx, x - 3 * s, y - 91 * s, 2.6 * s, '#ffb3ba'); }
  ctx.fillStyle = '#d9c8a9'; ctx.beginPath(); ctx.ellipse(x, y + 4 * s, 58 * s, 8 * s, 0, 0, Math.PI * 2); ctx.fill();
}
function cup(ctx, x, y, s, color, steam) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x - 20 * s, y - 26 * s); ctx.lineTo(x + 20 * s, y - 26 * s);
  ctx.lineTo(x + 15 * s, y + 6 * s); ctx.lineTo(x - 15 * s, y + 6 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 5 * s;
  ctx.beginPath(); ctx.arc(x + 24 * s, y - 11 * s, 9 * s, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#6b4226'; ctx.beginPath(); ctx.ellipse(x, y - 26 * s, 20 * s, 5 * s, 0, 0, Math.PI * 2); ctx.fill();
  if (steam) {
    ctx.strokeStyle = 'rgba(120,110,140,.65)'; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
    for (const dx of [-8, 6]) {
      ctx.beginPath(); ctx.moveTo(x + dx * s, y - 36 * s);
      ctx.quadraticCurveTo(x + (dx + 7) * s, y - 48 * s, x + dx * s, y - 60 * s); ctx.stroke();
    }
  }
}
function balloon(ctx, x, y, s, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, 24 * s, 30 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 5 * s, y + 29 * s); ctx.lineTo(x + 5 * s, y + 29 * s); ctx.lineTo(x, y + 37 * s); ctx.fill();
  ctx.strokeStyle = 'rgba(60,50,80,.7)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x, y + 37 * s);
  ctx.quadraticCurveTo(x + 10 * s, y + 58 * s, x, y + 80 * s); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  ctx.beginPath(); ctx.ellipse(x - 9 * s, y - 12 * s, 6 * s, 11 * s, -0.4, 0, Math.PI * 2); ctx.fill();
}
function flower(ctx, x, y, s, petal) {
  ctx.strokeStyle = '#3e7d44'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 26 * s); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    circle(ctx, x + Math.cos(a) * 10 * s, y - 34 * s + Math.sin(a) * 10 * s, 8 * s, petal);
  }
  circle(ctx, x, y - 34 * s, 6.5 * s, '#ffd23e');
}
function sign(ctx, x, y, s, board, glyph) {
  ctx.fillStyle = '#5a3d26'; ctx.fillRect(x - 4 * s, y, 8 * s, 56 * s);
  ctx.fillStyle = board; ctx.fillRect(x - 44 * s, y - 40 * s, 88 * s, 42 * s);
  ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2; ctx.strokeRect(x - 44 * s, y - 40 * s, 88 * s, 42 * s);
  ctx.fillStyle = '#fff6e0'; ctx.font = `bold ${30 * s}px Georgia`; ctx.textAlign = 'center';
  ctx.fillText(glyph, x, y - 9 * s);
}
function flag(ctx, x, y, s, color) {
  ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = 3.4 * s;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 62 * s); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x, y - 62 * s); ctx.lineTo(x + 40 * s, y - 52 * s); ctx.lineTo(x, y - 40 * s);
  ctx.closePath(); ctx.fill();
}
function owl(ctx, x, y, s, body) {
  ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(x, y, 19 * s, 25 * s, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x - 8 * s, y - 10 * s, 7.5 * s, '#fff6e0');
  circle(ctx, x + 8 * s, y - 10 * s, 7.5 * s, '#fff6e0');
  circle(ctx, x - 8 * s, y - 10 * s, 3.4 * s, '#241a3d');
  circle(ctx, x + 8 * s, y - 10 * s, 3.4 * s, '#241a3d');
  ctx.fillStyle = '#e8a13a'; ctx.beginPath();
  ctx.moveTo(x - 4 * s, y - 2 * s); ctx.lineTo(x + 4 * s, y - 2 * s); ctx.lineTo(x, y + 5 * s); ctx.fill();
  ctx.fillStyle = 'rgba(255,246,224,.85)';
  ctx.beginPath(); ctx.ellipse(x, y + 13 * s, 11 * s, 12 * s, 0, 0, Math.PI * 2); ctx.fill();
}
function pumpkin(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  for (const dx of [-16, 0, 16]) { ctx.beginPath(); ctx.ellipse(x + dx * s, y, 17 * s, 15 * s, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#3e7d44'; ctx.fillRect(x - 3 * s, y - 21 * s, 7 * s, 9 * s);
}
function fish(ctx, x, y, s, color, flip) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0, 24, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-36, -13); ctx.lineTo(-36, 13); ctx.closePath(); ctx.fill();
  circle(ctx, 13, -3, 3, '#141021');
  ctx.restore();
}
function bunting(ctx, x1, y1, x2, y2, colors, skip) {
  ctx.strokeStyle = 'rgba(40,30,60,.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 42, x2, y2); ctx.stroke();
  for (let i = 1; i < 10; i++) {
    if (i === skip) continue;
    const t = i / 10, mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 42;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    ctx.fillStyle = colors[i % colors.length]; ctx.beginPath();
    ctx.moveTo(px - 11, py); ctx.lineTo(px + 11, py); ctx.lineTo(px, py + 24); ctx.closePath(); ctx.fill();
  }
}

// ---- Scene 1: Lantern Festival (night) ----
function baseFestival(ctx) {
  sky(ctx, '#1b1440', '#4a2a63');
  for (let i = 0; i < 46; i++) {
    const x = (i * 137) % 560, y = (i * 71) % 190;
    circle(ctx, x, y, i % 5 ? 1.4 : 2.4, 'rgba(255,240,200,.85)');
  }
  ctx.fillStyle = '#2a1c4d';
  ctx.beginPath(); ctx.moveTo(0, 300); ctx.quadraticCurveTo(150, 238, 300, 292);
  ctx.quadraticCurveTo(440, 340, 560, 286); ctx.lineTo(560, 420); ctx.lineTo(0, 420); ctx.fill();
  house(ctx, 36, 252, 128, 104, '#3d2a63', '#241743', [1, 0, 1, 1, 0, 1]);
  house(ctx, 392, 244, 132, 112, '#46306e', '#2a1c4d', [0, 1, 1, 1, 1, 0]);
  house(ctx, 216, 276, 116, 84, '#37265a', '#20153e', [1, 1, 0]);
  ctx.fillStyle = '#1d2a52'; ctx.fillRect(0, 356, 560, 64);
  ctx.strokeStyle = 'rgba(255,200,110,.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const x = (i * 83) % 540, y = 366 + (i * 29) % 44;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y); ctx.stroke();
  }
  bunting(ctx, 10, 96, 300, 70, ['#e85d75', '#ffd23e', '#4ecdc4', '#ff9d5c'], -1);
  lantern(ctx, 92, 168, 1.05, '#ff8c42', 'rgba(160,60,20,.55)');
  lantern(ctx, 468, 158, 1.05, '#e85d75', 'rgba(140,30,60,.55)');
  lantern(ctx, 282, 128, 0.85, '#ffd23e', 'rgba(170,120,10,.55)');
  tree(ctx, 186, 356, 0.9, '#2e5d4b');
  tree(ctx, 372, 360, 0.8, '#356a54');
}
// ---- Scene 2: The Bakery (morning) ----
function baseBakery(ctx) {
  sky(ctx, '#ffe8c9', '#fff6e6');
  circle(ctx, 492, 58, 30, '#ffd23e'); glow(ctx, 492, 58, 90, 'rgba(255,210,80,.5)');
  ctx.fillStyle = '#f2d7ae'; ctx.fillRect(0, 330, 560, 90);
  ctx.fillStyle = '#e8c491'; for (let i = 0; i < 8; i++) ctx.fillRect(i * 74, 330, 3, 90);
  ctx.fillStyle = '#fff1dc'; ctx.fillRect(70, 120, 420, 214);
  ctx.fillStyle = '#c9563c'; ctx.beginPath();
  ctx.moveTo(48, 124); ctx.lineTo(280, 44); ctx.lineTo(512, 124); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 ? '#fff6e6' : '#e85d75';
    ctx.beginPath(); ctx.moveTo(92 + i * 42, 196); ctx.lineTo(134 + i * 42, 196);
    ctx.lineTo(126 + i * 42, 232); ctx.lineTo(100 + i * 42, 232); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(84, 186, 392, 12);
  ctx.fillStyle = '#7ec8e3'; ctx.fillRect(112, 248, 150, 86); ctx.fillRect(298, 248, 150, 86);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 5;
  ctx.strokeRect(112, 248, 150, 86); ctx.strokeRect(298, 248, 150, 86);
  ctx.beginPath(); ctx.moveTo(187, 248); ctx.lineTo(187, 334); ctx.moveTo(373, 248); ctx.lineTo(373, 334); ctx.stroke();
  ctx.fillStyle = '#a4713e'; ctx.fillRect(112, 300, 150, 8); ctx.fillRect(298, 300, 150, 8);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#e8a13a'; ctx.beginPath();
    ctx.ellipse(140 + i * 34, 292, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c97b3d'; ctx.beginPath();
    ctx.ellipse(326 + i * 34, 292, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  sign(ctx, 280, 176, 1.15, '#8a5a2b', 'BAKERY');
  flower(ctx, 52, 392, 1.1, '#e85d75'); flower(ctx, 508, 392, 1.1, '#9b7ede');
  flower(ctx, 84, 404, 0.9, '#ff9d5c'); flower(ctx, 478, 406, 0.9, '#e85d75');
}
// ---- Scene 3: Market Day (noon) ----
function baseMarket(ctx) {
  sky(ctx, '#aee3f5', '#e8fbff');
  circle(ctx, 66, 56, 28, '#ffd23e'); glow(ctx, 66, 56, 84, 'rgba(255,220,90,.55)');
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  for (const [x, y, s] of [[180, 62, 1], [400, 44, 0.8], [500, 96, 0.7]]) {
    ctx.beginPath(); ctx.ellipse(x, y, 46 * s, 17 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 30 * s, y + 4 * s, 34 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#d9b380'; ctx.fillRect(0, 322, 560, 98);
  house(ctx, 18, 196, 110, 126, '#f7e3c3', '#c9563c', [1, 1, 0, 0, 1, 1]);
  house(ctx, 432, 190, 112, 132, '#f3d9b8', '#a84a63', [1, 0, 1, 1, 0, 1]);
  for (const [x, c1] of [[150, '#4ecdc4'], [300, '#ff9d5c']]) {
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x, 268, 118, 58);
    ctx.fillStyle = '#6b4226'; ctx.fillRect(x - 6, 260, 130, 10);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#fff6e6' : c1;
      ctx.beginPath(); ctx.moveTo(x - 8 + i * 22, 214); ctx.lineTo(x + 14 + i * 22, 214);
      ctx.lineTo(x + 8 + i * 22, 244); ctx.lineTo(x - 2 + i * 22, 244); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#5a3d26'; ctx.fillRect(x + 4, 214, 6, 52); ctx.fillRect(x + 108, 214, 6, 52);
    for (let i = 0; i < 5; i++) circle(ctx, x + 18 + i * 21, 252, 9, ['#e85d75', '#ffd23e', '#7bc96f', '#ff8c42', '#9b7ede'][i]);
  }
  tree(ctx, 280, 330, 0.95, '#4e9a51');
  bunting(ctx, 60, 130, 500, 118, ['#e85d75', '#ffd23e', '#4ecdc4', '#9b7ede'], -1);
  pumpkin(ctx, 96, 382, 1, '#ff8c42'); pumpkin(ctx, 470, 386, 0.9, '#e8732a');
}
// ---- Scene 4: Harbor Dusk (finale) ----
function baseHarbor(ctx) {
  sky(ctx, '#3a2a63', '#e8734a');
  circle(ctx, 280, 262, 44, '#ffb35c'); glow(ctx, 280, 262, 150, 'rgba(255,160,80,.6)');
  ctx.fillStyle = '#2a1c4d';
  ctx.beginPath(); ctx.moveTo(0, 268); ctx.quadraticCurveTo(120, 224, 240, 262);
  ctx.lineTo(240, 300); ctx.lineTo(0, 300); ctx.fill();
  ctx.beginPath(); ctx.moveTo(560, 258); ctx.quadraticCurveTo(450, 218, 340, 258);
  ctx.lineTo(340, 300); ctx.lineTo(560, 300); ctx.fill();
  ctx.fillStyle = '#27355e'; ctx.fillRect(0, 296, 560, 124);
  ctx.fillStyle = 'rgba(255,170,90,.5)';
  for (let i = 0; i < 12; i++) ctx.fillRect(238 + (i % 3) * 30 - 14, 306 + i * 9, 56 - (i % 3) * 12, 3.4);
  ctx.strokeStyle = 'rgba(190,215,255,.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const x = (i * 97) % 530, y = 312 + (i * 37) % 96;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30, y); ctx.stroke();
  }
  ctx.fillStyle = '#4a3421'; ctx.fillRect(0, 372, 190, 14);
  for (let i = 0; i < 5; i++) ctx.fillRect(12 + i * 42, 386, 10, 34);
  lantern(ctx, 52, 322, 0.8, '#ff8c42', 'rgba(160,60,20,.55)');
  lantern(ctx, 508, 316, 0.8, '#ffd23e', 'rgba(170,120,10,.55)');
  house(ctx, 24, 196, 96, 76, '#37265a', '#20153e', [1, 1, 0]);
  house(ctx, 446, 190, 98, 80, '#3d2a63', '#241743', [0, 1, 1]);
  for (let i = 0; i < 26; i++) circle(ctx, (i * 173) % 560, (i * 53) % 120, 1.5, 'rgba(255,240,200,.8)');
}

const SCENES = [
  { name: 'Scene 1 · Lantern Festival', seconds: 180, base: baseFestival, diffs: [
    { x: 470, y: 74, r: 40, label: 'the moon changed phase',
      a: c => { circle(c, 470, 74, 30, '#ffe9b8'); glow(c, 470, 74, 80, 'rgba(255,230,170,.5)'); },
      b: c => { circle(c, 470, 74, 30, '#ffe9b8'); circle(c, 486, 66, 26, '#241a4a'); } },
    { x: 64, y: 238, r: 32, label: 'the rooftop cat vanished',
      a: c => cat(c, 64, 238, 0.95, '#191028'), b: c => {} },
    { x: 282, y: 386, r: 52, label: 'the boat sail changed colour',
      a: c => boat(c, 282, 384, 0.95, '#e85d75'), b: c => boat(c, 282, 384, 0.95, '#4ecdc4') },
    { x: 186, y: 252, r: 36, label: 'a star lantern appeared in the tree',
      a: c => {}, b: c => star(c, 186, 252, 20, '#ffd23e') },
    { x: 468, y: 158, r: 34, label: 'the pink lantern turned violet',
      a: c => {}, b: c => lantern(c, 468, 158, 1.05, '#9b7ede', 'rgba(90,60,160,.6)') },
    { x: 452, y: 374, r: 38, label: 'a fish leapt from the river',
      a: c => fish(c, 452, 374, 0.9, '#7ec8e3', false), b: c => {} },
    { x: 92, y: 300, r: 30, label: 'a window went dark',
      a: c => { c.fillStyle = '#ffd98a'; c.fillRect(82, 288, 20, 26); },
      b: c => { c.fillStyle = '#241a3d'; c.fillRect(82, 288, 20, 26); } },
  ]},
  { name: 'Scene 2 · The Bakery', seconds: 170, base: baseBakery, diffs: [
    { x: 187, y: 278, r: 52, label: 'the cake icing changed flavour',
      a: c => cake(c, 187, 322, 0.92, '#e85d75', true), b: c => cake(c, 187, 322, 0.92, '#7bc96f', true) },
    { x: 373, y: 286, r: 40, label: 'the cherry went missing',
      a: c => cake(c, 373, 322, 0.8, '#ff9d5c', true), b: c => cake(c, 373, 322, 0.8, '#ff9d5c', false) },
    { x: 280, y: 150, r: 46, label: 'the shop sign changed',
      a: c => {}, b: c => sign(c, 280, 176, 1.15, '#4e7d8a', 'CAKES') },
    { x: 96, y: 92, r: 38, label: 'a balloon drifted in',
      a: c => {}, b: c => balloon(c, 96, 84, 1, '#e85d75') },
    { x: 452, y: 368, r: 40, label: 'the coffee lost its steam',
      a: c => cup(c, 452, 378, 1.15, '#4ecdc4', true), b: c => cup(c, 452, 378, 1.15, '#4ecdc4', false) },
    { x: 108, y: 368, r: 38, label: 'the cat changed colour',
      a: c => cat(c, 108, 376, 1.05, '#e8913a'), b: c => cat(c, 108, 376, 1.05, '#5a5a72') },
    { x: 280, y: 84, r: 34, label: 'a flag appeared on the roof',
      a: c => {}, b: c => flag(c, 280, 108, 1, '#e85d75') },
  ]},
  { name: 'Scene 3 · Market Day', seconds: 160, base: baseMarket, diffs: [
    { x: 209, y: 238, r: 44, label: 'the stall awning changed colour',
      a: c => {}, b: c => { for (let i = 0; i < 6; i += 2) { c.fillStyle = '#e85d75';
        c.beginPath(); c.moveTo(142 + i * 22, 214); c.lineTo(164 + i * 22, 214);
        c.lineTo(158 + i * 22, 244); c.lineTo(148 + i * 22, 244); c.closePath(); c.fill(); } } },
    { x: 280, y: 206, r: 40, label: 'an owl moved into the tree',
      a: c => {}, b: c => owl(c, 280, 212, 1, '#8a6a4a') },
    { x: 96, y: 382, r: 40, label: 'the pumpkin turned green',
      a: c => {}, b: c => pumpkin(c, 96, 382, 1, '#7bc96f') },
    { x: 488, y: 150, r: 40, label: 'a balloon escaped',
      a: c => balloon(c, 488, 138, 0.95, '#9b7ede'), b: c => {} },
    { x: 359, y: 252, r: 36, label: 'the fruit changed',
      a: c => {}, b: c => { for (let i = 0; i < 5; i++) circle(c, 318 + i * 21, 252, 9, '#e85d75'); } },
    { x: 73, y: 168, r: 36, label: 'the chimney smoke stopped',
      a: c => { c.fillStyle = 'rgba(255,255,255,.85)';
        circle(c, 66, 158, 10, 'rgba(255,255,255,.85)'); circle(c, 78, 140, 13, 'rgba(255,255,255,.8)');
        circle(c, 94, 120, 16, 'rgba(255,255,255,.7)'); }, b: c => {} },
    { x: 280, y: 372, r: 42, label: 'the market cat swapped sides',
      a: c => cat(c, 252, 384, 1, '#3a3a4d'), b: c => cat(c, 308, 384, 1, '#3a3a4d') },
  ]},
  { name: 'Scene 4 · Harbor Dusk', seconds: 150, base: baseHarbor, diffs: [
    { x: 150, y: 340, r: 54, label: 'the sail changed colour',
      a: c => boat(c, 150, 338, 1.05, '#fff6e0'), b: c => boat(c, 150, 338, 1.05, '#e85d75') },
    { x: 420, y: 352, r: 50, label: 'the little boat vanished',
      a: c => boat(c, 420, 350, 0.8, '#4ecdc4'), b: c => {} },
    { x: 72, y: 96, r: 38, label: 'a bright star appeared',
      a: c => {}, b: c => star(c, 72, 96, 22, '#ffe9b8') },
    { x: 508, y: 316, r: 34, label: 'the harbor lantern went out',
      a: c => {}, b: c => lantern(c, 508, 316, 0.8, '#5a4a72', 'rgba(40,30,60,.7)') },
    { x: 330, y: 392, r: 40, label: 'a fish jumped at dusk',
      a: c => {}, b: c => fish(c, 330, 388, 0.95, '#ffb35c', true) },
    { x: 120, y: 344, r: 36, label: 'the dock cat left',
      a: c => cat(c, 118, 356, 0.95, '#191028'), b: c => {} },
    { x: 486, y: 240, r: 34, label: 'a window lit up',
      a: c => { c.fillStyle = '#241a3d'; c.fillRect(476, 228, 20, 26); },
      b: c => { c.fillStyle = '#ffd98a'; c.fillRect(476, 228, 20, 26); } },
  ]},
];
