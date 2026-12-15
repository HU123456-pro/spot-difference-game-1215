// The Twin Lanterns — game logic: levels, timer, scoring, hints, keyboard
// reticle, sound, and screenshot poses (?shot=play|menu|bakery|win).
import { LEVELS } from './scenes.js';

const $ = (id) => document.getElementById(id);
const left = $('left'), right = $('right');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const S = {
  level: 0, found: new Set(), score: 0, totalScore: 0, hints: 3,
  timeLeft: 0, timeTotal: 0, mistakes: 0, combo: 0, lastFindAt: 0,
  playing: false, paused: false, sound: true, hintPulse: null,
  reticle: { x: 280, y: 210, side: 1 }, flashes: [], stars: {},
};
let timer = null, audio = null;

function beep(freq, dur = .12, type = 'sine', gain = .12) {
  if (!S.sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch { /* sound is decoration */ }
}
const chime = () => { beep(880, .14); setTimeout(() => beep(1318, .2), 90); };
const buzz = () => beep(160, .22, 'sawtooth', .07);
const fanfare = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .26), i * 130));

function msg(t) { $('msg').textContent = t; }

function draw() {
  const lv = LEVELS[S.level];
  for (const [canvas, alt] of [[left, new Set()], [right, new Set(lv.diffs.map(d => d.id))]]) {
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, 560, 420);
    lv.paint(c, alt);
    // found markers: gold ring + tick, on both pictures
    for (const d of lv.diffs) if (S.found.has(d.id)) {
      c.strokeStyle = '#ffd94d'; c.lineWidth = 5;
      c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 34), 0, 7); c.stroke();
      c.strokeStyle = 'rgba(90,52,10,.85)'; c.lineWidth = 2;
      c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 34) + 4, 0, 7); c.stroke();
      c.fillStyle = '#2e8e4f'; c.beginPath(); c.arc(d.x + Math.min(d.r, 34) * .72, d.y - Math.min(d.r, 34) * .72, 12, 0, 7); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.lineCap = 'round';
      const tx = d.x + Math.min(d.r, 34) * .72, ty = d.y - Math.min(d.r, 34) * .72;
      c.beginPath(); c.moveTo(tx - 6, ty); c.lineTo(tx - 1, ty + 5); c.lineTo(tx + 7, ty - 5); c.stroke();
    }
    // wrong-click flashes
    for (const f of S.flashes) if (f.side === (canvas === right ? 1 : 0)) {
      c.strokeStyle = 'rgba(217,79,61,.95)'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(f.x - 12, f.y - 12); c.lineTo(f.x + 12, f.y + 12);
      c.moveTo(f.x + 12, f.y - 12); c.lineTo(f.x - 12, f.y + 12); c.stroke();
    }
    // hint pulse
    if (S.hintPulse) {
      const d = lv.diffs.find(x => x.id === S.hintPulse);
      if (d) { c.strokeStyle = 'rgba(255,120,200,.95)'; c.lineWidth = 5; c.setLineDash([10, 8]);
        c.beginPath(); c.arc(d.x, d.y, 46, 0, 7); c.stroke(); c.setLineDash([]); }
    }
    // keyboard reticle (only on its side)
    if (S.playing && S.reticle.side === (canvas === right ? 1 : 0) && S.reticle.on) {
      const { x, y } = S.reticle;
      c.strokeStyle = '#fff'; c.lineWidth = 3;
      c.beginPath(); c.arc(x, y, 20, 0, 7); c.stroke();
      c.strokeStyle = '#d94f3d';
      for (const [dx, dy] of [[0, -28], [0, 28], [-28, 0], [28, 0]]) {
        c.beginPath(); c.moveTo(x + dx * .72, y + dy * .72); c.lineTo(x + dx, y + dy); c.stroke();
      }
    }
    if (S.paused) { c.fillStyle = 'rgba(16,26,52,.72)'; c.fillRect(0, 0, 560, 420);
      c.fillStyle = '#ffd98a'; c.font = 'bold 44px Georgia, serif'; c.textAlign = 'center';
      c.fillText('Paused', 280, 216); }
  }
  updateHud();
}

function updateHud() {
  const lv = LEVELS[S.level], total = lv.diffs.length, found = S.found.size;
  $('levelPill').innerHTML = `Level <b>${S.level + 1} / ${LEVELS.length}</b>`;
  $('foundPill').innerHTML = `Found <b>${found} / ${total}</b>`;
  $('leftPill').innerHTML = `Remaining <b>${total - found}</b>`;
  const t = Math.max(0, Math.ceil(S.timeLeft));
  $('timePill').innerHTML = `Time <b>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</b>`;
  $('timePill').classList.toggle('warn', t <= 20 && S.playing);
  $('scorePill').innerHTML = `Score <b>${S.totalScore + S.score}</b>`;
  $('barFill').style.width = `${S.timeTotal ? (S.timeLeft / S.timeTotal) * 100 : 100}%`;
  $('hintBtn').textContent = `💡 Hint (${S.hints})`;
  $('hintBtn').disabled = S.hints <= 0 || !S.playing;
  $('dots').innerHTML = lv.diffs.map(d =>
    S.found.has(d.id) ? '<span>●</span>' : '<span class="off">○</span>').join('');
  document.querySelectorAll('#levels button').forEach((b, i) => {
    b.classList.toggle('cur', i === S.level);
    b.textContent = `${i + 1}${S.stars[i] ? ' ' + '★'.repeat(S.stars[i]) : ''}`;
  });
}

