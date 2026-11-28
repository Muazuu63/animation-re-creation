// Scene director and rendering for Mirpur Building Story Remake (720x1280 @ 30fps)
import { drawSaymon, drawSardarChacha, drawWorker, drawWorshipperRow } from './characters.js';

export function renderScene(ctx, time, width = 720, height = 1280) {
  ctx.clearRect(0, 0, width, height);

  // Background base
  ctx.fillStyle = '#11161d';
  ctx.fillRect(0, 0, width, height);

  if (time < 33.6) {
    // 1. OPENING HOOK (0 to 33.6s): Floating documents & "৮২ কোটি ২৭ লাখ" / "২"
    renderOpeningHook(ctx, time, width, height);
  } else if (time < 42.2) {
    // 2. TIMELINE: Saymon 41 (33.6 to 42.2s)
    renderSaymonTimeline(ctx, time, width, height);
  } else if (time < 88.0) {
    // 3. MIRPUR PLOT: Deal with Sardar Chacha (42.2 to 88.0s)
    renderMirpurPlotDeal(ctx, time, width, height);
  } else if (time < 130.0) {
    // 4. CONSTRUCTION: Multi-storey building rising (88.0 to 130.0s)
    renderBuildingConstruction(ctx, time, width, height);
  } else if (time < 222.6) {
    // 5. FOUR STAGES & BENCH TALK (130.0 to 222.6s)
    renderWorkflowAndBench(ctx, time, width, height);
  } else if (time < 285.7) {
    // 6. MIDNIGHT PHONE CALL: Sardar Chacha passed away (222.6 to 285.7s)
    renderMidnightCall(ctx, time, width, height);
  } else if (time < 361.4) {
    // 7. JANAZA & CEMETERY: "এক রুম" vs "ছয় তলা" (285.7 to 361.4s)
    renderJanazaCemetery(ctx, time, width, height);
  } else if (time < 408.0) {
    // 8. 4 YEARS LATER & MOSQUE (361.4 to 408.0s)
    renderMosqueScene(ctx, time, width, height);
  } else if (time < 460.7) {
    // 9. THE FIRST ROW & BALANCE SCALE (408.0 to 460.7s)
    renderFirstRowAndBalance(ctx, time, width, height);
  } else if (time < 535.3) {
    // 10. BALCONY INTROSPECTION & NIGHT SKYLINE (460.7 to 535.3s)
    renderBalconySkyline(ctx, time, width, height);
  } else if (time < 657.7) {
    // 11. TAHAJJUD NIGHT PRAYER (535.3 to 657.7s)
    renderTahajjudPrayer(ctx, time, width, height);
  } else {
    // 12. FINAL SUNSET GRAVE REMINDER (657.7 to 701.44s)
    renderFinalGraveSunset(ctx, time, width, height);
  }
}

// ------------------- SUB-SCENE IMPLEMENTATIONS -------------------

function renderOpeningHook(ctx, time, width, height) {
  // Deep dark blue-black background with subtle ambient particles
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#0c1118');
  grad.addColorStop(1, '#151d27');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Floating paper documents
  for (let i = 0; i < 9; i++) {
    const seed = i * 47.3;
    const px = ((seed * 19) % (width - 120)) + 60;
    const py = 350 + Math.sin(time * 0.8 + seed) * 120 + ((i % 3) * 110);
    const rot = Math.sin(time * 0.5 + seed) * 0.25;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = '#f8fafc';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(-22, -30, 44, 60, 4);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Paper text lines
    ctx.fillStyle = '#cbd5e1';
    for (let l = -20; l <= 20; l += 8) {
      ctx.fillRect(-15, l, 30, 2);
    }
    ctx.restore();
  }

  if (time < 18.0) {
    // Glowing text: ৮২ কোটি ২৭ লাখ
    ctx.font = 'bold 54px Nirmala UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fdb022';
    ctx.shadowColor = 'rgba(253, 176, 34, 0.6)';
    ctx.shadowBlur = 24;
    ctx.fillText('৮২ কোটি ২৭ লাখ', width / 2, 280);
    ctx.shadowBlur = 0;
  } else {
    // Chapter marker: ২
    ctx.font = 'bold 80px Nirmala UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#a6e22e';
    ctx.shadowColor = 'rgba(166, 226, 46, 0.6)';
    ctx.shadowBlur = 20;
    ctx.fillText('২', width / 2, 450);
    ctx.shadowBlur = 0;

    ctx.strokeStyle = '#a6e22e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 60, 480);
    ctx.lineTo(width / 2 + 60, 480);
    ctx.stroke();

    // Secondary hook text
    ctx.font = 'bold 44px Nirmala UI, sans-serif';
    ctx.fillStyle = '#fdb022';
    ctx.fillText('৮২ কোটি ৪১ লাখ', width / 2, 280);
  }
}

