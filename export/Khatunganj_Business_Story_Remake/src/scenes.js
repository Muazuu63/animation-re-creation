// Scene Director and Vector Renderer for Khatunganj Business Story Remake
// Canvas: 720x1280 (Vertical 9:16) @ 30 FPS

import {
  drawSpeechBubble,
  drawKhatunganjChacha,
  drawElderFather,
  drawYoungSon,
  drawSakib,
  drawLabourer,
  drawSingleJuteSack,
  drawCargoTruck
} from './characters.js';

export function renderScene(ctx, time, width = 720, height = 1280) {
  ctx.clearRect(0, 0, width, height);

  if (time < 46.43) {
    // 1. KHATUNGANJ NIGHT WHOLESALE MARKET (0.0 to 46.43s)
    renderKhatunganjMarketNight(ctx, time, width, height);
  } else if (time < 81.73) {
    // 2. CHACHA & NEPHEW SAKIB: 1 TAKA PROFIT MYSTERY (46.43 to 81.73s)
    renderChachaSakibIntro(ctx, time, width, height);
  } else if (time < 211.47) {
    // 3. GROCERY SHOP AT NIGHT: EMPTY POCKETS MYSTERY (81.73 to 211.47s)
    renderGroceryShopNight(ctx, time, width, height);
  } else if (time < 276.40) {
    // 4. SONALI RICE MILL IN MONSOON RAIN (211.47 to 276.40s)
    renderRiceMillRain(ctx, time, width, height);
  } else if (time < 414.67) {
    // 5. CHALKBOARD: VOLUME VS MARGIN & ANXIETY TRAP (276.40 to 414.67s)
    renderVolumeMarginChalkboard(ctx, time, width, height);
  } else if (time < 536.03) {
    // 6. SAKIB SUPER SHOP & BAD DEBT CRISIS (414.67 to 536.03s)
    renderSakibSuperShopCrisis(ctx, time, width, height);
  } else if (time < 649.70) {
    // 7. MAJID CHACHA'S LEDGER & TURNOVER WHEEL (536.03 to 649.70s)
    renderMajidChachaLedger(ctx, time, width, height);
  } else if (time < 784.60) {
    // 8. THE DEEP CASH CYCLE & STRICT CREDIT RULES (649.70 to 784.60s)
    renderCashCycleStrictRules(ctx, time, width, height);
  } else if (time < 902.27) {
    // 9. CRISIS & DISCIPLINE: FLOOD AT KHATUNGANJ (784.60 to 902.27s)
    renderKhatunganjFloodCrisis(ctx, time, width, height);
  } else if (time < 1103.07) {
    // 10. 5 GOLDEN RULES OF COMMODITY TRADING (902.27 to 1103.07s)
    renderGoldenTradingRules(ctx, time, width, height);
  } else {
    // 11. DAWN 4 AM INTERVIEW & CONCLUSION (1103.07 to 1257.23s)
    renderDawnInterviewConclusion(ctx, time, width, height);
  }
}

// ==================== SCENE IMPLEMENTATIONS ====================

/**
 * Scene 1: Khatunganj Night Wholesale Market (0 - 46.43s)
 */
