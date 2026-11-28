const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const video = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/original_reference/original_3.mp4');
const outDir = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/detailed_frames');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Extracting 1 frame every 4 seconds from 0s to 180s...');
execSync(`ffmpeg -ss 00:00:00 -to 00:03:00 -i "${video}" -vf "fps=1/4" "${outDir}/f_%03d.jpg" -y`, { stdio: 'inherit' });

const files = fs.readdirSync(outDir);
console.log(`Extracted ${files.length} frames.`);
files.slice(0, 40).forEach(f => console.log(f));
