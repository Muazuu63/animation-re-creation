const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const orig = path.resolve('export/Khatunganj_Business_Story_Remake/original_reference/original_3.mp4');
const cuts = JSON.parse(fs.readFileSync('export/Khatunganj_Business_Story_Remake/cuts.json'));
const outDir = path.resolve('export/Khatunganj_Business_Story_Remake/cut_frames');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const intervals = [0, ...cuts, 1257.233];
const scenes = [];

for (let i = 0; i < intervals.length - 1; i++) {
  const start = intervals[i];
  const end = intervals[i+1];
  const mid = (start + end) / 2;
  const pad = String(i).padStart(2, '0');
  const framePath = `${outDir}/scene_${pad}_mid_${mid.toFixed(1)}s.jpg`;
  if (!fs.existsSync(framePath)) {
    execSync(`ffmpeg -y -ss ${mid.toFixed(2)} -i "${orig}" -vframes 1 -q:v 2 "${framePath}"`);
  }
  scenes.push({ id: i, start, end, mid, frame: framePath });
}

console.log('Extracted mid frames for all scenes in 3:', scenes.length);
fs.writeFileSync('export/Khatunganj_Business_Story_Remake/scenes_breakdown.json', JSON.stringify(scenes, null, 2));
