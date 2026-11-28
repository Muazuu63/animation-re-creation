const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const targetDir = 'export/Nosto_Speaker_Animation_Remake';
const refDir = path.join(targetDir, 'original_reference');
if (!fs.existsSync(refDir)) fs.mkdirSync(refDir, { recursive: true });

const origVideo = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795830798069_5a2d4bc9.mp4';
const copiedVideo = path.join(refDir, 'original_story_4.mp4');

if (!fs.existsSync(copiedVideo)) {
  fs.copyFileSync(origVideo, copiedVideo);
  console.log('Copied original reference video.');
}

// Extract audio as aac and mp3
console.log('Extracting audio...');
execSync(`ffmpeg -y -i "${copiedVideo}" -vn -c:a aac -b:a 192k "${path.join(targetDir, 'audio.aac')}"`);
execSync(`ffmpeg -y -i "${copiedVideo}" -vn -c:a libmp3lame -q:a 2 "${path.join(targetDir, 'audio.mp3')}"`);

const dur = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${copiedVideo}"`).toString().trim();
console.log(`Audio extracted. Video duration: ${dur}s`);