function renderKhatunganjMarketNight(ctx, time, width, height) {
  // Dark night sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#090d16');
  skyGrad.addColorStop(0.5, '#0f172a');
  skyGrad.addColorStop(0.7, '#1e293b');
  skyGrad.addColorStop(1, '#090d16');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant stars twinkling
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  for (let i = 0; i < 40; i++) {
    const sx = (i * 137.5) % width;
    const sy = (i * 73.1) % 450;
    const alpha = 0.3 + 0.4 * Math.sin(time * 2 + i);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Row of Wholesale Warehouses with brown roller shutters
  const warehouseY = 380;
  const warehouseW = 210;
  const names = ['মজিদ এন্টারপ্রাইজ', 'আল্লাহর দান স্টোর', 'ভাই ভাই ট্রেডিং', 'সোনালী ভান্ডার'];

  names.forEach((name, idx) => {
    const wx = 20 + idx * (warehouseW + 15) - ((time * 8) % 150);
    // Outer wall
    ctx.fillStyle = '#33271e';
    ctx.fillRect(wx, warehouseY, warehouseW, 360);

    // Signboard
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(wx + 10, warehouseY + 15, warehouseW - 20, 42);
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(wx + 10, warehouseY + 15, warehouseW - 20, 42);

    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 15px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(name, wx + warehouseW / 2, warehouseY + 41);

    // Brown metal roller shutter
    ctx.fillStyle = '#1c1510';
    ctx.fillRect(wx + 15, warehouseY + 68, warehouseW - 30, 280);
    ctx.strokeStyle = '#38281d';
    ctx.lineWidth = 2;
    for (let sy = warehouseY + 80; sy < warehouseY + 340; sy += 18) {
      ctx.beginPath();
      ctx.moveTo(wx + 15, sy);
      ctx.lineTo(wx + warehouseW - 15, sy);
      ctx.stroke();
    }

    // Hanging street lamp with glowing cone
    const lampX = wx + warehouseW / 2;
    const lampY = warehouseY - 30;
    // Cord
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lampX, 0);
    ctx.lineTo(lampX, lampY);
    ctx.stroke();

    // Glow cone
    const glow = ctx.createRadialGradient(lampX, lampY + 10, 5, lampX, lampY + 10, 160);
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
    glow.addColorStop(0.6, 'rgba(253, 224, 71, 0.12)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lampX, lampY + 10, 160, 0, Math.PI * 2);
    ctx.fill();

    // Bulb
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(lampX, lampY + 10, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  // Street Asphalt
  const streetY = 740;
  ctx.fillStyle = '#1e1e24';
  ctx.fillRect(0, streetY, width, height - streetY);
  ctx.strokeStyle = '#2d2d38';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, streetY);
  ctx.lineTo(width, streetY);
  ctx.stroke();

  // Trucks parked or slowly rolling
  const truckX = 580 - ((time * 6) % 80);
  drawCargoTruck(ctx, truckX, 790, 1.4, { cabColor: '#dc2626', bedColor: '#eab308' });

  // Stacked jute sacks in center
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4 - row; col++) {
      const sx = 270 + col * 48 + row * 24;
      const sy = 880 - row * 38;
      drawSingleJuteSack(ctx, sx, sy, 0.85, row % 2 === 0 ? 'চাল' : 'ডাল');
    }
  }

  // Labourers loading sacks
  const labBob = Math.sin(time * 6) * 3;
  drawLabourer(ctx, 470, 890 + labBob, 1.25, { lungiColor: '#15803d', carryingSack: true });
  drawLabourer(ctx, 630, 900 - labBob, 1.2, { lungiColor: '#b91c1c', carryingSack: false });

  // Majid Chacha and Elder Father standing on left
  drawKhatunganjChacha(ctx, 160, 880, 1.35, 'ledger');
  drawElderFather(ctx, 80, 895, 1.25, 'idle');

  // Speech bubble above Majid Chacha
  if (time > 4.0 && time < 25.0) {
    drawSpeechBubble(
      ctx,
      '“ভোর ৪টায় ট্রাক পৌঁছাবে, দ্রুত বস্তা খালাস করো!”',
      160,
      880 - 150,
      { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 230 }
    );
  } else if (time >= 25.0 && time < 45.0) {
    drawSpeechBubble(
      ctx,
      '“এখানে প্রতি বস্তায় লাভ মাত্র ১০ টাকা, কিন্তু হাজার হাজার বস্তা ঘুরে যায়!”',
      160,
      880 - 150,
      { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 240 }
    );
  }

  // Header banner / title card
  renderHeaderCard(ctx, 'খাতুনগঞ্জ: ঘুম বলে কিছু নেই', 'দেশের বৃহত্তম পাইকারি মোকামের বাস্তব রহস্য');

  // Subtitle / Narration at bottom
  renderNarrationSubtitle(
    ctx,
    'চট্টগ্রামের খাতুনগঞ্জ: যেখানে দিনে-রাতে লক্ষ টন চাল, ডাল ও তেল কেনাবেচা হয়...',
    width,
    height
  );
}

/**
 * Scene 2: Chacha & Nephew Sakib - 1 Taka Profit Mystery (46.43 - 81.73s)
 */
function renderChachaSakibIntro(ctx, time, width, height) {
  // Super shop & wholesale split backdrop
  renderSplitBackground(ctx, '#0f172a', '#1e293b', width, height);

  // Modern shelves on right, wholesale burlap sacks on left
  renderModernStoreShelves(ctx, 420, 320, 280, 480);
  renderWarehouseSackStack(ctx, 80, 680, 4, 3);

  // Sakib on right (super shop owner)
  drawSakib(ctx, 520, 880, 1.35, 'idle');

  // Majid Chacha on left
  drawKhatunganjChacha(ctx, 220, 880, 1.35, 'raise_hand');

  // Interactive Dialogue Speech Bubbles
  const localTime = time - 46.43;
  if (localTime < 16.0) {
    // Sakib speaks
    drawSpeechBubble(
      ctx,
      '“চাচা, কেজিতে মাত্র ১ টাকা লাভ? এত কম লাভে ব্যবসা বাঁচে কীভাবে?”',
      520,
      880 - 145,
      { speaker: 'ভাতিজা সাকিব', speakerColor: '#1d4ed8', bubbleX: 430 }
    );
  } else {
    // Majid Chacha responds
    drawSpeechBubble(
      ctx,
      '“বাবা, পাইকারিতে মার্জিন কম কিন্তু ভল্যুম বেশি। লাখ কেজিতে এই ১ টাকাই কোটি টাকার সম্পদ!”',
      220,
      880 - 150,
      { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 290 }
    );
  }

  // Header Title
  renderHeaderCard(ctx, 'রহস্য ১: কেজিতে মাত্র ১ টাকা লাভ', 'রিটেইল বনাম হোলসেল মানসিকতা');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'সাকিব বিশ্বাস করতে পারছে না—এত বড় পাইকার অথচ প্রতি কেজিতে লাভ মাত্র ১ টাকা!',
    width,
    height
  );
}

/**
 * Scene 3: Grocery Shop at Night: Empty Pockets Mystery (81.73 - 211.47s)
 */
