const fs = require('fs');
const path = require('path');

// We have 115 frames in temp_inspect/4_scenes/
// Let's list some key frames to check with read_file or inspection
const frames = [
  1, 4, 7, 10, 12, 14, 17, 20, 23, 26, 29, 31, 34, 37, 40, 43, 46, 49, 52, 55, 58, 62, 65, 68, 71, 74, 77, 80, 83, 86, 89, 92, 95, 98, 102, 106, 110, 114
];

console.log('Key frames to check:', frames.map(f => `sec_${String(f).padStart(3, '0')}.jpg`));
