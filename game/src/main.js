// The Twin Lanterns — game logic: render both twins, judge clicks on either
// panel, run the lantern-clock, hints, combo scoring and scene flow.
'use strict';

const $ = id => document.getElementById(id);
const leftCtx = $('left').getContext('2d');
const rightCtx = $('right').getContext('2d');

let sceneIdx = 0, found = new Set(), score = 0, combo = 1, mistakes = 0;
let timeLeft = 0, timer = null, hintAt = null, playing = false, totalScore = 0;
let hintsUsed = 0;

// --- tiny WebAudio synth: no audio files needed ---
let audio = null;
function tone(freq, dur, type, gain, when) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + (when || 0);
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
  } catch (e) { /* sound is optional */ }
}
const sfx = {
  find: c => { tone(660 + c * 60, .18, 'sine', .14); tone(990 + c * 60, .26, 'sine', .1, .07); },
  miss: () => tone(150, .22, 'triangle', .12),
  hint: () => { tone(880, .15, 'sine', .08); tone(1174, .2, 'sine', .08, .1); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .34, 'sine', .12, i * .13)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, .36, 'triangle', .11, i * .17)),
};

function drawScene() {
  const scene = SCENES[sceneIdx];
  for (const [ctx, side] of [[leftCtx, 'a'], [rightCtx, 'b']]) {
    scene.base(ctx);
    for (const d of scene.diffs) d[side](ctx);
    // found markers: gold ring + tick, mirrored on both twins
    for (const i of found) {
      const d = scene.diffs[i];
      ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 4;
      ctx.shadowColor = 'rgba(255,210,62,.9)'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(d.x - 9, d.y + 1); ctx.lineTo(d.x - 2, d.y + 9); ctx.lineTo(d.x + 11, d.y - 9);
      ctx.stroke();
    }
    if (hintAt !== null && !found.has(hintAt)) {
      const d = scene.diffs[hintAt];
      ctx.strokeStyle = 'rgba(78,205,196,.95)'; ctx.lineWidth = 3;
      ctx.setLineDash([8, 7]);
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 14, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
}
function hud() {
  const scene = SCENES[sceneIdx];
  $('sceneName').textContent = scene.name;
  $('found').textContent = found.size;
  $('total').textContent = scene.diffs.length;
  $('remain').textContent = scene.diffs.length - found.size;
  $('score').textContent = totalScore + score;
  $('combo').textContent = '×' + combo;
  const m = Math.floor(timeLeft / 60), s = timeLeft % 60;
  $('time').textContent = m + ':' + String(s).padStart(2, '0');
  $('time').style.color = timeLeft <= 30 ? '#ff8c8c' : '';
  $('barFill').style.width = Math.max(0, timeLeft / scene.seconds * 100) + '%';
  // lantern HUD: one miniature lantern lights per difference found
  const row = $('lanterns');
  if (row.children.length !== scene.diffs.length) {
    row.innerHTML = scene.diffs.map(() => '<span></span>').join('');
  }
  [...row.children].forEach((el, i) => el.classList.toggle('lit', i < found.size));
}
function say(text) { $('msg').textContent = text; }

function startScene(idx) {
  sceneIdx = idx; found = new Set(); score = 0; combo = 1; mistakes = 0;
  hintAt = null; playing = true; hintsUsed = 0;
  timeLeft = SCENES[idx].seconds;
  $('nextBtn').disabled = true;
  $('overlay').style.display = 'none';
  say('Seven things changed between the twins. Click either picture.');
  drawScene(); hud();
  clearInterval(timer);
  timer = setInterval(() => {
    if (!playing) return;
    timeLeft--; hud();
    if (timeLeft <= 0) endScene(false);
  }, 1000);
}
function endScene(won) {
  playing = false; clearInterval(timer);
  const scene = SCENES[sceneIdx];
  if (won) {
    const bonus = timeLeft * 5;
    const flawless = mistakes === 0 && hintsUsed === 0 ? 250 : 0;
    score += bonus + flawless; sfx.win();
    $('ovTitle').textContent = sceneIdx === SCENES.length - 1 ? 'Both lanterns lit ✦' : 'Scene complete ✦';
    $('ovText').innerHTML =
      `All ${scene.diffs.length} differences found with ${timeLeft}s to spare (+${bonus} time bonus` +
      (flawless ? `, +${flawless} flawless bonus` : '') + `).<br>` +
      `Scene score <b>${score}</b> · mistakes ${mistakes}`;
    $('ovBtn').textContent = sceneIdx === SCENES.length - 1 ? 'Play again' : 'Next scene →';
  } else {
    sfx.lose();
    $('ovTitle').textContent = 'The lanterns dimmed…';
    $('ovText').innerHTML =
      `Time ran out with ${scene.diffs.length - found.size} differences still hiding:<br>` +
      scene.diffs.filter((d, i) => !found.has(i)).map(d => '· ' + d.label).join('<br>');
    $('ovBtn').textContent = 'Try this scene again';
  }
  totalScore += won ? score : 0;
  if (won) score = 0;
  $('overlay').style.display = 'flex';
  hud();
}
function clickPanel(ev) {
  if (!playing) return;
  const rect = ev.currentTarget.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * 560 / rect.width;
  const y = (ev.clientY - rect.top) * 420 / rect.height;
  const scene = SCENES[sceneIdx];
  let best = -1, bestDist = 1e9;
  scene.diffs.forEach((d, i) => {
    if (found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r + 12 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    found.add(best);
    if (hintAt === best) hintAt = null;
    const pts = 100 * combo;
    score += pts; sfx.find(combo);
    combo = Math.min(5, combo + 1);
    say(`Found: ${scene.diffs[best].label} (+${pts}) — ${scene.diffs.length - found.size} to go.`);
    drawScene(); hud();
    if (found.size === scene.diffs.length) endScene(true);
  } else {
    mistakes++; combo = 1; timeLeft = Math.max(0, timeLeft - 3);
    sfx.miss(); say('Not there — the lantern clock loses 3 seconds.');
    hud();
    if (timeLeft <= 0) endScene(false);
  }
}
function useHint() {
  if (!playing) return;
  const scene = SCENES[sceneIdx];
  const left = scene.diffs.map((d, i) => i).filter(i => !found.has(i));
  if (!left.length) return;
  hintAt = left[Math.floor(Math.random() * left.length)];
  const cost = 40 + hintsUsed * 20; hintsUsed++;
  score = Math.max(0, score - cost); sfx.hint();
  say(`A teal ring circles one hiding place (−${cost}).`);
  drawScene(); hud();
  setTimeout(() => { hintAt = null; drawScene(); }, 2600);
}

$('left').addEventListener('click', clickPanel);
$('right').addEventListener('click', clickPanel);
$('hintBtn').addEventListener('click', useHint);
$('nextBtn').addEventListener('click', () => startScene(Math.min(sceneIdx + 1, SCENES.length - 1)));
$('ovBtn').addEventListener('click', () => {
  if (found.size === SCENES[sceneIdx].diffs.length) {
    if (sceneIdx === SCENES.length - 1) { totalScore = 0; startScene(0); }
    else startScene(sceneIdx + 1);
  } else startScene(sceneIdx);
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'h' || ev.key === 'H') useHint();
  if (ev.key >= '1' && ev.key <= '4') startScene(Number(ev.key) - 1);
});

// Demo state for screenshots: ?demo=1 shows scene 1 mid-game, 3 found, 4 to go.
const params = new URLSearchParams(location.search);
startScene(Math.min(3, Math.max(0, Number(params.get('scene') || 0))));
if (params.get('demo')) {
  found = new Set([0, 1, 2]); score = 600; combo = 3; timeLeft = 118;
  say('Found: the boat sail changed colour (+300)');
  drawScene(); hud();
}