function renderGroceryShopNight(ctx, time, width, height) {
  // Grocery store interior at closing time
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, 0, width, height);

  // Half closed metal shutter at top
  ctx.fillStyle = '#475569';
  ctx.fillRect(40, 200, width - 80, 120);
  for (let sy = 210; sy < 320; sy += 18) {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(40, sy);
    ctx.lineTo(width - 40, sy);
    ctx.stroke();
  }

  // Grocery wooden shelves with jars of spices, pulses
  ctx.fillStyle = '#78350f';
  ctx.fillRect(50, 320, width - 100, 380);
  for (let r = 0; r < 4; r++) {
    const shelfY = 350 + r * 85;
    ctx.fillStyle = '#92400e';
    ctx.fillRect(50, shelfY, width - 100, 14);

    // Jars on shelf
    for (let c = 0; c < 7; c++) {
      const jx = 85 + c * 82;
      const jarColors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6'];
      ctx.fillStyle = jarColors[(r + c) % jarColors.length];
      ctx.beginPath();
      ctx.roundRect(jx, shelfY - 48, 44, 46, 6);
      ctx.fill();
      // Lid
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(jx + 6, shelfY - 56, 32, 8);
    }
  }

  // Counter
  ctx.fillStyle = '#451a03';
  ctx.fillRect(40, 780, width - 80, 40);

  // Characters: Son (green kurta) and Father (glasses)
  const sonX = 220;
  const fatherX = 520;
  const sonY = 940;
  const fatherY = 940;

  const localTime = time - 81.73;
  const sonPose = localTime % 40 < 20 ? 'curious' : 'idle';
  drawYoungSon(ctx, sonX, sonY, 1.35, sonPose, { shirtColor: '#15803d' });
  drawElderFather(ctx, fatherX, fatherY, 1.35, 'idle');

  // Alternating Speech Bubbles based on story progression
  const phase = Math.floor(localTime / 32) % 4;

  if (phase === 0) {
    drawSpeechBubble(
      ctx,
      '“আব্বা, সারাদিন প্রতি বস্তায় লাভ করলাম... তবু রাতে পকেট খালি কেন?”',
      sonX,
      sonY - 145,
      { speaker: 'ছেলে', speakerColor: '#15803d', bubbleX: 280 }
    );
  } else if (phase === 1) {
    drawSpeechBubble(
      ctx,
      '“লাভের টাকা তো ক্যাশে ঢোকেনি বাবা, সব তো বাকির খাতায় আর অতিরিক্ত খরচে আটকে আছে!”',
      fatherX,
      fatherY - 145,
      { speaker: 'বাবা', speakerColor: '#475569', bubbleX: 440 }
    );
  } else if (phase === 2) {
    drawSpeechBubble(
      ctx,
      '“তাহলে কি বেশি বিক্রি করলেই লাভ হয় না? আমরা ভুল কোথায় করছি?”',
      sonX,
      sonY - 145,
      { speaker: 'ছেলে', speakerColor: '#15803d', bubbleX: 280 }
    );
  } else {
    drawSpeechBubble(
      ctx,
      '“ব্যবসার মূল চাবিকাঠি হলো ‘ক্যাশ ফ্লো’। খাতুনগঞ্জের মজিদ চাচার কাছ থেকে এটা শেখো।”',
      fatherX,
      fatherY - 145,
      { speaker: 'বাবা', speakerColor: '#475569', bubbleX: 440 }
    );
  }

  // Header Note Tag
  renderStickyNoteTag(ctx, 'এক রাতে, দোকান বন্ধের সময়', 'মুদি দোকান ও বাস্তব সংকট');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'হিসাবের খাতায় লাভ থাকলেও ড্রয়ারে টাকা নেই—নতুন ব্যবসায়ীদের সবচেয়ে বড় ফাঁদ!',
    width,
    height
  );
}

/**
 * Scene 4: Sonali Rice Mill in Monsoon Rain (211.47 - 276.40s)
 */
function renderRiceMillRain(ctx, time, width, height) {
  // Dark rainy sky
  const rainGrad = ctx.createLinearGradient(0, 0, 0, height);
  rainGrad.addColorStop(0, '#1e293b');
  rainGrad.addColorStop(0.5, '#334155');
  rainGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = rainGrad;
  ctx.fillRect(0, 0, width, height);

  // Mill building outline
  ctx.fillStyle = '#1e1b18';
  ctx.fillRect(60, 360, width - 120, 420);
  // Mill chimney
  ctx.fillStyle = '#292524';
  ctx.fillRect(100, 240, 50, 120);
  // Smoke
  ctx.fillStyle = 'rgba(203, 213, 225, 0.2)';
  ctx.beginPath();
  ctx.arc(125, 220 - (time * 10) % 60, 25, 0, Math.PI * 2);
  ctx.fill();

  // Mill Signboard
  ctx.fillStyle = '#065f46';
  ctx.fillRect(120, 390, width - 240, 55);
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 2;
  ctx.strokeRect(120, 390, width - 240, 55);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('সোনালী অটো রাইস মিল', width / 2, 426);

  // Stacked wet sacks inside covered warehouse
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5 - r; c++) {
      drawSingleJuteSack(ctx, 160 + c * 52 + r * 22, 720 - r * 40, 0.85, 'ধান');
    }
  }

  // Worried Rice Mill Owner clutching head
  drawYoungSon(ctx, 480, 880, 1.35, 'shocked', { shirtColor: '#b45309' });

  // Rain animation (diagonal streaks)
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
  ctx.lineWidth = 1.5;
  const rainOffset = (time * 700) % 800;
  for (let i = 0; i < 90; i++) {
    const rx = (i * 37) % width;
    const ry = ((i * 59) + rainOffset) % height;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 28);
    ctx.stroke();
  }

  // Water splashes on ground
  for (let j = 0; j < 15; j++) {
    const wx = (j * 53 + time * 40) % width;
    const wy = 880 + (j % 5) * 20;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.ellipse(wx, wy, 12, 4, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Speech bubble above Mill Owner
  drawSpeechBubble(
    ctx,
    '“টানা বৃষ্টিতে মিল বন্ধ, চালের ট্রাক বের হচ্ছে না... অথচ বিদ্যুৎ বিল আর মজুরি ঠিকই চলছে!”',
    480,
    880 - 150,
    { speaker: 'চালকল মালিক', speakerColor: '#b45309', bubbleX: 380 }
  );

  // Red Stamp: Overhead Cost Trap
  renderRedCircularStamp(ctx, 'খরচ চলছে...\nআয় শূন্য!', 140, 560, 52);

  // Header Title
  renderHeaderCard(ctx, 'ওভারহেড কস্টের ফাঁদ', 'উৎপাদন বন্ধ থাকলেও খরচ কখনো থামে না');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'মাল বিক্রি আটকে গেলে ফিক্সড খরচ পুরো ব্যবসাকে দেউলিয়া করে দিতে পারে...',
    width,
    height
  );
}

