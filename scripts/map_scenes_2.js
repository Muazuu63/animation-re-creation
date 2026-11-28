const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const orig = path.resolve('export/Mirpur_Building_Story_Remake/original_reference/original_2.mp4');

console.log('Detecting scene cuts in original_2.mp4...');
// We can use ffmpeg select filter to detect scene cuts
const cuts = execSync(`ffmpeg -i "${orig}" -filter_complex "select='gt(scene,0.35)',metadata=print:file=-" -f null - 2>&1`).toString();

const lines = cuts.split('\n');
const timestamps = [];
lines.forEach(l => {
  if (l.includes('pts_time:')) {
    const m = l.match(/pts_time:([0-9.]+)/);
    if (m) timestamps.push(parseFloat(m[1]));
  }
});

console.log('Found cuts:', timestamps.length);
fs.writeFileSync('export/Mirpur_Building_Story_Remake/cuts.json', JSON.stringify(timestamps, null, 2));
