const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Use ffmpeg select='gt(scene,0.2)' to detect scene cut timestamps
const video = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830798069_5a2d4bc9.mp4';

try {
  const result = execSync(`ffmpeg -i "${video}" -filter_complex "select='gt(scene,0.2)',metadata=print:file=temp_inspect/scene_cuts.txt" -f null -`, { stdio: 'pipe' });
} catch(e) {
  // ffmpeg outputs to stderr usually
}

const txtPath = path.join(__dirname, '../temp_inspect/scene_cuts.txt');
if (fs.existsSync(txtPath)) {
  const content = fs.readFileSync(txtPath, 'utf8');
  const pts = [];
  content.split('\n').forEach(line => {
    if (line.includes('pts_time:')) {
      const match = line.match(/pts_time:([0-9.]+)/);
      if (match) pts.push(parseFloat(match[1]));
    }
  });
  console.log('Scene cuts detected at:', pts);
} else {
  console.log('scene_cuts.txt not generated');
}