/**
 * Scene 5: Chalkboard - Volume vs Margin & Anxiety Trap (276.40 - 414.67s)
 */
function renderVolumeMarginChalkboard(ctx, time, width, height) {
  // Green Chalkboard Background
  renderChalkboardBase(ctx, width, height, '#064e3b', '#022c22');

  // Floating gold coins rotation
  renderFloatingCoins(ctx, time, width, height);

  // Comparison Cards
  // Card 1: Retail credit trap
  renderModernCard(ctx, 60, 280, width - 120, 125, {
    bgColor: '#fef3c7',
    borderColor: '#f59e0b',
    icon: '🛍️',
    title: '১০ বস্তা • বাকিতে / অনির্দিষ্ট সময়',
    subtitle: 'মার্জিন বেশি, কিন্তু টাকা আটকে থাকার ঝুঁকি চরম!'
  });

  // Card 2: Wholesale cash power
  renderModernCard(ctx, 60, 440, width - 120, 125, {
    bgColor: '#ecfdf5',
    borderColor: '#10b981',
    icon: '🚚',
    title: 'বিশাল পরিমাণ • নিশ্চিত নগদ ক্যাশ',
    subtitle: 'মার্জিন কম হলেও কোনো দুশ্চিন্তা নেই, টাকা হাতে!'
  });

  // Highlighted Quote Banner
  renderPaperQuoteBanner(ctx, '“যে দুশ্চিন্তা দূর করে, সে বাজারে সেরা দাম পায়”', 60, 610, width - 120, 56);

  // Red Stamp: Anxiety Medicine
  renderRedCircularStamp(ctx, 'দুশ্চিন্তার\nওষুধ', 580, 240, 48);

  // Presenter / Young Son pointing up
  drawYoungSon(ctx, 520, 920, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

  // Speech bubble above presenter
  drawSpeechBubble(
    ctx,
    '“পাইকাররা ক্যাশ টাকায় একবারে সব মাল তুলে মিলারের দুশ্চিন্তা দূর করে—তাই তারা সবচেয়ে কমে কেনে!”',
    520,
    920 - 150,
    { speaker: 'বিশ্লেষণ', speakerColor: '#047857', bubbleX: 360 }
  );

  // Header Title
  renderHeaderCard(ctx, 'প্রশ্ন: একবারে কত কামালেন? ✕', 'ভল্যুম বনাম মার্জিনের গভীর সমীকরণ');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'নগদ টাকার শক্তি: মিলার বা আমদানিকারক নিশ্চিত ক্যাশ পেলে সামান্য লাভেও পণ্য ছেড়ে দেয়!',
    width,
    height
  );
}

/**
 * Scene 6: Sakib Super Shop & Bad Debt Crisis (414.67 - 536.03s)
 */
function renderSakibSuperShopCrisis(ctx, time, width, height) {
  // Clean supermarket interior
  const shopGrad = ctx.createLinearGradient(0, 0, 0, height);
  shopGrad.addColorStop(0, '#f8fafc');
  shopGrad.addColorStop(0.6, '#e2e8f0');
  shopGrad.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = shopGrad;
  ctx.fillRect(0, 0, width, height);

  // Store header banner
  ctx.fillStyle = '#047857';
  ctx.fillRect(0, 140, width, 65);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('সাকিব সুপারশপ • মডার্ন রিটেইল', width / 2, 184);

  // Supermarket shelves filled with colorful boxes
  renderModernStoreShelves(ctx, 50, 250, width - 100, 320);

  // Smartphone showing alarming message on left
  const phoneX = 140;
  const phoneY = 700;
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(phoneX - 80, phoneY - 140, 160, 280, 24);
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Screen
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(phoneX - 72, phoneY - 120, 144, 240, 12);
  ctx.fill();

  // Notification Card
  ctx.fillStyle = '#fee2e2';
  ctx.beginPath();
  ctx.roundRect(phoneX - 66, phoneY - 80, 132, 120, 8);
  ctx.fill();
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 13px "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('🚨 খারাপ খবর', phoneX - 58, phoneY - 58);
  ctx.fillStyle = '#1e293b';
  ctx.font = '11px "Nirmala UI", sans-serif';
  ctx.fillText('সবচেয়ে বড় কাস্টমার', phoneX - 58, phoneY - 38);
  ctx.fillText('দোকান বন্ধ করে উধাও!', phoneX - 58, phoneY - 20);

  // Big Debt Pill
  ctx.fillStyle = '#fff1f2';
  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(phoneX - 64, phoneY + 5, 128, 28, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#be123c';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('- ৳ ১৮,০০,০০০', phoneX, phoneY + 24);

  // Sakib in distress holding head
  drawYoungSon(ctx, 480, 880, 1.35, 'shocked', { shirtColor: '#1d4ed8' });

  // Speech bubble above Sakib
  drawSpeechBubble(
    ctx,
    '“৩০% মার্জিন দেখে খুশি হয়েছিলাম... কিন্তু এসি, স্টাফের বেতন আর বাকির টাকাতেই সব শেষ!”',
    480,
    880 - 145,
    { speaker: 'ভাতিজা সাকিব', speakerColor: '#1d4ed8', bubbleX: 380 }
  );

  // Overhead calculation breakdown card
  renderModernCard(ctx, 270, 600, 390, 100, {
    bgColor: '#ffffff',
    borderColor: '#cbd5e1',
    icon: '📊',
    title: 'গ্রস মার্জিন: ৩০% -> নেট মার্জিন: ০%!',
    subtitle: 'দোকান ভাড়া + স্টাফ + বিদ্যুৎ + খেলাপি বাকি = পকেট শূন্য!'
  });

  // Header Title
  renderHeaderCard(ctx, 'সাকিব সুপারশপ: মার্জিনের মরীচিকা', 'রিটেইলের লুকানো খরচের বাস্তব চিত্র');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'বেশি মার্জিন মানেই বেশি লাভ নয়—অতিরিক্ত ফিক্সড কস্ট ও বাকি পুরো মূলধন খেয়ে ফেলে!',
    width,
    height
  );
}