function renderSaymonTimeline(ctx, time, width, height) {
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, width, height);

  // Timeline bar
  const tNorm = Math.min(1, (time - 33.6) / 6);
  const startX = 100;
  const endX = width - 100;
  const curX = startX + (endX - startX) * tNorm;
  const lineY = 620;

  // Background line
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(startX, lineY);
  ctx.lineTo(endX, lineY);
  ctx.stroke();

  // Progress line
  ctx.strokeStyle = '#a3e635';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(startX, lineY);
  ctx.lineTo(curX, lineY);
  ctx.stroke();

  // Point at start
  ctx.fillStyle = '#a3e635';
  ctx.beginPath();
  ctx.arc(startX, lineY, 10, 0, Math.PI * 2);
  ctx.fill();

  // Target end bar: শেষ?
  ctx.fillStyle = '#475569';
  ctx.fillRect(endX - 15, lineY - 140, 30, 280);
  ctx.font = 'bold 36px Nirmala UI, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText('শেষ?', endX, lineY - 170);

  // Badge: সাইমন • ৪১
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(140, lineY - 180, 200, 60, 10);
  ctx.fill();
  ctx.font = 'bold 30px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('সাইমন • ৪১', 240, lineY - 140);

  // Saymon standing at current progress
  drawSaymon(ctx, curX, lineY + 60, 1.4, 'idle');
}

function renderMirpurPlotDeal(ctx, time, width, height) {
  // Sky
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#785b46');
  grad.addColorStop(0.55, '#c49a75');
  grad.addColorStop(0.56, '#557245');
  grad.addColorStop(1, '#3b532f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Plot Boundary Poles
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  for (let x = 60; x <= width - 60; x += 110) {
    ctx.beginPath();
    ctx.moveTo(x, 720);
    ctx.lineTo(x, 760);
    ctx.stroke();
  }

  // Plot Trees
  const treeX = [120, 310, 500, 640];
  treeX.forEach(tx => {
    ctx.fillStyle = '#4a3319';
    ctx.fillRect(tx - 6, 520, 12, 190);
    ctx.fillStyle = '#2f5d34';
    ctx.beginPath();
    ctx.arc(tx, 480, 48, 0, Math.PI * 2);
    ctx.fill();
  });

  // Location card
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.roundRect(width / 2 - 160, 140, 320, 56, 12);
  ctx.fill();
  ctx.font = 'bold 28px Nirmala UI, sans-serif';
  ctx.fillStyle = '#facc15';
  ctx.textAlign = 'center';
  ctx.fillText('মিরপুর ১২ • পল্লবী প্লট', width / 2, 178);

  // Sardar Chacha & Saymon
  const talking = Math.sin(time * 6) > 0;
  drawSardarChacha(ctx, 270, 800, 1.7, { kurtaColor: '#ffffff' });
  drawSaymon(ctx, 450, 800, 1.7, { talking });

  // Dialogue caption
  renderCaptionBox(ctx, '“আব্বা, আগে বাড়িটা শেষ হোক।”', width / 2, 1140);
}

function renderBuildingConstruction(ctx, time, width, height) {
  // Construction background
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#c7a988');
  grad.addColorStop(0.65, '#decaaa');
  grad.addColorStop(0.66, '#5a4632');
  grad.addColorStop(1, '#3b2f22');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Multi-storey building in center
  const progress = Math.min(1, (time - 88.0) / 38);
  const buildingHeight = 240 + progress * 240;
  const buildingY = 820 - buildingHeight;

  ctx.fillStyle = '#d5d9dc';
  ctx.fillRect(230, buildingY, 260, buildingHeight);

  // Windows
  const floors = Math.floor(2 + progress * 4);
  for (let f = 0; f < floors; f++) {
    const fy = 800 - f * 60;
    if (fy > buildingY) {
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = '#3e5c76';
        ctx.fillRect(260 + c * 75, fy, 45, 35);
      }
    }
  }

  // Scaffolding & Crane
  ctx.strokeStyle = '#c28b48';
  ctx.lineWidth = 4;
  ctx.strokeRect(225, buildingY - 45, 270, 45);
  for (let s = 255; s < 490; s += 45) {
    ctx.beginPath();
    ctx.moveTo(s, buildingY - 45);
    ctx.lineTo(s, buildingY);
    ctx.stroke();
  }

  // Crane hook
  const craneX = 365 + Math.sin(time * 1.5) * 40;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(craneX, 100);
  ctx.lineTo(craneX, buildingY - 55);
  ctx.stroke();

  // Bricks being laid
  ctx.fillStyle = '#c84b31';
  ctx.fillRect(craneX - 16, buildingY - 52, 32, 14);

  // Characters watching
  drawSardarChacha(ctx, 140, 830, 1.5, { kurtaColor: '#5c4838' });
  drawSaymon(ctx, 580, 830, 1.5, { pose: 'point_left' });

  renderCaptionBox(ctx, 'বহুতল ভবনের কাজ দ্রুত গতিতে এগিয়ে চলছে...', width / 2, 1140);
}

