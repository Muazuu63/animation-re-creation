const fs = require('fs');
const path = require('path');

const framesDir = path.join(__dirname, '../export/Khatunganj_Business_Story_Remake/all_original_frames');
const files = fs.readdirSync(framesDir).filter(f => f.endsWith('.jpg'));

console.log(`Total original frames extracted: ${files.length}`);
console.log('Sampling frames across the 1257s timeline:');

// Print every 2nd frame (every 24s)
files.forEach((f, idx) => {
  if (idx % 2 === 0) {
    const sec = idx * 12;
    const min = Math.floor(sec / 60);
    const s = sec % 60;
    const timeStr = `${min}:${s < 10 ? '0' : ''}${s}`;
    console.log(`[${timeStr}] Frame ${idx + 1}: ${f}`);
  }
});