/**
 * Scene 7: Majid Chacha's Ledger & Turnover Wheel (536.03 - 649.70s)
 */
function renderMajidChachaLedger(ctx, time, width, height) {
  // Wholesale shop interior (warm wood tones)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#292524');
  bgGrad.addColorStop(0.6, '#44403c');
  bgGrad.addColorStop(1, '#1c1917');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Sacks stacked on left and right
  renderWarehouseSackStack(ctx, 50, 720, 3, 4);
  renderWarehouseSackStack(ctx, 520, 720, 3, 4);

  // Central Turnover Wheel (টাকার চক্র)
  const wheelX = 360;
  const wheelY = 380;
  const wheelRadius = 110;
  const rotAngle = time * 0.8;

  ctx.save();
  ctx.translate(wheelX, wheelY);
  ctx.rotate(rotAngle);

  // Wheel rim
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(0, 0, wheelRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 5;
  ctx.stroke();

  // 4 Sectors
  const sectors = ['১০ দিন', 'মাল ঢোকে', 'বের হয়', 'আবার...'];
  for (let s = 0; s < 4; s++) {
    const a1 = s * (Math.PI / 2);
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a1) * wheelRadius, Math.sin(a1) * wheelRadius);
    ctx.stroke();
  }

  // Center hub
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('চক্র', 0, 2);

  ctx.restore();

  // Floating formula cards
  renderModernCard(ctx, 80, 520, 240, 80, {
    bgColor: '#ffffff',
    borderColor: '#e2e8f0',
    title: 'প্রতিবারে লাভ: ১.৫%',
    subtitle: 'খুব সামান্য মার্জিন'
  });

  renderModernCard(ctx, 400, 520, 240, 80, {
    bgColor: '#ffffff',
    borderColor: '#e2e8f0',
    title: 'বছরে পুঁজি ঘোরে: ৩৬ বার',
    subtitle: '১০ দিনে একবার চক্র!'
  });

  // Big Total Result Card
  renderModernCard(ctx, 160, 620, 400, 95, {
    bgColor: '#ecfdf5',
    borderColor: '#059669',
    icon: '💰',
    title: '৩৬ × ১.৫% = বছরে ৫৪% লাভ!',
    subtitle: 'ধীর কিন্তু পাহাড়ের মতো শক্ত ও নিরাপদ মূলধন বৃদ্ধি'
  });

  // Majid Chacha raising hand
  drawKhatunganjChacha(ctx, 360, 930, 1.4, 'raise_hand');

  // Speech bubble above Chacha
  drawSpeechBubble(
    ctx,
    '“বাবা, লাভ পাতলা হোক সমস্যা নেই—টাকার চাকা যেন বছরে ৩৬ বার ঘোরে!”',
    360,
    930 - 155,
    { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 360 }
  );

  // Header Title
  renderHeaderCard(ctx, 'মজিদ চাচার খাতা: চক্রের ম্যাজিক', 'পুঁজি কত দ্রুত ঘোরে, সেটাই নির্ধারণ করে বিজয়');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'কম লাভে দ্রুত পণ্য বেচে পুঁজি ঘুরিয়ে নেওয়াই হলো খাতুনগঞ্জের শতবর্ষের বিজয়ী ফর্মুলা!',
    width,
    height
  );
}

/**
 * Scene 8: The Deep Cash Cycle & Strict Credit Rules (649.70 - 784.60s)
 */
