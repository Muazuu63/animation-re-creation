const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const dir = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded';
const files = [
  { name: '2.mp4', file: 'media_1795830749486_f78696fd.mp4' },
  { name: '4.mp4', file: 'media_1795830798069_5a2d4bc9.mp4' },
  { name: '6.mp4', file: 'media_1795830815143_d550292f.mp4' },
  { name: '5.mp4', file: 'media_1795830819764_225e8b11.mp4' },
  { name: '7.mp4', file: 'media_1795830828512_de97ad84.mp4' }
];

const outDir = path.join(__dirname, '../temp_inspect');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

files.forEach(({ name, file }) => {
  const p = path.join(dir, file);
  const targetDir = path.join(outDir, name.replace('.mp4', ''));
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  
  console.log(`Extracting keyframes for ${name} (${file})...`);
  // extract a few frames at intervals: 5s, 15s, 30s, 60s, 100s
  const times = [5, 15, 30, 60, 100];
  times.forEach((t, i) => {
    try {
      execSync(`ffmpeg -y -ss ${t} -i "${p}" -vframes 1 -q:v 3 "${path.join(targetDir, `frame_${i}_${t}s.jpg`)}"`, { stdio: 'ignore' });
    } catch(e) {}
  });
});
console.log('Done extracting inspection frames.');
