const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const cuts = [
  0, 31, 69.5, 92.1, 109.5, 117, 142.1, 158, 163, 203, 243, 276.5, 320, 335.5, 353.15
];

const video = 'export/Classroom_Student_Animation_Remake/original_reference/original_story_6.mp4';
const outDir = 'temp_inspect/cuts_6_frames';
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (let i = 0; i < cuts.length - 1; i++) {
  const start = cuts[i];
  const end = cuts[i+1];
  const mid = ((start + end) / 2).toFixed(1);
  const outPath = path.join(outDir, `cut_${String(i).padStart(2, '0')}_t${mid}.jpg`);
  try {
    execSync(`ffmpeg -y -ss ${mid} -i "${video}" -vframes 1 -q:v 3 "${outPath}"`, { stdio: 'ignore' });
  } catch(e) {}
}
console.log('Saved cut frames for 6.mp4.');
