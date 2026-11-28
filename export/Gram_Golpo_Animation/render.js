const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', CHROME_PATH);

const TEMP_VIDEO = path.join(__dirname, 'temp_video_gram.mp4');
const FINAL_VIDEO = path.join(__dirname, 'Gram_Golpo_Clean_Remake_9x16.mp4');
const AUDIO_PATH = path.join(__dirname, 'audio.mp3');

if (fs.existsSync(TEMP_VIDEO)) {
  try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
}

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
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(data);
    }
  });
});

httpServer.listen(3002, () => {
  console.log('HTTP Server listening on port 3002');
});

const wss = new WebSocket.Server({ port: 3335 });
console.log('WebSocket Server listening on port 3335');

let browserProc = null;
let frameCount = 0;
const TOTAL_FRAMES = 4238;
const startTime = Date.now();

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

ffmpeg.stderr.on('data', (d) => {
  // Uncomment to debug ffmpeg if needed
});

wss.on('connection', (ws) => {
  console.log('Browser connected to WebSocket! Starting frame streaming...');

  ws.on('message', (data) => {
    const str = data.toString();
    if (str.startsWith('ERROR:')) {
      console.error('Browser reported error:', str);
      return;
    }

    if (str === 'DONE' || frameCount >= TOTAL_FRAMES) {
      console.log('\nAll frames received! Finishing FFmpeg stdin...');
      try { ffmpeg.stdin.end(); } catch (e) {}
      return;
    }

    frameCount++;
    if (frameCount % 200 === 0 || frameCount === TOTAL_FRAMES || frameCount === 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (frameCount / elapsed).toFixed(1);
      const pct = ((frameCount / TOTAL_FRAMES) * 100).toFixed(1);
      console.log(`[${pct}%] Rendered ${frameCount}/${TOTAL_FRAMES} frames | ${elapsed}s | ${fps} fps`);
    }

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
      console.log(`SUCCESS! Clean Gram Golpo Video rendered successfully!`);
      console.log(`File: ${FINAL_VIDEO}`);
      console.log(`Size: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
      console.log(`========================================\n`);
    }

    if (fs.existsSync(TEMP_VIDEO)) {
      try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
    }

    if (browserProc) browserProc.kill();
    httpServer.close();
    wss.close();
    process.exit(0);
  });
});

setTimeout(() => {
  console.log('Launching headless browser for Gram Golpo...');
  const userDataDir = path.join(__dirname, '.chrome_profile_gram');
  browserProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=${userDataDir}`,
    '--window-size=720,1280',
    'http://localhost:3002/render.html'
  ]);

  browserProc.on('error', (err) => {
    console.error('Failed to start browser:', err);
  });
}, 800);