function renderWorkflowAndBench(ctx, time, width, height) {
  if (time < 165.0) {
    // 4 CARDS: প্লট, ডিজাইন, রেজিস্ট্রি, ফাইল
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);

    const cards = [
      { name: 'প্লট', crossed: true, col: '#ef4444' },
      { name: 'ডিজাইন', crossed: true, col: '#ef4444' },
      { name: 'রেজিস্ট্রি', crossed: true, col: '#ef4444' },
      { name: 'ফাইল', crossed: false, col: '#10b981' }
    ];

    cards.forEach((c, idx) => {
      const cy = 300 + idx * 115;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(140, cy, width - 280, 80, 12);
      ctx.fill();

      ctx.font = 'bold 36px Nirmala UI, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(c.name, width / 2, cy + 52);

      if (c.crossed) {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(150, cy + 40);
        ctx.lineTo(width - 150, cy + 40);
        ctx.stroke();
      } else {
        // Glowing pending marker
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 4;
        ctx.strokeRect(140, cy, width - 280, 80);
      }
    });

    // Workers lifting cement below
    drawWorker(ctx, 280, 960, 1.4, { lifting: true });
    drawSaymon(ctx, 480, 960, 1.4, { pose: 'point_left' });

    renderCaptionBox(ctx, 'প্লট, নকশা ও রেজিস্ট্রি শেষ — কিন্তু ফাইল বাকি রয়ে গেল', width / 2, 1140);
  } else {
    // Sardar Chacha and Saymon on the park bench
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#78543b');
    grad.addColorStop(0.6, '#b88a62');
    grad.addColorStop(0.61, '#4a6738');
    grad.addColorStop(1, '#2c4020');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Bench
    ctx.fillStyle = '#6d4c41';
    ctx.fillRect(180, 770, 360, 24);
    ctx.fillRect(210, 794, 20, 80);
    ctx.fillRect(490, 794, 20, 80);

    // Both sitting
    drawSaymon(ctx, 300, 750, 1.4, { talking: Math.sin(time * 5) > 0 });
    drawSardarChacha(ctx, 420, 750, 1.4, {});

    renderCaptionBox(ctx, '“চাচা, আপনার বাড়ির চাবি খুব শীঘ্রই পাবেন ইনশাআল্লাহ।”', width / 2, 1140);
  }
}

function renderMidnightCall(ctx, time, width, height) {
  // Midnight room
  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, width, height);

  // Wall clock (showing 11:45 PM)
  renderClock(ctx, 220, 280, 60, 11, 45);

  // Calendar: ১৫
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(420, 220, 100, 115, 8);
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(420, 220, 100, 28);
  ctx.font = 'bold 50px Nirmala UI, sans-serif';
  ctx.fillStyle = '#1e293b';
  ctx.textAlign = 'center';
  ctx.fillText('১৫', 470, 305);

  // Desk
  ctx.fillStyle = '#452b1e';
  ctx.fillRect(80, 720, width - 160, 35);

  // Saymon on phone
  drawSaymon(ctx, width / 2, 690, 1.6, 'phone');

  // Dialogue
  renderCaptionBox(ctx, '“স্যার, সর্দার চাচা মারা গেছেন।”', width / 2, 1140);
}

