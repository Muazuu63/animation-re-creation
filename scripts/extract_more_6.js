const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const video6 = 'export/Classroom_Student_Animation_Remake/original_reference/original_story_6.mp4';
const outDir = 'temp_inspect/6_details';

// Extract a few frames around key points: 250s, 290s, 330s, 345s
[230, 270, 310, 335, 348].forEach(t => {
  try {
    execSync(`ffmpeg -y -ss ${t} -i "${video6}" -vframes 1 -q:v 3 "${path.join(outDir, `f_${t}s.jpg`)}"`, { stdio: 'ignore' });
  } catch(e) {}
});
console.log('Key frames extracted.');
