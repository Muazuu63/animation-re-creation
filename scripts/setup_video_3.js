const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const origPath = path.resolve('C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795865637464_02b5e713.mp4');

const probe = execSync(`ffprobe -v error -show_entries format=duration -show_streams -of json "${origPath}"`).toString();
const info = JSON.parse(probe);
console.log('Duration:', info.format.duration);
info.streams.forEach(s => console.log('Stream:', s.codec_type, s.codec_name, s.width, s.height));

// Create project folder
const projectDir = path.resolve('export/Marriage_Proposal_Story_Remake');
if (!fs.existsSync(projectDir)) fs.mkdirSync(projectDir, { recursive: true });
const origRefDir = path.join(projectDir, 'original_reference');
if (!fs.existsSync(origRefDir)) fs.mkdirSync(origRefDir, { recursive: true });

// Copy original video for reference
const copiedOrig = path.join(origRefDir, 'original_3.mp4');
if (!fs.existsSync(copiedOrig)) {
  fs.copyFileSync(origPath, copiedOrig);
  console.log('Copied original video to:', copiedOrig);
}

// Extract audio
const audioPath = path.join(projectDir, 'audio.aac');
if (!fs.existsSync(audioPath)) {
  console.log('Extracting audio to audio.aac...');
  execSync(`ffmpeg -y -i "${origPath}" -vn -c:a aac -b:a 192k "${audioPath}"`);
  console.log('Audio extracted.');
}

// Extract sample frames across the video to understand the plot
const sampleDir = path.join(projectDir, 'story_frames');
if (!fs.existsSync(sampleDir)) fs.mkdirSync(sampleDir, { recursive: true });

console.log('Extracting sample frames...');
execSync(`ffmpeg -y -i "${origPath}" -vf "fps=1/10,scale=360:-1" "${sampleDir}/frame_%03d.jpg"`);
console.log('Sample frames extracted.');
