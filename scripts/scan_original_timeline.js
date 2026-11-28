const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const video = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/original_reference/original_3.mp4');
const outDir = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/timeline_frames');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Extracting 1 frame every 25 seconds across the 20m57s video (50 frames total)...');
execSync(`ffmpeg -i "${video}" -vf "fps=1/25" "${outDir}/t_%03d.jpg" -y`, { stdio: 'inherit' });

const files = fs.readdirSync(outDir);
console.log(`Extracted ${files.length} frames.`);
files.forEach((f, i) => {
  const sec = i * 25;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  console.log(`[${m}m ${s < 10 ? '0' : ''}${s}s] -> ${f}`);
});
