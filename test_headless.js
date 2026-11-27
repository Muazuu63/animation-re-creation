const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser:', chromePath);

// Start server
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

  console.log('Browser launched. Connecting to CDP...');

  // Wait 1.5s for CDP to start
  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9222/json');
    const tabs = await listRes.json();
    console.log('Open tabs:', tabs.map(t => ({ title: t.title, url: t.url, ws: t.webSocketDebuggerUrl })));

    if (tabs.length > 0 && tabs[0].webSocketDebuggerUrl) {
      const wsUrl = tabs[0].webSocketDebuggerUrl;
      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log('Connected to WebSocket CDP!');
        ws.send(JSON.stringify({
          id: 1,
          method: 'Page.captureScreenshot',
          params: { format: 'jpeg', quality: 90 }
        }));
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id === 1) {
          console.log('Screenshot received! Length:', msg.result.data.length);
          fs.writeFileSync('test_screenshot.jpg', Buffer.from(msg.result.data, 'base64'));
          console.log('Saved test_screenshot.jpg successfully!');
          browserProc.kill();
          server.close();
          process.exit(0);
        }
      };
    }
  } catch (err) {
    console.error('Error during test:', err);
    browserProc.kill();
    server.close();
    process.exit(1);
  }
}, 500);
