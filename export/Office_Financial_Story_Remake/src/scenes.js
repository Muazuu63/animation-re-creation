// Scene director and rendering for Office Financial Story Remake (Saymon Alam Shuvo • 34)
// Canvas: 720x1280 @ 30fps

import { drawShuvo, drawElderFather, drawChild, drawReportHolders } from './characters.js';

export function renderScene(ctx, time, width = 720, height = 1280) {
  ctx.clearRect(0, 0, width, height);

  // Background base
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, width, height);

  if (time < 50.2) {
    // 1. ACTUARY OFFICE & FINANCIAL MONITOR (0 to 50.2s)
    renderActuaryOffice(ctx, time, width, height);
  } else if (time < 66.9) {
    // 2. MORTALITY RISK GRAPH (50.2 to 66.9s)
    renderMortalityGraph(ctx, time, width, height);
  } else if (time < 111.9) {
    // 3. SPLIT SCREEN: OFFICE VS SICK FATHER (66.9 to 111.9s)
    renderSplitScreenOfficeFather(ctx, time, width, height);
  } else if (time < 151.9) {
    // 4. FATHER'S ADVICE & CHILD (111.9 to 151.9s)
    renderFatherChildAdvice(ctx, time, width, height);
  } else if (time < 190.9) {
    // 5. MOTHER'S PHONE CALL (151.9 to 190.9s)
    renderMotherCall(ctx, time, width, height);
  } else if (time < 311.5) {
    // 6. WHATSAPP 3-YEAR APOLOGY (190.9 to 311.5s)
    renderWhatsAppApology(ctx, time, width, height);
  } else if (time < 339.1) {
    // 7. BLANK DEATH REPORT ENVELOPES (311.5 to 339.1s)
    renderBlankReportHolders(ctx, time, width, height);
  } else if (time < 425.3) {
    // 8. SHUVO 34 & EMPTY OFFICE (339.1 to 425.3s)
    renderShuvoEmptyOffice(ctx, time, width, height);
  } else if (time < 442.0) {
    // 9. HAJJ 2045 TIMELINE (425.3 to 442.0s)
    renderHajjTimeline(ctx, time, width, height);
  } else if (time < 548.5) {
    // 10. REFLECTION ON TRANSIENCE (442.0 to 548.5s)
    renderTransienceReflection(ctx, time, width, height);
  } else {
    // 11. FAJR 4:50 & HUMBLE SUJOOD (548.5 to 659.0s)
    renderFajrSujood(ctx, time, width, height);
  }
}

// ------------------- SUB-SCENE IMPLEMENTATIONS -------------------