function startLevel(i, keepScore = true) {
  S.level = i; S.found = new Set(); S.hints = 3; S.mistakes = 0; S.combo = 0;
  S.score = 0; if (!keepScore) S.totalScore = 0;
  S.timeTotal = S.timeLeft = LEVELS[i].time;
  S.playing = true; S.paused = false; S.hintPulse = null; S.flashes = [];
  $('overlay').classList.remove('show');
  $('pauseBtn').textContent = 'Pause';
  msg(`Level ${i + 1}: ${LEVELS[i].name} — find ${LEVELS[i].diffs.length} differences!`);
  clearInterval(timer);
  timer = setInterval(tick, 250);
  draw();
}

function tick() {
  if (!S.playing || S.paused || shot) return;
  S.timeLeft -= .25;
  if (S.timeLeft <= 10.25 && S.timeLeft > 10) beep(660, .1);
  if (S.timeLeft <= 0) { S.timeLeft = 0; endLevel(false); }
  draw();
}

function endLevel(won) {
  S.playing = false; clearInterval(timer);
  const lv = LEVELS[S.level];
  if (won) {
    const timeBonus = Math.round(S.timeLeft) * 5;
    const hintBonus = S.hints * 50;
    S.score += timeBonus + hintBonus;
    const stars = S.mistakes === 0 && S.hints === 3 ? 3 : (S.mistakes <= 2 ? 2 : 1);
    S.stars[S.level] = Math.max(S.stars[S.level] ?? 0, stars);
    S.totalScore += S.score;
    const last = S.level === LEVELS.length - 1;
    fanfare();
    showCard(last ? '🏮 Both Lanterns Lit!' : '🎉 Level Complete!',
      `${lv.name} solved with ${Math.ceil(S.timeLeft)}s to spare.<br>` +
      `Differences ${S.score - timeBonus - hintBonus} · time bonus ${timeBonus} · hints kept ${hintBonus}<br>` +
      `<b>Total score: ${S.totalScore}</b>` +
      (last ? '<br>You found every lie in all six pictures. The harbour lights are honest again.' : ''),
      stars,
      last
        ? [{ label: 'Play again from Level 1', fn: () => startLevel(0, false) }]
        : [{ label: `Next: ${LEVELS[S.level + 1].name} →`, fn: () => startLevel(S.level + 1) },
           { label: 'Replay level', fn: () => { S.totalScore -= S.score; startLevel(S.level); } }]);
  } else {
    buzz();
    const leftCount = lv.diffs.length - S.found.size;
    showCard('🌫️ The Fog Rolled In',
      `Time's up on ${lv.name} — ${leftCount} difference${leftCount === 1 ? '' : 's'} still hiding.<br>` +
      `You found ${S.found.size} of ${lv.diffs.length}. The twins keep their secrets… this time.`,
      0,
      [{ label: 'Try again', fn: () => startLevel(S.level) },
       ...(S.level < LEVELS.length - 1 ? [{ label: 'Skip to next level →', fn: () => startLevel(S.level + 1) }] : [])]);
  }
  draw();
}

function showCard(title, html, stars, buttons) {
  $('card').innerHTML = `<h2>${title}</h2>` +
    (stars ? `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>` : '') +
    `<p>${html}</p><div class="row"></div>`;
  const row = $('card').querySelector('.row');
  for (const b of buttons) {
    const btn = document.createElement('button');
    btn.textContent = b.label; btn.onclick = b.fn; row.append(btn);
  }
  $('overlay').classList.add('show');
}

