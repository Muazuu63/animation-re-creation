const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const orig = path.resolve('export/Mirpur_Building_Story_Remake/original_reference/original_2.mp4');
const outDir = path.resolve('export/Mirpur_Building_Story_Remake/dialogue_samples');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Sample bottom area every 5 seconds to crop the subtitles
console.log('Sampling subtitle bars...');
execSync(`ffmpeg -y -i "${orig}" -vf "fps=1/5,crop=in_w:60:0:in_h-60,scale=360:-1" "${outDir}/sub_%03d.jpg"`);
console.log('Subtitles sampled.');