function renderActuaryOffice(ctx, time, width, height) {
  // Office wall
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#1e293b');
  grad.addColorStop(0.65, '#334155');
  grad.addColorStop(0.66, '#1e293b');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Location pin badge: অ্যাকচুয়ারি • ইন্স্যুরেন্স কোম্পানি
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(40, 60, 360, 52, 10);
  ctx.fill();
  ctx.fillStyle = '#a3e635';
  ctx.beginPath();
  ctx.arc(65, 86, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 24px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('অ্যাকচুয়ারি • ইন্স্যুরেন্স কোম্পানি', 85, 94);

  // Office window with city skyline
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(width - 280, 160, 240, 190);
  ctx.fillStyle = '#1e293b';
  for (let b = 0; b < 5; b++) {
    const bh = 90 + ((b * 33) % 80);
    ctx.fillRect(width - 270 + b * 45, 350 - bh, 38, bh);
  }

  // Wall clock (1:40)
  renderClock(ctx, 120, 240, 50, 1, 40);

  // Office desk
  ctx.fillStyle = '#451a03';
  ctx.fillRect(40, 720, width - 80, 40);

  // Computer Monitor with actuarial mortality stats
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(100, 480, 240, 220);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(100, 480, 240, 220);

  // Matrix percentages on monitor
  ctx.font = '16px Nirmala UI, monospace';
  ctx.fillStyle = '#4ade80';
  const stats = ['১০-২৯  ... ৯৯%', '৩০-৪৯  ... ৯১%', '৫০-৫৯  ... ৮৭%', '৬০-৬৯  ... ৭৩%', '৭০-৭৯  ... ৪৯%', '৮০+   ... ২২%'];
  stats.forEach((s, idx) => {
    ctx.fillText(s, 120, 520 + idx * 30);
  });

  // Keyboard & Coffee Mug
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(360, 710, 120, 12);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(520, 690, 26, 32);

  // Shuvo at work
  drawShuvo(ctx, width / 2 + 80, 680, 1.6, 'idle');

  renderCaptionBox(ctx, 'ইন্স্যুরেন্স কোম্পানিতে জীবনের গড় আয়ু ও মৃত্যুহারের হিসাব...', width / 2, 1140);
}

function renderMortalityGraph(ctx, time, width, height) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  // Graph axes
  const ox = 100;
  const oy = 800;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(ox, 240);
  ctx.lineTo(ox, oy);
  ctx.lineTo(width - 80, oy);
  ctx.stroke();

  // Exponential downward mortality risk curve
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 6;
  ctx.shadowColor = 'rgba(239, 68, 68, 0.7)';
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.moveTo(ox, 280);
  ctx.lineTo(ox + 160, 280);
  ctx.bezierCurveTo(ox + 220, 320, ox + 260, 720, width - 100, 780);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Title: ৫ বছর: খুব কম
  ctx.font = 'bold 44px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f87171';
  ctx.textAlign = 'center';
  ctx.fillText('৫ বছর: খুব কম ঝুঁকি', width / 2 + 40, 240);

  // Age axis labels
  ctx.font = '20px Nirmala UI, sans-serif';
  ctx.fillStyle = '#94a3b8';
  for (let a = 0; a <= 80; a += 20) {
    const x = ox + (a / 80) * (width - 200);
    ctx.fillText(`${a}`, x, oy + 35);
  }

  renderCaptionBox(ctx, 'কাগজে-কলমে ৫ বছরের মৃত্যুর ঝুঁকি সামান্য মনে হলেও...', width / 2, 1140);
}

function renderSplitScreenOfficeFather(ctx, time, width, height) {
  // Split Screen: Left (Office) | Right (Sick Father)
  const midX = width / 2;

  // Left side
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, midX, height);

  // Right side
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(midX, 0, midX, height);

  // Center divider
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(midX, 0);
  ctx.lineTo(midX, height);
  ctx.stroke();

  // Left: Shuvo calculating stats
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(30, 520, 140, 180);
  ctx.font = '13px Nirmala UI, monospace';
  ctx.fillStyle = '#4ade80';
  ctx.fillText('৯৯%', 45, 560);
  ctx.fillText('৮৭%', 45, 600);
  ctx.fillText('৫৯%', 45, 640);

  drawShuvo(ctx, midX - 100, 720, 1.4, 'idle');

  // Right: Elderly Father clutching chest
  drawElderFather(ctx, midX + 180, 720, 1.5, { chestPain: true });

  renderCaptionBox(ctx, 'অফিসে যখন পরিসংখ্যান নিয়ে ব্যস্ত, বাবা হঠাৎ বুকে ব্যথায় কাতর', width / 2, 1140);
}

function renderFatherChildAdvice(ctx, time, width, height) {
  // Warm home interior
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#292524');
  grad.addColorStop(0.65, '#44403c');
  grad.addColorStop(0.66, '#1c1917');
  grad.addColorStop(1, '#0c0a09');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Ceiling fan spinning
  const fanAngle = time * 8;
  ctx.save();
  ctx.translate(width / 2, 180);
  ctx.rotate(fanAngle);
  ctx.fillStyle = '#a8a29e';
  for (let b = 0; b < 3; b++) {
    ctx.rotate((Math.PI * 2) / 3);
    ctx.fillRect(-10, 0, 20, 90);
  }
  ctx.restore();

  // Chair
  ctx.fillStyle = '#78350f';
  ctx.fillRect(240, 740, 120, 20);
  ctx.fillRect(250, 760, 15, 80);
  ctx.fillRect(335, 760, 15, 80);

  // Father sitting with child
  drawElderFather(ctx, 300, 710, 1.4, { pointing: true });
  drawChild(ctx, 420, 730, 1.3);

  renderCaptionBox(ctx, '“বাবা, পরিবারের চেয়ে কোনো চাকরি বা কাজ বড় হতে পারে না।”', width / 2, 1140);
}

