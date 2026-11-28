const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const video6 = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830815143_d550292f.mp4';
const outDir = path.join(__dirname, '../temp_inspect/6_details');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Extract frames at 10-second intervals across the video (duration ~353s)
console.log('Extracting frames for 6.mp4...');
for (let t = 2; t < 350; t += 12) {
  const fPath = path.join(outDir, `f_${String(t).padStart(3, '0')}s.jpg`);
  try {
    execSync(`ffmpeg -y -ss ${t} -i "${video6}" -vframes 1 -q:v 3 "${fPath}"`, { stdio: 'ignore' });
  } catch(e) {}
}

console.log('Frames extracted for 6.mp4. Total:', fs.readdirSync(outDir).length);
