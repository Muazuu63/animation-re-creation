const { spawn, execSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', CHROME_PATH);

const TEMP_VIDEO = path.join(__dirname, 'temp_video_saimon.mp4');
const FINAL_VIDEO = path.join(__dirname, 'Saimon_Quran_Story_Clean_Remake_9x16.mp4');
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

const HTTP_PORT = 3018;
const WS_PORT = 8096;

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
const TOTAL_FRAMES = 18678;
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

    // Binary frame data received
    frameCount++;
    if (frameCount % 300 === 0 || frameCount === 1) {
      const elapsed = (Date.now() - startTime) / 1000;
      const fps = (frameCount / elapsed).toFixed(1);
      const pct = ((frameCount / TOTAL_FRAMES) * 100).toFixed(1);
      const estTotal = (elapsed / frameCount) * TOTAL_FRAMES;
      const rem = Math.max(0, estTotal - elapsed).toFixed(0);
      process.stdout.write(`\rRendering: ${frameCount}/${TOTAL_FRAMES} frames (${pct}%) at ${fps} fps | ETA: ${rem}s   `);
    }

    // Write to ffmpeg stdin lockstep
    ffmpeg.stdin.write(data, (err) => {
      if (err) {
        console.error('FFmpeg stdin write error:', err);
      } else {
        // Send acknowledgement to render the next frame
        if (ws.readyState === WebSocket.OPEN) {
          ws.send('K');
        }
      }
    });
  });
});

ffmpeg.on('close', (code) => {
  console.log(`\nFFmpeg video encoding finished with exit code ${code}`);

  if (browserProc) {
    try { browserProc.kill(); } catch (e) {}
  }
  httpServer.close();
  wss.close();

  if (!fs.existsSync(TEMP_VIDEO)) {
    console.error('Temp video does not exist!');
    process.exit(1);
  }

  console.log('Muxing audio track into final high-quality video...');
  try {
    execSync(`ffmpeg -y -i "${TEMP_VIDEO}" -i "${AUDIO_PATH}" -c:v copy -c:a aac -b:a 192k "${FINAL_VIDEO}"`, { stdio: 'inherit' });
    console.log(`\n========================================`);
    console.log(`SUCCESS! Final remake video ready at:`);
    console.log(FINAL_VIDEO);
    console.log(`========================================`);
    // Remove temp file
    try { fs.unlinkSync(TEMP_VIDEO); } catch (e) {}
    process.exit(0);
  } catch (err) {
    console.error('Error during audio muxing:', err);
    process.exit(1);
  }
});

// Launch Headless Chrome
setTimeout(() => {
  console.log('Launching Headless Chrome instance...');
  const userDir = path.join(__dirname, '.chrome_profile_render');
  browserProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    `--user-data-dir=${userDir}`,
    '--window-size=720,1280',
    `http://127.0.0.1:${HTTP_PORT}/render.html`
  ]);

  browserProc.on('exit', (code) => {
    console.log('Chrome process exited with code:', code);
  });
}, 1500);