function renderCashCycleStrictRules(ctx, time, width, height) {
  // Maroon Board Backdrop
  renderChalkboardBase(ctx, width, height, '#450a0a', '#1c0505');

  // Floating Coins
  renderFloatingCoins(ctx, time, width, height);

  // 3 Strict Discipline Rules Cards
  renderModernCard(ctx, 60, 270, width - 120, 85, {
    bgColor: '#ffffff',
    borderColor: '#ef4444',
    icon: '১',
    title: '১ বার কথা না রাখলে -> বাকির সীমা অর্ধেকে নামবে',
    subtitle: 'কোনো অজুহাত বা খাতির নেই'
  });

  renderModernCard(ctx, 60, 375, width - 120, 85, {
    bgColor: '#ffffff',
    borderColor: '#dc2626',
    icon: '২',
    title: '২ বার কথা না রাখলে -> সারা জীবনের জন্য শুধু নগদ!',
    subtitle: 'আর এক টাকারও বাকি পণ্য নয়'
  });

  renderModernCard(ctx, 60, 480, width - 120, 85, {
    bgColor: '#fff7ed',
    borderColor: '#ea580c',
    icon: '৩',
    title: 'সম্পর্ক এক জিনিস, কিন্তু ব্যবসার হিসাব আরেক জিনিস!',
    subtitle: 'ব্যবসায় শৃঙ্খলাই সবচেয়ে বড় পুঁজি'
  });

  // Red Stamp: Thin Margin = Zero Tolerance for Errors
  renderRedCircularStamp(ctx, 'মার্জিন পাতলা\nভুলের জায়গা\nনেই!', 560, 600, 52);

  // Majid Chacha and Presenter side by side
  drawKhatunganjChacha(ctx, 220, 930, 1.35, 'idle');
  drawYoungSon(ctx, 500, 930, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

  // Speech bubble
  drawSpeechBubble(
    ctx,
    '“তর্ক নেই, রাগারাগি নেই—নিয়ম না মানলে খাতুনগঞ্জে পরের দিন থেকে কেউ বাকিতে এক বস্তা চালও দেবে না!”',
    220,
    930 - 150,
    { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 350 }
  );

  // Header Title
  renderHeaderCard(ctx, 'সবচেয়ে কড়া নিয়ম: বাকির শৃঙ্খলা', 'বিশ্বাস ভাঙলে ব্যবসা চিরতরে শেষ');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'খাতুনগঞ্জে কারো চেক বা কথা বাউন্স করলে পুরো মোকামে তা মুহূর্তেই ছড়িয়ে যায়!',
    width,
    height
  );
}

/**
 * Scene 9: Crisis & Discipline: Flood at Khatunganj (784.60 - 902.27s)
 */
function renderKhatunganjFloodCrisis(ctx, time, width, height) {
  // Dark stormy sky
  const stormGrad = ctx.createLinearGradient(0, 0, 0, height);
  stormGrad.addColorStop(0, '#1e293b');
  stormGrad.addColorStop(0.5, '#0f172a');
  stormGrad.addColorStop(1, '#172554');
  ctx.fillStyle = stormGrad;
  ctx.fillRect(0, 0, width, height);

  // Closed Warehouses with "বন্ধ" tags
  const warehouseY = 320;
  for (let w = 0; w < 5; w++) {
    const wx = 30 + w * 135;
    // Shutter
    ctx.fillStyle = '#334155';
    ctx.fillRect(wx, warehouseY, 120, 260);
    // Closed tag
    ctx.fillStyle = '#fee2e2';
    ctx.fillRect(wx + 30, warehouseY + 40, 60, 28);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(wx + 30, warehouseY + 40, 60, 28);
    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 15px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('বন্ধ', wx + 60, warehouseY + 60);
  }

  // Heavy Flood Water at Bottom
  const waterY = 560;
  const waterGrad = ctx.createLinearGradient(0, waterY, 0, height);
  waterGrad.addColorStop(0, '#1e3a8a');
  waterGrad.addColorStop(0.4, '#172554');
  waterGrad.addColorStop(1, '#020617');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, waterY, width, height - waterY);

  // Water waves animation
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.4)';
  ctx.lineWidth = 2.5;
  for (let wy = waterY + 30; wy < height - 120; wy += 45) {
    ctx.beginPath();
    for (let x = 0; x <= width; x += 30) {
      const y = wy + Math.sin(x * 0.03 + time * 3 + wy) * 6;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Rain falling
  ctx.strokeStyle = 'rgba(191, 219, 254, 0.6)';
  ctx.lineWidth = 2;
  const rainOffset = (time * 800) % 900;
  for (let i = 0; i < 110; i++) {
    const rx = (i * 31) % width;
    const ry = ((i * 47) + rainOffset) % height;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 10, ry + 32);
    ctx.stroke();
  }

  // Warning Banner
  renderPaperQuoteBanner(ctx, '🌊 ভয়াবহ বন্যা: বাজার বন্ধ • গুদামে পানি', 50, 220, width - 100, 60);

  // Speech bubble
  drawSpeechBubble(
    ctx,
    '“জোয়ার আর বৃষ্টিতে পানি উঠলেও যাদের গুদাম উঁচুতে এবং অতিরিক্ত ঋণের বোঝা নেই, তারাই টিকে থাকে!”',
    width / 2,
    720,
    { speaker: 'বাস্তব শিক্ষা', speakerColor: '#0369a1', bubbleX: width / 2 }
  );

  // Header Title
  renderHeaderCard(ctx, 'প্রকৃতির পরীক্ষা: দুর্যোগ ও টিকে থাকা', 'ক্যাশ ফ্লো ঠিক থাকলে মহামারী বা বন্যায়ও মৃত্যু নেই');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'জোয়ারের পানি নেমে যাবে, কিন্তু অসতর্ক ব্যবসায়ীর জমে থাকা দেনা কখনো নামবে না...',
    width,
    height
  );
}

/**
 * Scene 10: 5 Golden Rules of Commodity Trading (902.27 - 1103.07s)
 */
