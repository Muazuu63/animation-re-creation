const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const video4 = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830798069_5a2d4bc9.mp4';
const outDir = path.join(__dirname, '../temp_inspect/4_details');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Extract audio
const audioPath = path.join(outDir, 'audio.wav');
if (!fs.existsSync(audioPath)) {
  execSync(`ffmpeg -y -i "${video4}" -vn -ar 16000 -ac 1 "${audioPath}"`);
}

// Extract frames every 5s up to 115s
for (let t = 0; t <= 114; t += 5) {
  const framePath = path.join(outDir, `f_${String(t).padStart(3, '0')}s.jpg`);
  try {
    execSync(`ffmpeg -y -ss ${t} -i "${video4}" -vframes 1 -q:v 3 "${framePath}"`, { stdio: 'ignore' });
  } catch(e) {}
}

console.log('Audio and frames extracted for 4.mp4');
