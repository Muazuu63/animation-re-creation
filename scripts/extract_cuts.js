const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const cuts = [
  0, 3.6, 6, 10.2, 11.3, 12.9, 15.7, 18.7, 21.8, 24.6, 29.2,
  32, 35.7, 37.5, 41.4, 43.8, 48.5, 50, 53.7, 57.1, 64.9,
  68.4, 71, 76.4, 78.2, 80, 87, 89.9, 93.5, 103.7, 109, 114.9
];

const video = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830798069_5a2d4bc9.mp4';
const outDir = path.join(__dirname, '../temp_inspect/cuts_frames');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (let i = 0; i < cuts.length - 1; i++) {
  const start = cuts[i];
  const end = cuts[i+1];
  const mid = ((start + end) / 2).toFixed(2);
  const outPath = path.join(outDir, `scene_${String(i).padStart(2, '0')}_t${mid}.jpg`);
  try {
    execSync(`ffmpeg -y -ss ${mid} -i "${video}" -vframes 1 -q:v 3 "${outPath}"`, { stdio: 'ignore' });
  } catch(e) {}
}
console.log('Saved cut frames.');
