const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', CHROME_PATH);

const TEMP_VIDEO = path.join(__dirname, 'temp_video_mirpur.mp4');
const FINAL_VIDEO = path.join(__dirname, 'Mirpur_Building_Clean_Remake_9x16.mp4');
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

const HTTP_PORT = 3008;
const WS_PORT = 8092;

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
const TOTAL_FRAMES = 21044;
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
    if (frameCount % 1000 === 0 || frameCount === TOTAL_FRAMES || frameCount === 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (frameCount / elapsed).toFixed(1);
      const pct = ((frameCount / TOTAL_FRAMES) * 100).toFixed(1);
      console.log(`[${pct}%] Rendered ${frameCount}/${TOTAL_FRAMES} frames | ${elapsed}s | ${fps} fps`);
    }

    // Write JPEG buffer to ffmpeg stdin
    ffmpeg.stdin.write(data, () => {
      // Send lockstep ACK back to browser
      if (ws.readyState === WebSocket.OPEN) {
        ws.send('K');
      }
    });
  });
});

ffmpeg.stderr.on('data', (d) => {
  const line = d.toString();
  if (line.includes('Error') || line.includes('error')) {
    console.error('FFmpeg stderr:', line);
  }
});

ffmpeg.on('close', (code) => {
  console.log(`FFmpeg encoding closed with code ${code}.`);

  // Kill headless browser
  if (browserProc) {
    try { browserProc.kill(); } catch (e) {}
  }
  try { httpServer.close(); } catch (e) {}
  try { wss.close(); } catch (e) {}

  // Merge audio with video
  console.log('Merging synchronized audio with clean video...');
  const muxProc = spawn('ffmpeg', [
    '-i', TEMP_VIDEO,
    '-i', AUDIO_PATH,
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    FINAL_VIDEO,
    '-y'
  ]);

  muxProc.on('close', (muxCode) => {
    if (muxCode === 0) {
      console.log('SUCCESS! Final clean 9:16 remake video created at:');
      console.log(FINAL_VIDEO);

      // Extract verification frames
      const v1 = path.join(__dirname, 'verify_scene_hook.jpg');
      const v2 = path.join(__dirname, 'verify_scene_plot.jpg');
      const v3 = path.join(__dirname, 'verify_scene_construction.jpg');
      const v4 = path.join(__dirname, 'verify_scene_cards.jpg');
      const v5 = path.join(__dirname, 'verify_scene_midnight.jpg');
      const v6 = path.join(__dirname, 'verify_scene_janaza.jpg');
      const v7 = path.join(__dirname, 'verify_scene_balance.jpg');
      const v8 = path.join(__dirname, 'verify_scene_skyline.jpg');
      const v9 = path.join(__dirname, 'verify_scene_tahajjud.jpg');
      const v10 = path.join(__dirname, 'verify_scene_final.jpg');

      spawn('ffmpeg', ['-y', '-ss', '10', '-i', FINAL_VIDEO, '-vframes', '1', v1]);
      spawn('ffmpeg', ['-y', '-ss', '60', '-i', FINAL_VIDEO, '-vframes', '1', v2]);
      spawn('ffmpeg', ['-y', '-ss', '110', '-i', FINAL_VIDEO, '-vframes', '1', v3]);
      spawn('ffmpeg', ['-y', '-ss', '150', '-i', FINAL_VIDEO, '-vframes', '1', v4]);
      spawn('ffmpeg', ['-y', '-ss', '250', '-i', FINAL_VIDEO, '-vframes', '1', v5]);
      spawn('ffmpeg', ['-y', '-ss', '340', '-i', FINAL_VIDEO, '-vframes', '1', v6]);
      spawn('ffmpeg', ['-y', '-ss', '435', '-i', FINAL_VIDEO, '-vframes', '1', v7]);
      spawn('ffmpeg', ['-y', '-ss', '490', '-i', FINAL_VIDEO, '-vframes', '1', v8]);
      spawn('ffmpeg', ['-y', '-ss', '600', '-i', FINAL_VIDEO, '-vframes', '1', v9]);
      spawn('ffmpeg', ['-y', '-ss', '680', '-i', FINAL_VIDEO, '-vframes', '1', v10]);

      console.log('Verification screenshots extracted.');
    } else {
      console.error('Muxing audio failed with code', muxCode);
    }
    process.exit(muxCode);
  });
});

// Launch Headless Chrome
const profileDir = path.join(__dirname, '.chrome_profile_mirpur');
if (fs.existsSync(profileDir)) {
  try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch (e) {}
}

setTimeout(() => {
  console.log('Launching Headless Chrome instance...');
  browserProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-extensions',
    '--disable-dev-shm-usage',
    `--user-data-dir=${profileDir}`,
    `--window-size=720,1280`,
    `http://localhost:${HTTP_PORT}`
  ]);

  browserProc.stderr.on('data', (d) => {
    const s = d.toString();
    if (s.includes('ERROR')) console.error('Browser log:', s);
  });
}, 800);