function renderGoldenTradingRules(ctx, time, width, height) {
  // Rich deep brown chalkboard
  renderChalkboardBase(ctx, width, height, '#3f1f0a', '#1c0a02');

  // Floating gold coins
  renderFloatingCoins(ctx, time, width, height);

  // 5 Golden Rules Cards
  const rules = [
    { num: '১', title: 'দামের ওঠানামা -> অল্প অল্প কিনুন, দ্রুত বেচুন', sub: 'কখনোই অতিরিক্ত স্টক জমিয়ে ফাটকা খেলবেন না' },
    { num: '২', title: 'পণ্য নির্বাচন -> দ্রুত বিক্রি হয়, সহজে পচে না', sub: 'চাল, ডাল, চিনি, তেলের মতো অপরিহার্য নিত্যপণ্য' },
    { num: '৩', title: 'লো-কস্ট ওয়্যারহাউস -> ন্যূনতম দোকান ভাড়া', sub: 'চকচকে ডেকোরেশনের পেছনে অযথা টাকা নষ্ট করবেন না' },
    { num: '৪', title: 'নগদ বেচাকেনা ও বাকির কঠোর সীমা', sub: 'যে টাকা ঘরে এসেছে, শুধু সেটাই আপনার আসল মূলধন' },
    { num: '৫', title: 'দৈনিক পুঙ্খানুপুঙ্খ হিসাব ও শৃঙ্খলা', sub: 'প্রতিটি পাই-পয়সার দৈনিক অমিল রাতে মেলাতে হবে' }
  ];

  rules.forEach((r, idx) => {
    const cardY = 240 + idx * 105;
    renderModernCard(ctx, 50, cardY, width - 100, 92, {
      bgColor: '#ffffff',
      borderColor: '#ca8a04',
      icon: r.num,
      title: r.title,
      subtitle: r.sub
    });
  });

  // Presenter in brown kurta
  drawYoungSon(ctx, 560, 960, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

  // Speech bubble above presenter
  drawSpeechBubble(
    ctx,
    '“এই ৫টি সোনালী নিয়ম মেনে চললে কোনো পাইকারি বা খুচরা ব্যবসাই কখনো ডুববে না!”',
    560,
    960 - 150,
    { speaker: 'সোনালী নিয়ম', speakerColor: '#b45309', bubbleX: 380 }
  );

  // Header Title
  renderHeaderCard(ctx, '৫টি সোনালী নিয়ম: ব্যবসার আসল স্তম্ভ', 'খাতুনগঞ্জের অভিজ্ঞ সওদাগরদের শতবর্ষের রসদ');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'চমকদার ডেকোরেশন নয়, নিরেট শৃঙ্খলা ও নগদ টার্নওভারই যেকোনো সফল ব্যবসার মেরুদণ্ড!',
    width,
    height
  );
}

/**
 * Scene 11: Dawn 4 AM Interview & Conclusion (1103.07 - 1257.23s)
 */
function renderDawnInterviewConclusion(ctx, time, width, height) {
  // Dawn twilight sky (ভোরের আকাশ)
  const dawnGrad = ctx.createLinearGradient(0, 0, 0, height);
  dawnGrad.addColorStop(0, '#0f172a');
  dawnGrad.addColorStop(0.4, '#1e1b4b');
  dawnGrad.addColorStop(0.7, '#431407');
  dawnGrad.addColorStop(1, '#78350f');
  ctx.fillStyle = dawnGrad;
  ctx.fillRect(0, 0, width, height);

  // Street & warehouses
  ctx.fillStyle = '#1e1e24';
  ctx.fillRect(0, 720, width, height - 720);

  // Warehouses in background
  const names = ['মেসার্স রহমান ট্রেডার্স', 'মজিদ এন্টারপ্রাইজ'];
  names.forEach((name, idx) => {
    const wx = 60 + idx * 310;
    ctx.fillStyle = '#292524';
    ctx.fillRect(wx, 420, 280, 300);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(wx + 15, 470, 250, 240);
  });

  // Yellow cargo truck on right
  drawCargoTruck(ctx, 560, 780, 1.35, { cabColor: '#dc2626', bedColor: '#eab308' });

  // Sacks
  for (let i = 0; i < 3; i++) {
    drawSingleJuteSack(ctx, 380 + i * 44, 850, 0.85, 'চাল');
  }

  // Labourers in background
  drawLabourer(ctx, 480, 850, 1.15, { lungiColor: '#15803d', carryingSack: true });

  // Key Characters: Interviewer in yellow shirt, Majid Chacha, Father
  const interX = 420;
  const chachaX = 180;
  const fatherX = 70;

  drawYoungSon(ctx, interX, 900, 1.35, 'curious', { shirtColor: '#eab308', pantColor: '#1e3a8a' });
  drawKhatunganjChacha(ctx, chachaX, 890, 1.4, 'ledger');
  drawElderFather(ctx, fatherX, 905, 1.25, 'idle');

  // Alternating Interview Speech Bubbles
  const localTime = time - 1103.07;
  const isQuestion = Math.floor(localTime / 25) % 2 === 0;

  if (isQuestion) {
    drawSpeechBubble(
      ctx,
      '“চাচা, এত কোটি টাকার মালিক... এই বয়সেও আরাম না করে ভোর ৪টায় মোকামে কেন আসেন?”',
      interX,
      900 - 150,
      { speaker: 'সাক্ষাৎকার', speakerColor: '#ca8a04', bubbleX: 380 }
    );
  } else {
    drawSpeechBubble(
      ctx,
      '“বাবা, ব্যবসা শুধু টাকার জন্য না; এটা সততা, শৃঙ্খলা ও মানুষের সেবার জীবন!”',
      chachaX,
      890 - 155,
      { speaker: 'মজিদ চাচা, ৭০ ছুঁইছুঁই', speakerColor: '#b91c1c', bubbleX: 300 }
    );
  }

  // Final Summary Badge
  renderPaperQuoteBanner(ctx, '১ টাকা লাভ × লক্ষ কেজি = টেকসই ও নিরাপদ সাফল্য', 60, 220, width - 120, 56);

  // Header Title
  renderHeaderCard(ctx, 'ভোর ৪টা: ব্যবসার আসল মহত্ত্ব', 'অর্থের চেয়েও বড় সততা ও নিষ্ঠার শিক্ষা');

  // Bottom Narration
  renderNarrationSubtitle(
    ctx,
    'ব্যবসার মূল শক্তি কোনো গোপন জাদুতে নয়—প্রতিদিনের কঠোর সততা ও নিয়মিত ক্যাশ ফ্লোতেই লুকিয়ে থাকে!',
    width,
    height
  );
}

