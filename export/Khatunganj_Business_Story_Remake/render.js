const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', CHROME_PATH);

const TEMP_VIDEO = path.join(__dirname, 'temp_video_khatunganj.mp4');
const FINAL_VIDEO = path.join(__dirname, 'Khatunganj_Business_Story_Clean_Remake_9x16.mp4');
const AUDIO_PATH = path.join(__dirname, 'audio.aac');

if (fs.existsSync(TEMP_VIDEO)) {
  try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
}

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.aac': 'audio/aac',
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg'
};

const HTTP_PORT = 3010;
const WS_PORT = 8094;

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

httpServer.listen(HTTP_PORT, () => {
  console.log(`HTTP Server listening on port ${HTTP_PORT}`);
});

const wss = new WebSocket.Server({ port: WS_PORT });
console.log(`WebSocket Server listening on port ${WS_PORT}`);

let browserProc = null;
let frameCount = 0;
const TOTAL_FRAMES = 37717;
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
  // Silent FFmpeg logs unless critical error
  const msg = d.toString();
  if (msg.includes('Error') || msg.includes('fatal')) {
    console.error('FFmpeg error:', msg);
  }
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
    if (frameCount % 1500 === 0 || frameCount === TOTAL_FRAMES || frameCount === 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (frameCount / elapsed).toFixed(1);
      const pct = ((frameCount / TOTAL_FRAMES) * 100).toFixed(1);
      const eta = fps > 0 ? (((TOTAL_FRAMES - frameCount) / fps)).toFixed(0) : '?';
      console.log(`Progress: ${frameCount}/${TOTAL_FRAMES} frames (${pct}%) at ${fps} fps | Elapsed: ${elapsed}s | ETA: ${eta}s`);
    }

    const canAcceptMore = ffmpeg.stdin.write(data);
    if (canAcceptMore) {
      ws.send('K');
    } else {
      ffmpeg.stdin.once('drain', () => {
        ws.send('K');
      });
    }
  });

  ws.on('error', (err) => console.error('WebSocket client error:', err));
});

ffmpeg.on('close', (code) => {
  console.log(`\nFFmpeg video encoding finished with code ${code}.`);

  if (browserProc) {
    try { browserProc.kill(); } catch (e) {}
  }
  try { httpServer.close(); } catch (e) {}
  try { wss.close(); } catch (e) {}

  if (!fs.existsSync(TEMP_VIDEO)) {
    console.error('Error: temp video does not exist!');
    process.exit(1);
  }

  const tempStats = fs.statSync(TEMP_VIDEO);
  console.log(`Raw video size: ${(tempStats.size / (1024 * 1024)).toFixed(2)} MB`);

  console.log('\nMuxing video with original audio (audio.aac)...');
  const muxer = spawn('ffmpeg', [
    '-i', TEMP_VIDEO,
    '-i', AUDIO_PATH,
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    FINAL_VIDEO,
    '-y'
  ]);

  muxer.on('close', (muxCode) => {
    if (muxCode === 0 && fs.existsSync(FINAL_VIDEO)) {
      const finalStats = fs.statSync(FINAL_VIDEO);
      console.log(`\n🎉 SUCCESS! Final video rendered successfully!`);
      console.log(`Path: ${FINAL_VIDEO}`);
      console.log(`Size: ${(finalStats.size / (1024 * 1024)).toFixed(2)} MB`);

      // Cleanup temp raw video & chrome temp profile
      try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
      const profileDir = path.join(__dirname, '.chrome_profile_khatunganj');
      if (fs.existsSync(profileDir)) {
        try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch (e) {}
      }

      process.exit(0);
    } else {
      console.error(`Muxing failed with code ${muxCode}`);
      process.exit(1);
    }
  });
});

// Launch Headless Chrome
setTimeout(() => {
  const profileDir = path.join(__dirname, '.chrome_profile_khatunganj');
  console.log(`Launching Headless Chrome on http://127.0.0.1:${HTTP_PORT}/render.html ...`);

  browserProc = spawn(CHROME_PATH, [
    `--user-data-dir=${profileDir}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-background-networking',
    '--disable-default-apps',
    '--disable-extensions',
    '--disable-sync',
    '--disable-translate',
    '--window-size=720,1280',
    `http://127.0.0.1:${HTTP_PORT}/render.html`
  ]);

  browserProc.on('error', (err) => {
    console.error('Failed to spawn Chrome:', err);
  });
}, 800);
