// The Twin Lanterns — make.fun entry point.
// The playable game lives in game/ as static files (open game/index.html);
// this Node program prints the entry dossier summary.
const scenes = [
  { name: "Lantern Festival", seconds: 180, differences: 7 },
  { name: "The Bakery", seconds: 170, differences: 7 },
  { name: "Market Day", seconds: 160, differences: 7 },
  { name: "Harbor Dusk", seconds: 150, differences: 7 },
];

console.log("The Twin Lanterns — spot the difference");
console.log("Two twin pictures, seven changes in each. Click either panel;");
console.log("gold rings mark finds, the HUD counts what remains.");
for (const s of scenes) {
  console.log(`- ${s.name}: ${s.differences} differences, ${s.seconds}s lantern clock`);
}
console.log("Combo scoring to x5, wrong clicks burn 5s, hints cost 40 points.");
console.log("All art is procedural canvas, all sound is WebAudio synth, fully offline.");
console.log("Play: open game/index.html in a desktop browser (keys 1-4 switch scenes, H hints).");