function guess(x, y, side) {
  if (!S.playing || S.paused) return;
  const lv = LEVELS[S.level];
  let best = null, bestDist = 1e9;
  for (const d of lv.diffs) {
    if (S.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    S.found.add(best.id);
    const now = performance.now();
    S.combo = now - S.lastFindAt < 8000 ? S.combo + 1 : 0;
    S.lastFindAt = now;
    const pts = 100 + S.combo * 25;
    S.score += pts;
    if (S.hintPulse === best.id) S.hintPulse = null;
    chime();
    const remain = lv.diffs.length - S.found.size;
    msg(`✓ ${best.label} (+${pts}${S.combo ? `, combo ×${S.combo + 1}` : ''}) — ${remain} remaining`);
    draw();
    if (remain === 0) setTimeout(() => endLevel(true), 450);
  } else {
    S.mistakes++; S.combo = 0; S.timeLeft = Math.max(0, S.timeLeft - 5);
    S.flashes.push({ x, y, side });
    buzz();
    msg('✗ Nothing different there — 5 seconds lost!');
    draw();
    setTimeout(() => { S.flashes = S.flashes.filter(f => f.x !== x || f.y !== y); draw(); }, 700);
    if (S.timeLeft <= 0) endLevel(false);
  }
}

function useHint() {
  if (!S.playing || S.paused || S.hints <= 0) return;
  const lv = LEVELS[S.level];
  const rest = lv.diffs.filter(d => !S.found.has(d.id));
  if (!rest.length) return;
  S.hints--;
  S.hintPulse = rest[Math.floor(Math.random() * rest.length)].id;
  beep(1174, .16);
  msg('💡 The pink ring marks one hiding place…');
  draw();
  setTimeout(() => { S.hintPulse = null; draw(); }, 2600);
}

for (const [canvas, side] of [[left, 0], [right, 1]]) {
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    guess((e.clientX - r.left) * 560 / r.width, (e.clientY - r.top) * 420 / r.height, side);
  });
}
$('hintBtn').onclick = useHint;
$('restartBtn').onclick = () => startLevel(S.level);
$('pauseBtn').onclick = () => {
  if (!S.playing) return;
  S.paused = !S.paused;
  $('pauseBtn').textContent = S.paused ? 'Resume' : 'Pause';
  draw();
};
$('soundBtn').onclick = () => { S.sound = !S.sound; $('soundBtn').textContent = `Sound: ${S.sound ? 'on' : 'off'}`; };
LEVELS.forEach((lv, i) => {
  const b = document.createElement('button');
  b.className = 'ghost'; b.title = lv.name;
  b.onclick = () => startLevel(i);
  $('levels').append(b);
});

addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') return useHint();
  if (k === 'p') return $('pauseBtn').click();
  if (k === 'r') return startLevel(S.level);
  const step = e.shiftKey ? 6 : 18;
  const moves = { arrowleft: [-step, 0], arrowright: [step, 0], arrowup: [0, -step], arrowdown: [0, step] };
  if (moves[k]) {
    e.preventDefault();
    S.reticle.on = true;
    S.reticle.x = Math.min(556, Math.max(4, S.reticle.x + moves[k][0]));
    S.reticle.y = Math.min(416, Math.max(4, S.reticle.y + moves[k][1]));
    draw();
  } else if (k === 'tab') {
    e.preventDefault(); S.reticle.on = true; S.reticle.side = 1 - S.reticle.side; draw();
  } else if ((k === 'enter' || k === ' ') && S.reticle.on) {
    e.preventDefault(); guess(S.reticle.x, S.reticle.y, S.reticle.side);
  }
});

// ---- boot, including deterministic screenshot poses ----
if (shot === 'menu') {
  startLevel(0); S.playing = false;
  showCard('🏮 The Twin Lanterns',
    'Six picture-book scenes, each with a twin that lies.<br>' +
    'Find every difference before the fog (the timer) rolls in.<br>' +
    'Hints are precious, wrong clicks cost 5 seconds,<br>and fast finds build a combo bonus.',
    0, [{ label: 'Start Level 1: Lantern Harbour', fn: () => startLevel(0) }]);
  S.found = new Set(['stripe', 'sail']); S.timeLeft = 94; S.score = 225; draw();
} else if (shot === 'bakery') {
  startLevel(1); S.playing = false;
  S.found = new Set(['awning', 'cake', 'loaf']); S.timeLeft = 71; S.score = 350;
  msg('✓ the cake turned purple (+125, combo ×2) — 6 remaining');
  draw();
} else if (shot === 'market') {
  startLevel(5); S.playing = false;
  S.found = new Set(['lantern', 'lollipop', 'balloon']); S.timeLeft = 58; S.score = 375;
  msg('✓ a red balloon floated in (+125, combo ×2) — 7 remaining');
  draw();
} else if (shot === 'win') {
  startLevel(2); S.playing = false;
  S.found = new Set(LEVELS[2].diffs.map(d => d.id));
  S.timeLeft = 43; S.score = 800; S.totalScore = 2150; S.stars = { 0: 3, 1: 2, 2: 3 };
  showCard('🎉 Level Complete!',
    'Marigold Garden solved with 43s to spare.<br>Differences 800 · time bonus 215 · hints kept 150<br><b>Total score: 3315</b>',
    3, [{ label: 'Next: Moonvale Station →', fn: () => startLevel(3) },
        { label: 'Replay level', fn: () => startLevel(2) }]);
  draw();
} else {
  startLevel(0);
  if (shot === 'play') {
    S.playing = false;
    S.found = new Set(['stripe', 'sail', 'fish']);
    S.timeLeft = 88; S.score = 350;
    msg('✓ the fisherman caught one! (+125, combo ×2) — 5 remaining');
    draw();
  }
}