function renderJanazaCemetery(ctx, time, width, height) {
  // Dark night or twilight
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.65, '#1e293b');
  grad.addColorStop(0.66, '#334155');
  grad.addColorStop(1, '#1e293b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  if (time < 320.0) {
    // "এক রুম" vs "ছয় তলা" comparison
    // One room tin-shed grave
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.strokeRect(120, 520, 160, 180);
    ctx.font = 'bold 32px Nirmala UI, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    ctx.fillText('এক রুম', 200, 740);

    // 6-storey building
    ctx.strokeRect(440, 320, 160, 380);
    for (let r = 0; r < 5; r++) {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(470, 360 + r * 65, 30, 25);
      ctx.fillRect(540, 360 + r * 65, 30, 25);
    }
    ctx.font = 'bold 32px Nirmala UI, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('ছয় তলা', 520, 740);

    // Clock in center
    renderClock(ctx, width / 2, 420, 50, 4, 20);

    // Announcement text
    renderCaptionBox(ctx, 'জানাযা আসরের পর • কালশী কবরস্থান', width / 2, 1140);
  } else {
    // Cemetery crowd
    const gradSky = ctx.createLinearGradient(0, 0, 0, height);
    gradSky.addColorStop(0, '#b45309');
    gradSky.addColorStop(0.55, '#f59e0b');
    gradSky.addColorStop(0.56, '#4d7c0f');
    gradSky.addColorStop(1, '#365314');
    ctx.fillStyle = gradSky;
    ctx.fillRect(0, 0, width, height);

    // Trees & Graves
    for (let i = 0; i < 4; i++) {
      const tx = 100 + i * 170;
      ctx.fillStyle = '#2d1e12';
      ctx.fillRect(tx - 4, 480, 8, 140);
      ctx.fillStyle = '#1e3a1f';
      ctx.beginPath();
      ctx.arc(tx, 450, 40, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crowd of mourners
    const crowdCount = 7;
    for (let i = 0; i < crowdCount; i++) {
      const cx = 90 + i * 90;
      if (i % 2 === 0) {
        drawSardarChacha(ctx, cx, 820, 1.2, { kurtaColor: '#ffffff' });
      } else {
        drawSaymon(ctx, cx, 820, 1.2, { shirtColor: '#e2e8f0', noTie: true });
      }
    }

    renderCaptionBox(ctx, 'কালশী কবরস্থানে হাজারো মানুষের সমাগম ও দোয়ার মজলিস', width / 2, 1140);
  }
}

function renderMosqueScene(ctx, time, width, height) {
  // Daylight peaceful Friday
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#93c5fd');
  grad.addColorStop(0.6, '#e0f2fe');
  grad.addColorStop(0.61, '#4ade80');
  grad.addColorStop(1, '#16a34a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Mosque dome and wall
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(360, 520, 75, Math.PI, Math.PI * 2);
  ctx.fill();

  // Brick wall
  ctx.fillStyle = '#b45309';
  ctx.fillRect(160, 520, 400, 160);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  for (let y = 535; y < 680; y += 18) {
    ctx.beginPath();
    ctx.moveTo(160, y);
    ctx.lineTo(560, y);
    ctx.stroke();
  }

  // Heading: ৪ বছর • শুক্রবার
  ctx.font = 'bold 44px Nirmala UI, sans-serif';
  ctx.fillStyle = '#15803d';
  ctx.textAlign = 'center';
  ctx.fillText('৪ বছর • শুক্রবার', width / 2, 220);

  // Elderly man walking to prayer
  drawSardarChacha(ctx, 580, 740, 1.5, { kurtaColor: '#45382e' });

  renderCaptionBox(ctx, 'চারটি বছর কেটে গেল, জুমার নামাজে দাঁড়িয়ে সেই স্মৃতির আলোড়ন', width / 2, 1140);
}

function renderFirstRowAndBalance(ctx, time, width, height) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  if (time < 425.0) {
    // প্রথম কাতার (The first row of prayer)
    ctx.font = 'bold 36px Nirmala UI, sans-serif';
    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'center';
    ctx.fillText('প্রথম কাতার', width / 2, 320);

    // Row of 6 worshippers
    drawWorshipperRow(ctx, width / 2, 620, 5, 120, 1.3);

    renderCaptionBox(ctx, 'সালাতের প্রথম কাতারে ধনী-গরিব সব ভেদাভেদ মুছে একাকার', width / 2, 1140);
  } else if (time < 445.0) {
    // Balance Scales: ঈমানদার মিস্ত্রি vs ঠকবাজ ধনী
    const angle = Math.sin(time * 2) * 0.12;
    const cx = width / 2;
    const cy = 420;
    const armLen = 220;

    // Pillar
    ctx.strokeStyle = '#e2b342';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 30);
    ctx.lineTo(cx, cy + 240);
    ctx.stroke();

    // Beam
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(-armLen, 0);
    ctx.lineTo(armLen, 0);
    ctx.stroke();

    // Left pan (ঈমানদার মিস্ত্রি)
    ctx.beginPath();
    ctx.moveTo(-armLen, 0);
    ctx.lineTo(-armLen - 40, 90);
    ctx.lineTo(-armLen + 40, 90);
    ctx.closePath();
    ctx.stroke();

    // Right pan (ঠকবাজ ধনী)
    ctx.beginPath();
    ctx.moveTo(armLen, 0);
    ctx.lineTo(armLen - 40, 90);
    ctx.lineTo(armLen + 40, 90);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Text labels
    ctx.font = 'bold 34px Nirmala UI, sans-serif';
    ctx.fillStyle = '#4ade80';
    ctx.textAlign = 'center';
    ctx.fillText('ঈমানদার মিস্ত্রি', cx - 180, cy + 180);

    ctx.fillStyle = '#f87171';
    ctx.fillText('ঠকবাজ ধনী', cx + 180, cy + 180);

    renderCaptionBox(ctx, 'আল্লাহর দরবারে সততা ও নেক আমলই সর্বশ্রেষ্ঠ ও ভারী', width / 2, 1140);
  } else {
    // Sea and setting sun with floating wood
    const gradSky = ctx.createLinearGradient(0, 0, 0, height);
    gradSky.addColorStop(0, '#7dd3fc');
    gradSky.addColorStop(0.5, '#fef08a');
    gradSky.addColorStop(0.51, '#0284c7');
    gradSky.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = gradSky;
    ctx.fillRect(0, 0, width, height);

    // Sun
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(520, 600, 48, 0, Math.PI * 2);
    ctx.fill();

    // Waves
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    for (let y = 660; y < 900; y += 45) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= width; x += 60) {
        ctx.quadraticCurveTo(x + 30, y - 10, x + 60, y);
      }
      ctx.stroke();
    }

    // Floating wooden post
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.roundRect(330, 540 + Math.sin(time * 3) * 15, 24, 120, 8);
    ctx.fill();

    renderCaptionBox(ctx, 'ক্ষণস্থায়ী মানব জীবন যেন অগাধ সমুদ্রে ভাসমান কাঠের খণ্ড', width / 2, 1140);
  }
}

