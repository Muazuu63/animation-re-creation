const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css'
};

const HTTP_PORT = 3016;
const DEBUG_PORT = 9228;

const server = http.createServer((req, res) => {
  const safeUrl = req.url.split('?')[0];
  const filePath = path.join(__dirname, safeUrl === '/' ? 'preview.html' : safeUrl);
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

server.listen(HTTP_PORT, async () => {
  console.log(`Preview server started on ${HTTP_PORT}`);

  const userDir = path.join(__dirname, '.chrome_profile_preview2');
  const browserProc = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=${userDir}`,
    '--window-size=720,1280',
    `http://127.0.0.1:${HTTP_PORT}/preview.html`
  ]);

  let tabs = null;
  for (let retry = 0; retry < 15; retry++) {
    await new Promise(r => setTimeout(r, 600));
    try {
      const listRes = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json`);
      tabs = await listRes.json();
      if (tabs && tabs.length > 0) break;
    } catch (e) {}
  }

  if (!tabs || tabs.length === 0) {
    console.error('Could not connect to Chrome debugging port.');
    browserProc.kill();
    server.close();
    process.exit(1);
  }

  try {
    const tab = tabs.find(t => t.url.includes('preview.html')) || tabs[0];
    const ws = new WebSocket(tab.webSocketDebuggerUrl);

    let msgId = 1;
    function sendCdp(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        const handler = (data) => {
          const res = JSON.parse(data.toString());
          if (res.id === id) {
            ws.off('message', handler);
            resolve(res.result);
          }
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await new Promise(r => ws.on('open', r));
    await sendCdp('Runtime.enable');
    await sendCdp('Page.enable');

    // Wait until window.renderReady is true
    for (let r = 0; r < 20; r++) {
      const readyRes = await sendCdp('Runtime.evaluate', {
        expression: 'Boolean(window.renderReady)',
        returnByValue: true
      });
      if (readyRes && readyRes.result && readyRes.result.value) break;
      await new Promise(res => setTimeout(res, 200));
    }

    const previewTimes = [
      { t: 1.5, name: 'preview_00_childhood_khatam.jpg' },
      { t: 5.5, name: 'preview_01_hospital_38years.jpg' },
      { t: 15.0, name: 'preview_02_engineer_code.jpg' },
      { t: 30.0, name: 'preview_03_madrasa_huzoor.jpg' },
      { t: 52.0, name: 'preview_04_father_advice.jpg' },
      { t: 59.0, name: 'preview_05_academic_rush.jpg' },
      { t: 66.0, name: 'preview_06_dusty_quran.jpg' },
      { t: 73.0, name: 'preview_07_swimming.jpg' },
      { t: 78.0, name: 'preview_08_stroke.jpg' },
      { t: 95.0, name: 'preview_09_paralysis.jpg' },
      { t: 118.0, name: 'preview_10_fading_verses.jpg' },
      { t: 140.0, name: 'preview_11_ward_boy.jpg' },
      { t: 165.0, name: 'preview_12_midnight_yasin.jpg' },
      { t: 190.0, name: 'preview_13_guilt.jpg' },
      { t: 240.0, name: 'preview_14_furqan_verse.jpg' },
      { t: 288.0, name: 'preview_15_wooden_box.jpg' },
      { t: 305.0, name: 'preview_16_father_diary.jpg' },
      { t: 340.0, name: 'preview_17_return_madrasa.jpg' },
      { t: 370.0, name: 'preview_18_qaida_pointer.jpg' },
      { t: 390.0, name: 'preview_19_first_month.jpg' },
      { t: 410.0, name: 'preview_20_hesitation.jpg' },
      { t: 423.0, name: 'preview_21_hadith_double_reward.jpg' },
      { t: 432.0, name: 'preview_22_stumbling_worship.jpg' },
      { t: 450.0, name: 'preview_23_night_practice.jpg' },
      { t: 472.0, name: 'preview_24_bedside_recital.jpg' },
      { t: 490.0, name: 'preview_25_surah_yasin_card.jpg' },
      { t: 520.0, name: 'preview_26_father_hand_blessing.jpg' },
      { t: 540.0, name: 'preview_27_smiling_madrasa.jpg' },
      { t: 552.0, name: 'preview_28_never_out_of_reach.jpg' },
      { t: 575.0, name: 'preview_29_glowing_noor.jpg' },
      { t: 597.0, name: 'preview_30_someone_elses_son.jpg' },
      { t: 604.0, name: 'preview_31_glowing_alif.jpg' },
      { t: 616.0, name: 'preview_32_closing_prayer.jpg' }
    ];

    console.log(`Capturing ${previewTimes.length} snapshots...`);

    for (const pt of previewTimes) {
      const evalRes = await sendCdp('Runtime.evaluate', {
        expression: `window.drawTime(${pt.t})`,
        returnByValue: true
      });

      if (evalRes && evalRes.result && evalRes.result.value) {
        const base64Data = evalRes.result.value.replace(/^data:image\/jpeg;base64,/, '');
        const outPath = path.join(__dirname, pt.name);
        fs.writeFileSync(outPath, Buffer.from(base64Data, 'base64'));
        console.log(`[OK] Saved: ${pt.name} (${pt.t}s)`);
      } else {
        console.error(`[FAIL] Error at ${pt.t}s:`, evalRes);
      }
    }

    console.log('All snapshots captured successfully!');
    ws.close();
  } catch (err) {
    console.error('Preview error:', err);
  } finally {
    try { browserProc.kill(); } catch (e) {}
    server.close();
    process.exit(0);
  }
});