function renderMotherCall(ctx, time, width, height) {
  // Midnight balcony / night sky
  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, width, height);

  // High balcony railing
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 760);
  ctx.lineTo(width, 760);
  ctx.stroke();

  // Mobile phone with Incoming Call from আম্মা
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(width - 280, 420, 200, 360, 24);
  ctx.fill();

  ctx.font = 'bold 36px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.fillText('আম্মা', width - 180, 520);

  // Audio wave animation
  ctx.strokeStyle = '#a3e635';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = width - 260; x <= width - 100; x += 10) {
    const wy = 680 + Math.sin(time * 12 + x * 0.2) * 16;
    ctx.lineTo(x, wy);
  }
  ctx.stroke();

  // Shuvo listening on call
  drawShuvo(ctx, 220, 720, 1.5, 'phone');

  renderCaptionBox(ctx, '“তোর জন্য দোয়া করতেছিলাম বাবা, সাবধানে থাকিস।”', width / 2, 1140);
}

function renderWhatsAppApology(ctx, time, width, height) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  // Big modern smartphone in center
  const px = width / 2 - 190;
  const py = 220;
  const pw = 380;
  const ph = 680;

  ctx.fillStyle = '#047857'; // WhatsApp header green
  ctx.beginPath();
  ctx.roundRect(px, py, pw, 70, [24, 24, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#0f172a'; // WhatsApp dark background
  ctx.fillRect(px, py + 70, pw, ph - 70);

  // Sender info: রেদোয়ান
  ctx.font = 'bold 28px Nirmala UI, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.fillText('রেদোয়ান', px + 70, py + 45);

  // WhatsApp Message Bubble
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(px + 40, py + 140, 300, 100, 14);
  ctx.fill();

  ctx.font = 'bold 24px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('মাফ করে দিস।', px + 65, py + 180);
  ctx.fillText('ভুল আমার ছিল।', px + 65, py + 215);

  // Left badge: ৩ বছর
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 36px Nirmala UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('৩ বছর', 90, 480);

  // Right badge: ১৭ সেকেন্ড
  ctx.fillStyle = '#4ade80';
  ctx.fillText('১৭ সেকেন্ড', width - 90, 480);

  renderCaptionBox(ctx, 'যে ভুলের জন্য ৩ বছর কথা বন্ধ, তা ক্ষমা চাইতে লেগেছিল মাত্র ১৭ সেকেন্ড', width / 2, 1140);
}

function renderBlankReportHolders(ctx, time, width, height) {
  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, width, height);

  // Full Moon
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(width / 2, 220, 42, 0, Math.PI * 2);
  ctx.fill();

  // Row of people holding envelopes with red seals
  drawReportHolders(ctx, width / 2, 680, 7, 95, 1.2);

  renderCaptionBox(ctx, '“রিপোর্ট তো সবার হাতেই আছে। খালি তারিখটা লেখা নাই।”', width / 2, 1140);
}

function renderShuvoEmptyOffice(ctx, time, width, height) {
  // Empty grey office room
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, width, height);

  // Dark cabinet on right with clock
  ctx.fillStyle = '#334155';
  ctx.fillRect(width - 200, 380, 160, 520);
  renderClock(ctx, width - 120, 320, 45, 10, 10);

  // Empty chairs in background
  for (let c = 0; c < 5; c++) {
    const cx = 80 + c * 80;
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(cx, 680, 55, 15);
    ctx.fillRect(cx + 8, 695, 8, 70);
    ctx.fillRect(cx + 38, 695, 8, 70);
  }

  // Shuvo in deep thought
  drawShuvo(ctx, width / 2, 720, 1.6, 'idle');

  // Title: সাইমন আলম শুভ • ৩৪
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.roundRect(width / 2 - 180, 120, 360, 60, 12);
  ctx.fill();
  ctx.font = 'bold 30px Nirmala UI, sans-serif';
  ctx.fillStyle = '#facc15';
  ctx.textAlign = 'center';
  ctx.fillText('সাইমন আলম শুভ • ৩৪', width / 2, 160);

  renderCaptionBox(ctx, 'বয়স ৩৪ বছর... জীবনের অর্ধেকের বেশি সময় কি বৃথা চলে গেল?', width / 2, 1140);
}

