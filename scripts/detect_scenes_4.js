const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const video = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830798069_5a2d4bc9.mp4';
const outDir = path.join(__dirname, '../temp_inspect/4_scenes');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Extract frames at 1 frame per second
console.log('Extracting 1 fps frames...');
execSync(`ffmpeg -y -i "${video}" -vf "fps=1" -q:v 3 "${path.join(outDir, 'sec_%03d.jpg')}"`, { stdio: 'ignore' });
console.log('Extracted frames. Total:', fs.readdirSync(outDir).length);
