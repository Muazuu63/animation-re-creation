const { execSync } = require('child_process');
const path = require('path');

const dir = 'export/Nosto_Speaker_Animation_Remake';
const video = path.join(dir, 'Nosto_Speaker_Clean_Remake_9x16.mp4');

const shots = [
  { time: 2, name: 'verify_scene_shock.jpg' },
  { time: 8, name: 'verify_scene_relatives.jpg' },
  { time: 34, name: 'verify_scene_babu.jpg' },
  { time: 46, name: 'verify_scene_chacha.jpg' },
  { time: 66, name: 'verify_scene_night_call.jpg' },
  { time: 89, name: 'verify_scene_hug.jpg' },
  { time: 105, name: 'verify_scene_moral.jpg' }
];

shots.forEach(s => {
  const out = path.join(dir, s.name);
  execSync(`ffmpeg -y -ss ${s.time} -i "${video}" -vframes 1 -q:v 2 "${out}"`);
});
console.log('Screenshots extracted successfully.');
