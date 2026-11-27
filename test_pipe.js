const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

console.log('Testing ffmpeg pipe with canvas_frame_1.jpg...');

const sampleJpg = fs.readFileSync('c:/Users/makhl/OneDrive/Documents/animation re-creation/canvas_frame_1.jpg');

const ffmpeg = spawn('ffmpeg', [
  '-f', 'image2pipe',
  '-vcodec', 'mjpeg',
  '-framerate', '30',
  '-i', '-',
  '-c:v', 'libx264',
  '-pix_fmt', 'yuv420p',
  '-t', '2',
  'test_pipe_out.mp4',
  '-y'
]);

let frames = 60;
function writeFrames() {
  while (frames > 0) {
    frames--;
    const canWrite = ffmpeg.stdin.write(sampleJpg);
    if (!canWrite) {
      ffmpeg.stdin.once('drain', writeFrames);
      return;
    }
  }
  ffmpeg.stdin.end();
}

writeFrames();

ffmpeg.on('close', (code) => {
  console.log('FFmpeg exited with code:', code);
  if (fs.existsSync('test_pipe_out.mp4')) {
    console.log('test_pipe_out.mp4 size:', fs.statSync('test_pipe_out.mp4').size);
  }
  process.exit(0);
});
