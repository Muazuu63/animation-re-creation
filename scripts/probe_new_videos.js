const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const dir = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded';
const files = [
  'media_1795830749486_f78696fd.mp4',
  'media_1795830798069_5a2d4bc9.mp4',
  'media_1795830815143_d550292f.mp4',
  'media_1795830819764_225e8b11.mp4',
  'media_1795830828512_de97ad84.mp4'
];

files.forEach(f => {
  const p = path.join(dir, f);
  try {
    const dur = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${p}"`).toString().trim();
    const res = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "${p}"`).toString().trim();
    console.log(`${f} | Dur: ${dur}s | Res: ${res}`);
  } catch(e) {
    console.log(`${f} | Error: ${e.message}`);
  }
});
