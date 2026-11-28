const fs = require('fs');
const scenes = JSON.parse(fs.readFileSync('export/Story_8_Remake/scenes_breakdown.json', 'utf8'));
scenes.forEach(s => {
  const m1 = Math.floor(s.start / 60);
  const s1 = Math.floor(s.start % 60);
  const m2 = Math.floor(s.end / 60);
  const s2 = Math.floor(s.end % 60);
  const t1 = `${m1}:${s1 < 10 ? '0' : ''}${s1}`;
  const t2 = `${m2}:${s2 < 10 ? '0' : ''}${s2}`;
  console.log(`Scene ${s.id < 10 ? '0' + s.id : s.id}: [${t1} - ${t2}] (dur: ${(s.end - s.start).toFixed(1)}s) | mid: ${s.mid.toFixed(1)}s`);
});
