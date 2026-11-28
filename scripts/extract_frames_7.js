const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const orig = path.resolve('export/Office_Financial_Story_Remake/original_reference/original_7.mp4');
const outDir = path.resolve('export/Office_Financial_Story_Remake/story_frames');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

console.log('Extracting story sample frames from original_7.mp4...');
execSync(`ffmpeg -y -i "${orig}" -vf "fps=1/20,scale=360:-1" "${outDir}/frame_%03d.jpg"`);
console.log('Done extracting frames from 7.');
