const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const orig = path.resolve('export/Mirpur_Building_Story_Remake/original_reference/original_2.mp4');
const outDir = path.resolve('export/Mirpur_Building_Story_Remake/story_frames_detail');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Extract key scene frames across the 701 seconds (e.g. at 5s, 15s, 30s, 60s, 90s, 120s, 150s, 180s, 210s, 240s, 270s, 300s, 350s, 400s, 450s, 500s, 550s, 600s, 650s, 690s)
const times = [
  5, 15, 30, 45, 60, 80, 100, 120, 140, 160, 180, 200, 225, 250, 275, 300, 330, 360, 390, 420, 450, 480, 510, 540, 570, 600, 630, 660, 690
];

times.forEach(t => {
  const pad = String(t).padStart(4, '0');
  const outFile = `${outDir}/sec_${pad}.jpg`;
  if (!fs.existsSync(outFile)) {
    execSync(`ffmpeg -y -ss ${t} -i "${orig}" -vframes 1 -q:v 2 "${outFile}"`);
  }
});

console.log('Sampled key timestamps.');