function renderHajjTimeline(ctx, time, width, height) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  const startX = 120;
  const endX = width - 120;
  const lineY = 640;

  // Timeline line
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(startX, lineY);
  ctx.lineTo(endX, lineY);
  ctx.stroke();

  // Start dot: আজ
  ctx.fillStyle = '#a3e635';
  ctx.beginPath();
  ctx.arc(startX, lineY, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 32px Nirmala UI, sans-serif';
  ctx.fillText('আজ', startX, lineY + 60);

  // Kaaba box at end: হজ্জ ২০৪৫
  ctx.fillStyle = '#111827';
  ctx.fillRect(endX - 45, lineY - 90, 90, 90);
  ctx.fillStyle = '#eab308'; // gold band
  ctx.fillRect(endX - 45, lineY - 75, 90, 14);

  ctx.font = 'bold 32px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.fillText('হজ্জ', endX, lineY + 60);
  ctx.fillStyle = '#eab308';
  ctx.fillText('২০৪৫', endX, lineY + 105);

  renderCaptionBox(ctx, 'অনেকে ভাবে বয়স হলে ২০৪৫ সালে হজ্জ করব — কিন্তু সে পর্যন্ত হায়াত আছে তো?', width / 2, 1140);
}

function renderTransienceReflection(ctx, time, width, height) {
  // Midnight twilight
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#0c1222');
  grad.addColorStop(0.7, '#1e293b');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Stars
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 35; i++) {
    const sx = (i * 103) % width;
    const sy = (i * 61) % 500;
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Shuvo in contemplation
  drawShuvo(ctx, width / 2, 700, 1.6, 'idle');

  renderCaptionBox(ctx, 'মৃত্যুর কোনো বয়স বা নোটিশ থাকে না, প্রস্তুত হতে হবে এখনই', width / 2, 1140);
}

function renderFajrSujood(ctx, time, width, height) {
  // Pre-dawn deep blue Fajr sky
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#020617');
  grad.addColorStop(0.65, '#0f172a');
  grad.addColorStop(0.66, '#1e293b');
  grad.addColorStop(1, '#090d16');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Stars in dawn sky
  ctx.fillStyle = '#94a3b8';
  for (let i = 0; i < 25; i++) {
    const sx = (i * 89) % width;
    const sy = (i * 47) % 400;
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Smartphone with Fajr Alarm: ৪:৫০
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(80, 520, 180, 320, 20);
  ctx.fill();

  ctx.font = 'bold 36px Nirmala UI, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.fillText('৪:৫০', 170, 600);

  // Alarm notification: আজকেরটাই হতে পারে
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(95, 640, 150, 48, 8);
  ctx.fill();
  ctx.font = 'bold 16px Nirmala UI, sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText('আজকেরটাই হতে পারে', 170, 670);

  // Prayer Rug on right
  ctx.fillStyle = '#7f1d1d'; // deep red rug
  ctx.beginPath();
  ctx.roundRect(width / 2 + 10, 800, 260, 65, 8);
  ctx.fill();
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.strokeRect(width / 2 + 18, 806, 244, 53);

  // Shuvo in humble Sujood (সিজদাহ)
  drawShuvo(ctx, width / 2 + 140, 800, 1.6, 'sujood');

  renderCaptionBox(ctx, '“প্রতিটি সালাত এমনভাবে আদায় করো যেন এটাই জীবনের শেষ সালাত।”', width / 2, 1140);
}

// ------------------- UTILITY HELPERS -------------------

function renderClock(ctx, x, y, radius, hour, minute) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Hour hand
  const hourAngle = ((hour % 12) + minute / 60) * (Math.PI / 6);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(hourAngle) * (radius * 0.5), -Math.cos(hourAngle) * (radius * 0.5));
  ctx.stroke();

  // Minute hand
  const minuteAngle = (minute / 60) * (Math.PI * 2);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(minuteAngle) * (radius * 0.75), -Math.cos(minuteAngle) * (radius * 0.75));
  ctx.stroke();

  // Center pin
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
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
