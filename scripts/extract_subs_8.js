const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const origVideo = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795874271587_723ae927.mp4';
const subDir = path.resolve('export/Story_8_Remake/sub_frames');
if (!fs.existsSync(subDir)) fs.mkdirSync(subDir, { recursive: true });

console.log('Extracting frames every 4 seconds with cropped bottom text region...');
execSync(`ffmpeg -y -i "${origVideo}" -vf "fps=1/4,crop=640:70:0:290" "${subDir}/sub_%03d.jpg"`, { stdio: 'inherit' });
const files = fs.readdirSync(subDir).filter(f => f.endsWith('.jpg'));
console.log('Extracted cropped subtitle frames:', files.length);

const fullDir = path.resolve('export/Story_8_Remake/all_scene_frames');
if (!fs.existsSync(fullDir)) fs.mkdirSync(fullDir, { recursive: true });
console.log('Extracting full frames every 4 seconds...');
execSync(`ffmpeg -y -i "${origVideo}" -vf "fps=1/4" "${fullDir}/full_%03d.jpg"`, { stdio: 'inherit' });
console.log('Done!');
