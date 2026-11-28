const { execSync } = require('child_process');
const path = require('path');

const dir = 'export/Classroom_Student_Animation_Remake';
const video = path.join(dir, 'Classroom_Student_Clean_Remake_9x16.mp4');

const shots = [
  { time: 10, name: 'verify_scene_roll28.jpg' },
  { time: 50, name: 'verify_scene_dinner.jpg' },
  { time: 130, name: 'verify_scene_roll19.jpg' },
  { time: 310, name: 'verify_scene_speech.jpg' },
  { time: 345, name: 'verify_scene_moral.jpg' }
];

shots.forEach(s => {
  const out = path.join(dir, s.name);
  execSync(`ffmpeg -y -ss ${s.time} -i "${video}" -vframes 1 -q:v 2 "${out}"`);
});
console.log('Classroom screenshots extracted successfully.');
