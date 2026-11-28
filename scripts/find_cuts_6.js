const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const video = 'export/Classroom_Student_Animation_Remake/original_reference/original_story_6.mp4';
const txtPath = 'temp_inspect/cuts_6.txt';

try {
  execSync(`ffmpeg -i "${video}" -filter_complex "select='gt(scene,0.2)',metadata=print:file=${txtPath}" -f null -`, { stdio: 'pipe' });
} catch(e) {}

if (fs.existsSync(txtPath)) {
  const content = fs.readFileSync(txtPath, 'utf8');
  const pts = [];
  content.split('\n').forEach(line => {
    if (line.includes('pts_time:')) {
      const match = line.match(/pts_time:([0-9.]+)/);
      if (match) pts.push(parseFloat(match[1]));
    }
  });
  console.log('Scene cuts for 6.mp4:', pts);
} else {
  console.log('No cuts file generated.');
}
