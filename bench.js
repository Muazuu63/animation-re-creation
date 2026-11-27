const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const server = require('./server');

setTimeout(async () => {
  const browserProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=720,1280',
    'http://localhost:3000/index.html'
  ]);

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9222/json');
    const tabs = await listRes.json();
    const tab = tabs.find(t => t.url.includes('index.html')) || tabs[0];
    const ws = new WebSocket(tab.webSocketDebuggerUrl);

    ws.onopen = () => {
      // Run in-browser benchmark
      const expr = `
        (async () => {
          const t0 = performance.now();
          const frames = 60;
          for (let i = 0; i < frames; i++) {
            renderFrame(ctx, i / 30);
            canvas.toDataURL('image/jpeg', 0.85);
          }
          const t1 = performance.now();
          return { frames, timeMs: t1 - t0, fps: (frames / ((t1 - t0) / 1000)) };
        })()
      `;
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { expression: expr, awaitPromise: true, returnByValue: true }
      }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === 1) {
        console.log('In-browser benchmark result:', msg.result.result.value);
        browserProc.kill();
        server.close();
        process.exit(0);
      }
    };
  } catch (err) {
    console.error('Bench error:', err);
    browserProc.kill();
    server.close();
    process.exit(1);
  }
}, 500);
