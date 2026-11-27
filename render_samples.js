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

    const testTimes = [
      { t: 10.0, name: 'scene_2_tea_stall.jpg' },
      { t: 18.0, name: 'scene_3_living_room.jpg' },
      { t: 30.0, name: 'scene_4_evening_gate.jpg' },
      { t: 45.0, name: 'scene_5_conceptual.jpg' },
      { t: 60.0, name: 'scene_6_scale.jpg' },
      { t: 72.0, name: 'scene_7_quran.jpg' },
      { t: 82.0, name: 'scene_8_dream.jpg' },
      { t: 89.0, name: 'scene_9_climax.jpg' }
    ];

    let currentIdx = 0;

    function renderNext() {
      if (currentIdx >= testTimes.length) {
        console.log('All sample scene frames rendered!');
        browserProc.kill();
        server.close();
        process.exit(0);
        return;
      }

      const item = testTimes[currentIdx];
      ws.send(JSON.stringify({
        id: 100 + currentIdx,
        method: 'Runtime.evaluate',
        params: { expression: `renderFrame(ctx, ${item.t}); canvas.toDataURL("image/jpeg", 0.9);` }
      }));
    }

    ws.onopen = () => {
      renderNext();
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id >= 100) {
        const item = testTimes[currentIdx];
        const base64 = msg.result.result.value.split(',')[1];
        fs.writeFileSync(item.name, Buffer.from(base64, 'base64'));
        console.log(`Saved ${item.name}`);
        currentIdx++;
        renderNext();
      }
    };
  } catch (err) {
    console.error('Error:', err);
    browserProc.kill();
    server.close();
    process.exit(1);
  }
}, 500);
