const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const cuts = JSON.parse(fs.readFileSync('export/Story_8_Remake/cuts.json', 'utf8'));
const origVideo = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795874271587_723ae927.mp4';
const cutDir = path.resolve('export/Story_8_Remake/cut_frames');
if (!fs.existsSync(cutDir)) fs.mkdirSync(cutDir, { recursive: true });

// Form scene segments [start, end]
const totalDuration = 622.6;
const sceneRanges = [];
let prev = 0;
for (let i = 0; i < cuts.length; i++) {
  const c = cuts[i];
  sceneRanges.push({ start: prev, end: c });
  prev = c;
}
sceneRanges.push({ start: prev, end: totalDuration });

console.log(`Total scene segments: ${sceneRanges.length}`);

sceneRanges.forEach((s, idx) => {
  const mid = (s.start + s.end) / 2;
  const out = path.join(cutDir, `scene_${idx < 10 ? '0' + idx : idx}_mid_${mid.toFixed(1)}s.jpg`);
  execSync(`ffmpeg -y -ss ${mid} -i "${origVideo}" -vframes 1 "${out}" 2>nul`);
  s.id = idx;
  s.mid = mid;
  s.frame = out;
});

fs.writeFileSync('export/Story_8_Remake/scenes_breakdown.json', JSON.stringify(sceneRanges, null, 2));
console.log('Saved scenes_breakdown.json with frames.');