function renderBalconySkyline(ctx, time, width, height) {
  // Midnight Dhaka Skyline
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#060911');
  grad.addColorStop(0.7, '#0f172a');
  grad.addColorStop(1, '#1e293b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Twinkling stars
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 40; i++) {
    const sx = (i * 97) % width;
    const sy = (i * 53) % 450;
    const alpha = 0.4 + 0.6 * Math.sin(time * 2 + i);
    ctx.globalAlpha = alpha;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;

  // Distant Buildings
  for (let b = 0; b < 10; b++) {
    const bx = b * 80 - 20;
    const bHeight = 180 + ((b * 47) % 200);
    const by = 800 - bHeight;
    ctx.fillStyle = '#141e2e';
    ctx.fillRect(bx, by, 72, bHeight);

    // Glowing windows
    for (let wy = by + 20; wy < 780; wy += 35) {
      if ((b + wy) % 3 === 0) {
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(bx + 15, wy, 14, 18);
        ctx.fillRect(bx + 42, wy, 14, 18);
      }
    }
  }

  // Balcony railing
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(width, 800);
  ctx.stroke();
  for (let rx = 20; rx < width; rx += 35) {
    ctx.beginPath();
    ctx.moveTo(rx, 800);
    ctx.lineTo(rx, 960);
    ctx.stroke();
  }

  // Saymon looking away into the night sky
  drawSaymon(ctx, width / 2, 750, 1.8, 'back');

  renderCaptionBox(ctx, 'রাতে বেলকনিতে দাঁড়িয়ে অনন্ত আকাশের দিকে আত্মোপলব্ধি...', width / 2, 1140);
}

function renderTahajjudPrayer(ctx, time, width, height) {
  // Warm quiet room interior
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#1c1917');
  grad.addColorStop(0.65, '#292524');
  grad.addColorStop(0.66, '#44403c');
  grad.addColorStop(1, '#292524');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Clock: 1:05 AM
  renderClock(ctx, width - 180, 260, 55, 1, 5);

  // Prayer Rug (জায়নামাজ)
  ctx.fillStyle = '#7f1d1d'; // velvet maroon
  ctx.beginPath();
  ctx.roundRect(width / 2 - 130, 820, 260, 80, 8);
  ctx.fill();
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.strokeRect(width / 2 - 120, 828, 240, 64);
  // Arch on rug
  ctx.beginPath();
  ctx.arc(width / 2, 850, 30, Math.PI, Math.PI * 2);
  ctx.stroke();

  // Saymon standing in prayer (Qiyam)
  drawSaymon(ctx, width / 2, 740, 1.7, 'pray_stand');

  renderCaptionBox(ctx, 'তাহাজ্জুদের নীরবতায় সৃষ্টিকর্তার কাছে তাওবা ও আত্মশুদ্ধি', width / 2, 1140);
}

function renderFinalGraveSunset(ctx, time, width, height) {
  // Serene sunset over cemetery
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#ea580c');
  grad.addColorStop(0.55, '#fdba74');
  grad.addColorStop(0.56, '#4d7c0f');
  grad.addColorStop(1, '#1b380f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Clock ticking in sky
  const secHand = (time * 6) % 60;
  renderClock(ctx, width - 140, 180, 48, 5, 20);

  // Trees in graveyard
  for (let i = 0; i < 4; i++) {
    const tx = 110 + i * 170;
    ctx.fillStyle = '#3e2723';
    ctx.fillRect(tx - 5, 460, 10, 170);
    ctx.fillStyle = '#1e3a1f';
    ctx.beginPath();
    ctx.arc(tx, 430, 44, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sardar Chacha's Grave
  ctx.fillStyle = '#5c3818';
  ctx.fillRect(width / 2 - 110, 800, 220, 40);
  ctx.beginPath();
  ctx.arc(width / 2, 800, 100, Math.PI, Math.PI * 2);
  ctx.fill();

  // Saymon standing next to the grave in prayer
  drawSaymon(ctx, width / 2 + 180, 770, 1.4, 'pray_stand');

  renderCaptionBox(ctx, '“দুনিয়ার অট্টালিকা এখানেই পড়ে থাকবে, সাথে যাবে শুধুই নেক আমল।”', width / 2, 1140);
}

// ------------------- UTILITY HELPERS -------------------

function renderClock(ctx, x, y, radius, hour, minute) {
  ctx.save();
  ctx.translate(x, y);

  // Clock face
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Hour markers
  ctx.fillStyle = '#334155';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.fillRect(Math.sin(a) * (radius - 12) - 2, -Math.cos(a) * (radius - 12) - 2, 4, 4);
  }

  // Hour hand
  const hourAngle = ((hour % 12) + minute / 60) * (Math.PI / 6);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(hourAngle) * (radius * 0.5), -Math.cos(hourAngle) * (radius * 0.5));
  ctx.stroke();

  // Minute hand
  const minuteAngle = (minute / 60) * (Math.PI * 2);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(minuteAngle) * (radius * 0.75), -Math.cos(minuteAngle) * (radius * 0.75));
  ctx.stroke();

  // Center pin
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function renderCaptionBox(ctx, text, x, y) {
  ctx.save();
  ctx.font = 'bold 30px Nirmala UI, sans-serif';
  ctx.textAlign = 'center';

  const metrics = ctx.measureText(text);
  const padX = 28;
  const padY = 16;
  const bw = metrics.width + padX * 2;
  const bh = 48 + padY;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 14);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.fillText(text, x, y + 10);
  ctx.restore();
}
