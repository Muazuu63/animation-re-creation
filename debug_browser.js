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
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
      ws.send(JSON.stringify({ id: 2, method: 'Console.enable' }));
      ws.send(JSON.stringify({
        id: 3,
        method: 'Runtime.evaluate',
        params: { expression: 'renderFrame(ctx, 1.0); canvas.toDataURL("image/jpeg", 0.9);' }
      }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === 'Runtime.exceptionThrown') {
        console.error('Browser Exception:', JSON.stringify(msg.params.exceptionDetails));
      }
      if (msg.method === 'Console.messageAdded') {
        console.log('Browser Console:', msg.params.message.text);
      }
      if (msg.id === 3) {
        if (msg.result.exceptionDetails) {
          console.error('Eval error:', msg.result.exceptionDetails);
        } else {
          console.log('Eval success! DataURL length:', msg.result.result.value.length);
          const base64 = msg.result.result.value.split(',')[1];
          fs.writeFileSync('canvas_frame_1.jpg', Buffer.from(base64, 'base64'));
          console.log('Saved canvas_frame_1.jpg');
        }
        browserProc.kill();
        server.close();
        process.exit(0);
      }
    };
  } catch (err) {
    console.error('Test error:', err);
    browserProc.kill();
    server.close();
    process.exit(1);
  }
}, 500);
