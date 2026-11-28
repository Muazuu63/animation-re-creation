const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const video = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/original_reference/original_3.mp4');
const outDir = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/all_original_frames');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Extracting 1 frame every 12 seconds across the entire video (~105 frames)...');
execSync(`ffmpeg -i "${video}" -vf "fps=1/12" "${outDir}/f_%04d.jpg" -y`, { stdio: 'inherit' });

const files = fs.readdirSync(outDir);
console.log(`Extracted ${files.length} frames across the full video!`);
