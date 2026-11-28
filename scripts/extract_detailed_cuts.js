const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const video = path.resolve('export/Khatunganj_Business_Story_Remake/original_reference/original_3.mp4');
console.log('Analyzing video cuts for:', video);

// Let's sample frames every 15 seconds into a folder to see all scene developments
const sampleDir = path.resolve('export/Khatunganj_Business_Story_Remake/sample_cuts');
if (!fs.existsSync(sampleDir)) {
  fs.mkdirSync(sampleDir, { recursive: true });
}

// Extract 1 frame every 12 seconds: 1257 / 12 = ~105 frames
console.log('Extracting 1 frame every 12 seconds across the 20 minutes...');
execSync(`ffmpeg -i "${video}" -vf "fps=1/12" "${sampleDir}/cut_%03d.jpg" -y`, { stdio: 'inherit' });

const files = fs.readdirSync(sampleDir).filter(f => f.endsWith('.jpg'));
console.log(`Extracted ${files.length} frames.`);

const timeline = files.map((f, i) => {
  const sec = i * 12;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return {
    frame: f,
    sec: sec,
    time: `${m}:${s < 10 ? '0' : ''}${s}`
  };
});

fs.writeFileSync(path.resolve('export/Khatunganj_Business_Story_Remake/granular_timeline.json'), JSON.stringify(timeline, null, 2));
console.log('Timeline saved to granular_timeline.json');
