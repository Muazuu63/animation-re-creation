const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const origVideo = 'C:/Users/makhl/.gemini/antigravity/brain/42356a06-1362-4ace-90fc-6c3fdbdc7d12/.user_uploaded/media_1795874271587_723ae927.mp4';

console.log('Detecting exact scene change cuts in 8.mp4 with ffmpeg...');
const res = execSync(`ffmpeg -i "${origVideo}" -filter_complex "select='gt(scene,0.22)',metadata=print:file=-" -f null - 2>&1`).toString();

const timestamps = [];
res.split('\n').forEach(l => {
  if (l.includes('pts_time:')) {
    const m = l.match(/pts_time:([0-9.]+)/);
    if (m) {
      const t = parseFloat(m[1]);
      if (timestamps.length === 0 || t - timestamps[timestamps.length - 1] > 2.0) {
        timestamps.push(t);
      }
    }
  }
});

console.log(`Detected ${timestamps.length} major scene cuts:`);
timestamps.forEach((t, i) => {
  const m = Math.floor(t / 60);
  const s = (t % 60).toFixed(1);
  console.log(`Cut ${i + 1}: ${m}m ${s}s (${t.toFixed(2)}s)`);
});

fs.writeFileSync('export/Story_8_Remake/cuts.json', JSON.stringify(timestamps, null, 2));
