const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const orig = path.resolve('export/Office_Financial_Story_Remake/original_reference/original_7.mp4');
console.log('Inspecting:', orig);

const probe = execSync(`ffprobe -v error -show_entries format=duration -show_streams -of json "${orig}"`).toString();
const info = JSON.parse(probe);
console.log('Duration:', info.format.duration);
info.streams.forEach(s => console.log('Stream:', s.codec_type, s.codec_name, s.width, s.height));

// Extract audio if not exists
const audioPath = path.resolve('export/Office_Financial_Story_Remake/audio.aac');
if (!fs.existsSync(audioPath)) {
  console.log('Extracting audio to audio.aac...');
  execSync(`ffmpeg -y -i "${orig}" -vn -c:a aac -b:a 192k "${audioPath}"`);
  console.log('Audio extracted.');
}
