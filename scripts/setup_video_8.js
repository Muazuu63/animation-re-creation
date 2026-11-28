const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const origVideo = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795874271587_723ae927.mp4';
const outDir = path.resolve('export/Story_8_Remake/original_frames');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

console.log('Extracting sample frames from 8.mp4 every 10 seconds...');
execSync(`ffmpeg -y -i "${origVideo}" -vf "fps=1/10" "${outDir}/f_%03d.jpg"`, { stdio: 'inherit' });

const files = fs.readdirSync(outDir).filter(f => f.endsWith('.jpg'));
console.log(`Successfully extracted ${files.length} frames.`);

// Create timeline index
const timeline = files.map((f, i) => {
  const sec = i * 10;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return {
    frame: f,
    sec: sec,
    time: `${m}:${s < 10 ? '0' : ''}${s}`
  };
});
fs.writeFileSync(path.resolve('export/Story_8_Remake/timeline.json'), JSON.stringify(timeline, null, 2));
console.log('Timeline saved to export/Story_8_Remake/timeline.json');