// ==================== REUSABLE CANVAS HELPER COMPONENTS ====================

function renderHeaderCard(ctx, title, subtitle) {
  ctx.save();
  const boxW = 640;
  const boxH = 92;
  const boxX = (720 - boxW) / 2;
  const boxY = 40;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 16);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = 'rgba(234, 179, 8, 0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Title text
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 26px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 360, boxY + 40);

  // Subtitle
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '16px "Nirmala UI", sans-serif';
  ctx.fillText(subtitle, 360, boxY + 70);
  ctx.restore();
}

function renderStickyNoteTag(ctx, tag, sub) {
  ctx.save();
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(50, 50, 320, 65, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 18px "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('🌙 ' + tag, 65, 82);

  ctx.fillStyle = '#78350f';
  ctx.font = '13px "Nirmala UI", sans-serif';
  ctx.fillText(sub, 65, 102);
  ctx.restore();
}

function renderPaperQuoteBanner(ctx, text, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#fffbeb';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#78350f';
  ctx.font = 'bold 20px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2);
  ctx.restore();
}

function renderRedCircularStamp(ctx, text, cx, cy, radius) {
  ctx.save();
  ctx.strokeStyle = '#dc2626';
  ctx.fillStyle = 'rgba(220, 38, 38, 0.12)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dotted inner circle
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Multiline stamp text
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 14px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = text.split('\n');
  const lh = 17;
  const startY = cy - ((lines.length - 1) * lh) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, startY + idx * lh);
  });
  ctx.restore();
}

function renderModernCard(ctx, x, y, w, h, opts = {}) {
  ctx.save();
  ctx.fillStyle = opts.bgColor || '#ffffff';
  ctx.strokeStyle = opts.borderColor || '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();

  let textLeft = x + 24;
  if (opts.icon) {
    ctx.fillStyle = '#ca8a04';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(opts.icon, x + 35, y + h / 2);
    textLeft = x + 65;
  }

  // Title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(opts.title || '', textLeft, y + 36);

  // Subtitle
  if (opts.subtitle) {
    ctx.fillStyle = '#475569';
    ctx.font = '15px "Nirmala UI", sans-serif';
    ctx.fillText(opts.subtitle, textLeft, y + 64);
  }
  ctx.restore();
}

function renderChalkboardBase(ctx, width, height, topColor, bottomColor) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, topColor);
  grad.addColorStop(1, bottomColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle chalk lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let y = 100; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

function renderFloatingCoins(ctx, time, width, height) {
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const cx = ((i * 97) + time * 15) % width;
    const cy = 200 + ((i * 123) % 700);
    const radius = 18;

    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#713f12';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('৳', cx, cy + 1);
  }
  ctx.restore();
}

function renderModernStoreShelves(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  const rows = 4;
  const cols = 5;
  const rowH = h / rows;
  const colW = w / cols;
  const boxColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  for (let r = 0; r < rows; r++) {
    const sy = y + (r + 1) * rowH;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x, sy - 8, w, 8);

    for (let c = 0; c < cols; c++) {
      const bx = x + c * colW + 10;
      ctx.fillStyle = boxColors[(r + c) % boxColors.length];
      ctx.beginPath();
      ctx.roundRect(bx, sy - 48, colW - 20, 40, 4);
      ctx.fill();
    }
  }
  ctx.restore();
}

function renderWarehouseSackStack(ctx, x, y, rows, cols) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - r; c++) {
      drawSingleJuteSack(ctx, x + c * 48 + r * 24, y - r * 36, 0.8, (r + c) % 2 === 0 ? 'চাল' : 'ডাল');
    }
  }
}

function renderSplitBackground(ctx, leftColor, rightColor, width, height) {
  ctx.fillStyle = leftColor;
  ctx.fillRect(0, 0, width / 2, height);
  ctx.fillStyle = rightColor;
  ctx.fillRect(width / 2, 0, width / 2, height);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2, 0);
  ctx.lineTo(width / 2, height);
  ctx.stroke();
}

function renderNarrationSubtitle(ctx, text, width, height) {
  ctx.save();
  ctx.font = 'bold 22px "Nirmala UI", "Hind Siliguri", sans-serif';
  ctx.textAlign = 'center';

  const metrics = ctx.measureText(text);
  const padX = 26;
  const padY = 14;
  const bw = Math.min(width - 40, metrics.width + padX * 2);
  const bh = 54;
  const bx = (width - bw) / 2;
  const by = height - 90;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 14);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#fef08a'; // soft luminous yellow
  ctx.fillText(text, width / 2, by + 34);
  ctx.restore();
}
