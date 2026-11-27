const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', CHROME_PATH);

// Clean up any old temporary files
const TEMP_VIDEO = path.join(__dirname, 'temp_video.mp4');
const FINAL_VIDEO = path.join(__dirname, 'remake_animation.mp4');
const AUDIO_PATH = path.join(__dirname, 'audio.mp3');

if (fs.existsSync(TEMP_VIDEO)) {
  try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
}

// 1. Static file HTTP server
const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg'
};

const httpServer = http.createServer((req, res) => {
  const safeUrl = req.url.split('?')[0];
  const filePath = path.join(__dirname, safeUrl === '/' ? 'render.html' : safeUrl);
  const ext = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
    } else {
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(data);
    }
  });
});

httpServer.listen(3000, () => {
  console.log('HTTP Server listening on port 3000');
});

// 2. WebSocket Server with ACK
const wss = new WebSocket.Server({ port: 3333 });
console.log('WebSocket Server listening on port 3333');

let browserProc = null;
let frameCount = 0;
const TOTAL_FRAMES = 2748;
const startTime = Date.now();

// 3. Spawn FFmpeg for pipe encoding
console.log('Spawning FFmpeg encoder process...');
const ffmpeg = spawn('ffmpeg', [
  '-f', 'image2pipe',
  '-vcodec', 'mjpeg',
  '-framerate', '30',
  '-i', '-',
  '-c:v', 'libx264',
  '-pix_fmt', 'yuv420p',
  '-preset', 'fast',
  '-crf', '18',
  TEMP_VIDEO,
  '-y'
]);

wss.on('connection', (ws) => {
  console.log('Browser connected to WebSocket! Starting frame streaming...');

  ws.on('message', (data) => {
    const str = data.toString();
    if (str === 'DONE' || frameCount >= TOTAL_FRAMES) {
      console.log('\nAll frames received! Finishing FFmpeg stdin...');
      try { ffmpeg.stdin.end(); } catch (e) {}
      return;
    }

    frameCount++;
    if (frameCount % 100 === 0 || frameCount === TOTAL_FRAMES) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (frameCount / elapsed).toFixed(1);
      const pct = ((frameCount / TOTAL_FRAMES) * 100).toFixed(1);
      process.stdout.write(`\r[${pct}%] Rendered ${frameCount}/${TOTAL_FRAMES} frames | ${elapsed}s | ${fps} fps`);
    }

    // Write binary frame to FFmpeg stdin and send ACK on flush
    ffmpeg.stdin.write(data, () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send('K');
      }
    });

    if (frameCount >= TOTAL_FRAMES) {
      console.log('\nReached TOTAL_FRAMES. Closing FFmpeg stdin...');
      setTimeout(() => {
        try { ffmpeg.stdin.end(); } catch (e) {}
      }, 500);
    }
  });
});

ffmpeg.on('close', (code) => {
  console.log(`\nFFmpeg video encoding finished with exit code ${code}`);

  // Now merge with original audio
  console.log('Merging original audio track with clean video...');
  const mergeProc = spawn('ffmpeg', [
    '-i', TEMP_VIDEO,
    '-i', AUDIO_PATH,
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    FINAL_VIDEO,
    '-y'
  ]);

  mergeProc.on('close', (mergeCode) => {
    console.log(`Final video created with exit code ${mergeCode}!`);
    if (fs.existsSync(FINAL_VIDEO)) {
      const stats = fs.statSync(FINAL_VIDEO);
      console.log(`\n========================================`);
      console.log(`SUCCESS! Clean video rendered successfully!`);
      console.log(`File: ${FINAL_VIDEO}`);
      console.log(`Size: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
      console.log(`========================================\n`);
    }

    // Clean up
    if (fs.existsSync(TEMP_VIDEO)) {
      try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
    }

    if (browserProc) browserProc.kill();
    httpServer.close();
    wss.close();
    process.exit(0);
  });
});

// 4. Launch headless browser
setTimeout(() => {
  console.log('Launching headless browser...');
  const userDataDir = path.join(__dirname, '.chrome_profile');
  browserProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=${userDataDir}`,
    '--window-size=720,1280',
    'http://localhost:3000/render.html'
  ]);

  browserProc.on('error', (err) => {
    console.error('Failed to start browser:', err);
  });
}, 800);
