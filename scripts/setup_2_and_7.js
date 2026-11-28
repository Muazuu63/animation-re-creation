const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const video2 = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830749486_f78696fd.mp4';
const video7 = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830828512_de97ad84.mp4';

const dir2 = 'export/Mirpur_Building_Story_Remake/original_reference';
const dir7 = 'export/Office_Financial_Story_Remake/original_reference';

if (!fs.existsSync(dir2)) fs.mkdirSync(dir2, { recursive: true });
if (!fs.existsSync(dir7)) fs.mkdirSync(dir7, { recursive: true });

console.log('Copying 2.mp4 and 7.mp4...');
if (!fs.existsSync(path.join(dir2, 'original_2.mp4'))) {
  fs.copyFileSync(video2, path.join(dir2, 'original_2.mp4'));
}
if (!fs.existsSync(path.join(dir7, 'original_7.mp4'))) {
  fs.copyFileSync(video7, path.join(dir7, 'original_7.mp4'));
}
console.log('Done copying reference videos.');
