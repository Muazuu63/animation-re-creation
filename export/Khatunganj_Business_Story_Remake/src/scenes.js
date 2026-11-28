// Scene Director and Vector Renderer for Khatunganj Business Story Remake
// Canvas: 720x1280 (Vertical 9:16) @ 30 FPS
// Highly dynamic scene-by-scene animation with synchronized speech bubbles & captions

import {
  drawSpeechBubble,
  drawKhatunganjChacha,
  drawElderFather,
  drawYoungSon,
  drawSakib,
  drawLabourer,
  drawTeaVendor,
  drawCashDrawerEmpty,
  drawSingleJuteSack,
  drawCargoTruck
} from './characters.js';

export function renderScene(ctx, time, width = 720, height = 1280) {
  ctx.clearRect(0, 0, width, height);

  if (time < 46.43) {
    // 1. KHATUNGANJ NIGHT WHOLESALE MARKET & TEA VENDOR (0.0 to 46.43s)
    renderKhatunganjMarketWithTea(ctx, time, width, height);
  } else if (time < 81.73) {
    // 2. CHACHA & NEPHEW SAKIB: 1 TAKA PROFIT CONTRAST (46.43 to 81.73s)
    renderChachaSakibIntro(ctx, time, width, height);
  } else if (time < 211.47) {
    // 3. GROCERY SHOP AT NIGHT & EMPTY CASH DRAWER (81.73 to 211.47s)
    renderGroceryShopDynamic(ctx, time, width, height);
  } else if (time < 276.40) {
    // 4. SONALI RICE MILL IN MONSOON RAIN (211.47 to 276.40s)
    renderRiceMillRain(ctx, time, width, height);
  } else if (time < 414.67) {
    // 5. CHALKBOARD: VOLUME VS MARGIN & ANXIETY TRAP (276.40 to 414.67s)
    renderVolumeMarginDynamic(ctx, time, width, height);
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
    renderGoldenTradingRulesDynamic(ctx, time, width, height);
  } else {
    // 11. DAWN 4 AM INTERVIEW & CONCLUSION (1103.07 to 1257.23s)
    renderDawnInterviewConclusion(ctx, time, width, height);
  }
}

// ==================== DETAILED SCENE IMPLEMENTATIONS ====================

/**
 * Scene 1: Khatunganj Night Market & The Tea Vendor (0 - 46.43s)
 * Incorporates:
 * - 0 - 10s: Early dawn wholesale market, trucks rolling in
 * - 10 - 20s: Labourers unloading sacks
 * - 20 - 34s: Tea Vendor with steaming kettle selling hot tea
 * - 34 - 46.4s: Majid Chacha with red ledger & son questioning
 */
function renderKhatunganjMarketWithTea(ctx, time, width, height) {
  // Night sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#090d16');
  skyGrad.addColorStop(0.5, '#0f172a');
  skyGrad.addColorStop(0.7, '#1e293b');
  skyGrad.addColorStop(1, '#090d16');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Twinkling stars
  for (let i = 0; i < 40; i++) {
    const sx = (i * 137.5) % width;
    const sy = (i * 73.1) % 450;
    const alpha = 0.3 + 0.4 * Math.sin(time * 2 + i);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Row of Warehouses
  const warehouseY = 380;
  const warehouseW = 210;
  const names = ['মজিদ এন্টারপ্রাইজ', 'আল্লাহর দান স্টোর', 'ভাই ভাই ট্রেডিং', 'সোনালী ভান্ডার'];
  names.forEach((name, idx) => {
    const wx = 20 + idx * (warehouseW + 15) - ((time * 6) % 120);
    ctx.fillStyle = '#33271e';
    ctx.fillRect(wx, warehouseY, warehouseW, 360);

    ctx.fillStyle = '#1c1917';
    ctx.fillRect(wx + 10, warehouseY + 15, warehouseW - 20, 42);
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(wx + 10, warehouseY + 15, warehouseW - 20, 42);

    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 15px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(name, wx + warehouseW / 2, warehouseY + 41);

    // Shutter lines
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

    // Street lamp
    const lampX = wx + warehouseW / 2;
    const lampY = warehouseY - 30;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lampX, 0);
    ctx.lineTo(lampX, lampY);
    ctx.stroke();

    const glow = ctx.createRadialGradient(lampX, lampY + 10, 5, lampX, lampY + 10, 150);
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lampX, lampY + 10, 150, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(lampX, lampY + 10, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Street Asphalt
  const streetY = 740;
  ctx.fillStyle = '#1e1e24';
  ctx.fillRect(0, streetY, width, height - streetY);

  // Trucks
  const truckX = 560 - ((time * 8) % 100);
  drawCargoTruck(ctx, truckX, 790, 1.4, { cabColor: '#dc2626', bedColor: '#eab308' });

  // Stacked sacks
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4 - row; col++) {
      const sx = 280 + col * 48 + row * 24;
      const sy = 880 - row * 38;
      drawSingleJuteSack(ctx, sx, sy, 0.85, row % 2 === 0 ? 'চাল' : 'ডাল');
    }
  }

  // Labourers
  const labBob = Math.sin(time * 6) * 3;
  drawLabourer(ctx, 480, 890 + labBob, 1.25, { lungiColor: '#15803d', carryingSack: true });

  // Story Progression within Scene 1:
  if (time < 18.0) {
    // Phase A: The Busy Wholesale Market
    drawElderFather(ctx, 110, 895, 1.25, 'idle');
    drawLabourer(ctx, 620, 900 - labBob, 1.2, { lungiColor: '#b91c1c', carryingSack: false });

    renderStickyNoteTag(ctx, 'ভোর ৪টা • চট্টগ্রাম তখনো ঘুমন্ত', 'খাতুনগঞ্জ: ঘুম বলে কিছু নেই');

    if (time > 4.0) {
      drawSpeechBubble(
        ctx,
        '“ভোর ৪টায় ট্রাক পৌঁছাবে, দ্রুত বস্তা খালাস করো!”',
        480,
        890 - 150,
        { speaker: 'কুলি সর্দার', speakerColor: '#15803d', bubbleX: 420 }
      );
    }

    renderNarrationSubtitle(
      ctx,
      'চট্টগ্রামের খাতুনগঞ্জ: ভোর ৪টা থেকেই শুরু হয় শত শত ট্রাক থেকে মাল খালাসের তোড়জোড়...',
      width,
      height
    );
  } else if (time < 33.0) {
    // Phase B: The Tea Vendor (চা ওয়ালা) with Kettle!
    // Tea vendor serving hot tea to the elder father and labourers
    drawTeaVendor(ctx, 240, 885, 1.35, { time: time });
    drawElderFather(ctx, 420, 895, 1.25, 'idle');
    drawLabourer(ctx, 110, 895, 1.2, { lungiColor: '#ca8a04', carryingSack: false });

    renderStickyNoteTag(ctx, 'কেটলি হাতে চা ওয়ালা', 'হাড় কাঁপানো ভোরে ধোঁয়া ওঠা লাল চা');

    drawSpeechBubble(
      ctx,
      '“গরম চা! কড়া আদা-এলাচ চা! এক কাপেই ঘুম শেষ!”',
      240,
      885 - 150,
      { speaker: 'চা ওয়ালা', speakerColor: '#0284c7', bubbleX: 270 }
    );

    renderNarrationSubtitle(
      ctx,
      'হাড় কাঁপানো ভোরে কেটলি হাতে চা ওয়ালা এক কাপ গরম চায়ে শ্রমিক ও ব্যবসায়ীদের চাঙা রাখছে!',
      width,
      height
    );
  } else {
    // Phase C: Majid Chacha with Red Ledger & 1 Taka profit
    drawKhatunganjChacha(ctx, 200, 885, 1.4, 'ledger');
    drawYoungSon(ctx, 360, 895, 1.35, 'curious', { shirtColor: '#dc2626' });

    renderStickyNoteTag(ctx, 'মজিদ চাচা • লাল খাতা', 'হিসাবের আসল রহস্য');

    drawSpeechBubble(
      ctx,
      '“কেজিতে লাভ মাত্র ১ টাকা... কিন্তু এই ১ টাকাই আমাদের কোটি টাকার চালিকাশক্তি!”',
      200,
      885 - 155,
      { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 280 }
    );

    renderNarrationSubtitle(
      ctx,
      'সাদা পাঞ্জাবি ও লাল শাল পরা মজিদ চাচা হিসাবের খাতা খুলে বললেন—কেজিতে লাভ মাত্র ১ টাকা!',
      width,
      height
    );
  }

  // Header Title
  renderHeaderCard(ctx, 'খাতুনগঞ্জ: ঘুম বলে কিছু নেই', 'দেশের বৃহত্তম পাইকারি মোকামের বাস্তব রহস্য');
}

/**
 * Scene 2: Chacha & Nephew Sakib - 1 Taka Profit Mystery (46.43 - 81.73s)
 */
function renderChachaSakibIntro(ctx, time, width, height) {
  renderSplitBackground(ctx, '#0f172a', '#1e293b', width, height);

  renderModernStoreShelves(ctx, 420, 320, 280, 480);
  renderWarehouseSackStack(ctx, 80, 680, 4, 3);

  drawSakib(ctx, 520, 880, 1.35, 'idle');
  drawKhatunganjChacha(ctx, 220, 880, 1.35, 'raise_hand');

  const localTime = time - 46.43;
  if (localTime < 17.0) {
    drawSpeechBubble(
      ctx,
      '“চাচা, কেজিতে মাত্র ১ টাকা লাভ? এত কম লাভে ব্যবসা বাঁচে কীভাবে?”',
      520,
      880 - 145,
      { speaker: 'ভাতিজা সাকিব', speakerColor: '#1d4ed8', bubbleX: 430 }
    );
    renderNarrationSubtitle(
      ctx,
      'সাকিব বিশ্বাস করতে পারছে না—এত বড় পাইকার অথচ প্রতি কেজিতে লাভ মাত্র ১ টাকা!',
      width,
      height
    );
  } else {
    drawSpeechBubble(
      ctx,
      '“বাবা, পাইকারিতে মার্জিন কম কিন্তু ভল্যুম বেশি। লাখ কেজিতে এই ১ টাকাই কোটি টাকার সম্পদ!”',
      220,
      880 - 150,
      { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 290 }
    );
    renderNarrationSubtitle(
      ctx,
      'মজিদ চাচা মুচকি হেসে বললেন—মার্জিন নয়, পণ্যের ভল্যুমই ব্যবসার আসল স্তম্ভ!',
      width,
      height
    );
  }

  renderHeaderCard(ctx, 'রহস্য ১: কেজিতে মাত্র ১ টাকা লাভ', 'রিটেইল বনাম হোলসেল মানসিকতা');
}

/**
 * Scene 3: Grocery Shop at Night & Empty Cash Drawer (81.73 - 211.47s)
 * Divided into 3 active sub-scenes:
 * 1. 81.73 - 120s: Chalkboard outline of story
 * 2. 120 - 165s: Grocery store 30 years ago, closing shutter
 * 3. 165 - 211.47s: Open empty cash drawer & Father explaining cash flow
 */
function renderGroceryShopDynamic(ctx, time, width, height) {
  const localTime = time - 81.73;

  if (localTime < 38.0) {
    // Sub-scene A: Chalkboard Outline (আজ যা বুঝবো)
    renderChalkboardBase(ctx, width, height, '#3f1f0a', '#1c0a02');
    renderFloatingCoins(ctx, time, width, height);

    renderModernCard(ctx, 50, 280, width - 100, 85, {
      bgColor: '#ffffff',
      borderColor: '#ef4444',
      icon: '❓',
      title: 'কম লাভে এত ধনী কীভাবে হওয়া সম্ভব?',
      subtitle: '১ টাকার মার্জিনের গোপন অলৌকিকতা'
    });

    renderModernCard(ctx, 50, 385, width - 100, 85, {
      bgColor: '#ffffff',
      borderColor: '#f59e0b',
      icon: '🔄',
      title: 'টাকার গতি বা টার্নওভারের চক্র কী?',
      subtitle: 'পুঁজির চাকা কত দ্রুত ঘোরে'
    });

    renderModernCard(ctx, 50, 490, width - 100, 85, {
      bgColor: '#ffffff',
      borderColor: '#dc2626',
      icon: '⚠️',
      title: 'বাকি কেন যেকোনো ব্যবসার সবচেয়ে বড় বিষ?',
      subtitle: 'খাতার লাভ আর পকেটের টাকার তফাৎ'
    });

    drawYoungSon(ctx, 540, 920, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

    drawSpeechBubble(
      ctx,
      '“আজ আমরা জানবো কীভাবে সামান্য ১ টাকা লাভ দিয়ে শত কোটি টাকার ব্যবসা গড়ে ওঠে!”',
      540,
      920 - 150,
      { speaker: 'বিশ্লেষণ', speakerColor: '#b45309', bubbleX: 360 }
    );

    renderHeaderCard(ctx, 'আজ যা বুঝবো: ব্যবসার মূল ভিত্তি', 'খাতুনগঞ্জের ৩টি গোপন সূত্র');

    renderNarrationSubtitle(
      ctx,
      'আজ আমরা বুঝবো কম লাভে এত ধনী কীভাবে হওয়া যায় এবং বাকি কেন ব্যবসার সবচেয়ে বড় বিষ!',
      width,
      height
    );
  } else if (localTime < 85.0) {
    // Sub-scene B: 30 years ago grocery shop at closing time
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(0, 0, width, height);

    // Half shutter
    ctx.fillStyle = '#475569';
    ctx.fillRect(40, 180, width - 80, 120);

    // Shelves with spice jars
    ctx.fillStyle = '#78350f';
    ctx.fillRect(50, 300, width - 100, 380);
    for (let r = 0; r < 4; r++) {
      const shelfY = 330 + r * 85;
      ctx.fillStyle = '#92400e';
      ctx.fillRect(50, shelfY, width - 100, 14);

      for (let c = 0; c < 7; c++) {
        const jx = 85 + c * 82;
        const jarColors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6'];
        ctx.fillStyle = jarColors[(r + c) % jarColors.length];
        ctx.beginPath();
        ctx.roundRect(jx, shelfY - 48, 44, 46, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(jx + 6, shelfY - 56, 32, 8);
      }
    }

    // Counter
    ctx.fillStyle = '#451a03';
    ctx.fillRect(40, 750, width - 80, 45);

    drawYoungSon(ctx, 220, 930, 1.35, 'curious', { shirtColor: '#15803d' });
    drawElderFather(ctx, 520, 930, 1.35, 'idle');

    renderStickyNoteTag(ctx, '৩০ বছর আগে • এক রাতে', 'মুদি দোকান বন্ধের সময়');

    drawSpeechBubble(
      ctx,
      '“আব্বা, সারাদিন প্রতিটি বস্তায় লাভ করলাম... তবু রাতে পকেট খালি কেন?”',
      220,
      930 - 150,
      { speaker: 'ছেলে', speakerColor: '#15803d', bubbleX: 280 }
    );

    renderHeaderCard(ctx, 'মুদি দোকান: খালি পকেটের রহস্য', 'খাতায় লাভ কিন্তু ড্রয়ার শূন্য');

    renderNarrationSubtitle(
      ctx,
      'দোকান বন্ধের সময় ছেলে বাবাকে জিজ্ঞেস করল—আব্বা, সারাদিন লাভ করলাম, তবু পকেট খালি কেন?',
      width,
      height
    );
  } else {
    // Sub-scene C: Open Empty Cash Drawer & Father's Advice
    ctx.fillStyle = '#1e1b18';
    ctx.fillRect(0, 0, width, height);

    // Large Empty Cash Drawer prominently in center
    drawCashDrawerEmpty(ctx, 360, 380, 2.1);

    // Father and Son on sides
    drawYoungSon(ctx, 160, 910, 1.35, 'shocked', { shirtColor: '#15803d' });
    drawElderFather(ctx, 540, 910, 1.35, 'idle');

    drawSpeechBubble(
      ctx,
      '“বাকি বিক্রি আর ক্যাশ টাকার পার্থক্য বুঝতে হবে। টাকা ঘরে না আসা পর্যন্ত কোনো লাভ নেই!”',
      540,
      910 - 150,
      { speaker: 'বাবা', speakerColor: '#475569', bubbleX: 430 }
    );

    renderHeaderCard(ctx, 'ক্যাশ ফ্লো বনাম বাকির ফাঁদ', 'ড্রয়ার শূন্য হলে খাতায় কোটি টাকা থাকলেও অর্থহীন');

    renderNarrationSubtitle(
      ctx,
      'বাবা বললেন—লাভের টাকা ক্যাশে আসেনি, সব বাকির খাতায় আর অতিরিক্ত খরচে আটকে আছে!',
      width,
      height
    );
  }
}

/**
 * Scene 4: Sonali Rice Mill in Monsoon Rain (211.47 - 276.40s)
 */
function renderRiceMillRain(ctx, time, width, height) {
  const rainGrad = ctx.createLinearGradient(0, 0, 0, height);
  rainGrad.addColorStop(0, '#1e293b');
  rainGrad.addColorStop(0.5, '#334155');
  rainGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = rainGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#1e1b18';
  ctx.fillRect(60, 360, width - 120, 420);
  ctx.fillStyle = '#292524';
  ctx.fillRect(100, 240, 50, 120);

  ctx.fillStyle = 'rgba(203, 213, 225, 0.2)';
  ctx.beginPath();
  ctx.arc(125, 220 - (time * 10) % 60, 25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#065f46';
  ctx.fillRect(120, 390, width - 240, 55);
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 2;
  ctx.strokeRect(120, 390, width - 240, 55);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('সোনালী অটো রাইস মিল', width / 2, 426);

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5 - r; c++) {
      drawSingleJuteSack(ctx, 160 + c * 52 + r * 22, 720 - r * 40, 0.85, 'ধান');
    }
  }

  drawYoungSon(ctx, 480, 880, 1.35, 'shocked', { shirtColor: '#b45309' });

  // Rain animation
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

  drawSpeechBubble(
    ctx,
    '“টানা বৃষ্টিতে মিল বন্ধ, চালের ট্রাক বের হচ্ছে না... অথচ বিদ্যুৎ বিল আর মজুরি ঠিকই চলছে!”',
    480,
    880 - 150,
    { speaker: 'চালকল মালিক', speakerColor: '#b45309', bubbleX: 380 }
  );

  renderRedCircularStamp(ctx, 'খরচ চলছে...\nআয় শূন্য!', 140, 560, 52);
  renderHeaderCard(ctx, 'ওভারহেড কস্টের ফাঁদ', 'উৎপাদন বন্ধ থাকলেও খরচ কখনো থামে না');

  renderNarrationSubtitle(
    ctx,
    'মাল বিক্রি আটকে গেলে ফিক্সড ওভারহেড খরচ পুরো চালকল ব্যবসাকে দেউলিয়া করে দিতে পারে!',
    width,
    height
  );
}

/**
 * Scene 5: Volume vs Margin Dynamic (276.40 - 414.67s)
 */
function renderVolumeMarginDynamic(ctx, time, width, height) {
  renderChalkboardBase(ctx, width, height, '#064e3b', '#022c22');
  renderFloatingCoins(ctx, time, width, height);

  renderModernCard(ctx, 60, 280, width - 120, 125, {
    bgColor: '#fef3c7',
    borderColor: '#f59e0b',
    icon: '🛍️',
    title: '১০ বস্তা • বাকিতে / অনির্দিষ্ট সময়',
    subtitle: 'মার্জিন বেশি, কিন্তু টাকা আটকে থাকার ঝুঁকি চরম!'
  });

  renderModernCard(ctx, 60, 440, width - 120, 125, {
    bgColor: '#ecfdf5',
    borderColor: '#10b981',
    icon: '🚚',
    title: 'বিশাল পরিমাণ • নিশ্চিত নগদ ক্যাশ',
    subtitle: 'মার্জিন কম হলেও কোনো দুশ্চিন্তা নেই, টাকা হাতে!'
  });

  renderPaperQuoteBanner(ctx, '“যে দুশ্চিন্তা দূর করে, সে বাজারে সেরা দাম পায়”', 60, 610, width - 120, 56);
  renderRedCircularStamp(ctx, 'দুশ্চিন্তার\nওষুধ', 580, 240, 48);

  drawYoungSon(ctx, 520, 920, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

  drawSpeechBubble(
    ctx,
    '“পাইকাররা ক্যাশ টাকায় একবারে সব মাল তুলে মিলারের দুশ্চিন্তা দূর করে—তাই তারা সবচেয়ে কমে কেনে!”',
    520,
    920 - 150,
    { speaker: 'বিশ্লেষণ', speakerColor: '#047857', bubbleX: 360 }
  );

  renderHeaderCard(ctx, 'প্রশ্ন: একবারে কত কামালেন? ✕', 'ভল্যুম বনাম মার্জিনের গভীর সমীকরণ');

  renderNarrationSubtitle(
    ctx,
    'নগদ টাকার শক্তি: নিশ্চিত ক্যাশ পেলে মিলার বা আমদানিকারক সামান্য লাভেও পণ্য ছেড়ে দেয়!',
    width,
    height
  );
}

/**
 * Scene 6: Sakib Super Shop Crisis (414.67 - 536.03s)
 */
function renderSakibSuperShopCrisis(ctx, time, width, height) {
  const shopGrad = ctx.createLinearGradient(0, 0, 0, height);
  shopGrad.addColorStop(0, '#f8fafc');
  shopGrad.addColorStop(0.6, '#e2e8f0');
  shopGrad.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = shopGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#047857';
  ctx.fillRect(0, 140, width, 65);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('সাকিব সুপারশপ • মডার্ন রিটেইল', width / 2, 184);

  renderModernStoreShelves(ctx, 50, 250, width - 100, 320);

  // Smartphone showing alarming message
  const phoneX = 140;
  const phoneY = 700;
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(phoneX - 80, phoneY - 140, 160, 280, 24);
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(phoneX - 72, phoneY - 120, 144, 240, 12);
  ctx.fill();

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
  ctx.fillText('বড় খদ্দের দোকান বন্ধ', phoneX - 58, phoneY - 38);
  ctx.fillText('করে মালিক উধাও!', phoneX - 58, phoneY - 20);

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

  drawYoungSon(ctx, 480, 880, 1.35, 'shocked', { shirtColor: '#1d4ed8' });

  drawSpeechBubble(
    ctx,
    '“৩০% মার্জিন দেখে খুশি হয়েছিলাম... কিন্তু এসি, স্টাফের বেতন আর বাকির টাকাতেই সব শেষ!”',
    480,
    880 - 145,
    { speaker: 'ভাতিজা সাকিব', speakerColor: '#1d4ed8', bubbleX: 380 }
  );

  renderModernCard(ctx, 270, 600, 390, 100, {
    bgColor: '#ffffff',
    borderColor: '#cbd5e1',
    icon: '📊',
    title: 'গ্রস মার্জিন: ৩০% -> নেট মার্জিন: ০%!',
    subtitle: 'দোকান ভাড়া + স্টাফ + বিদ্যুৎ + খেলাপি বাকি = পকেট শূন্য!'
  });

  renderHeaderCard(ctx, 'সাকিব সুপারশপ: মার্জিনের মরীচিকা', 'রিটেইলের লুকানো খরচের বাস্তব চিত্র');

  renderNarrationSubtitle(
    ctx,
    'বেশি মার্জিন মানেই বেশি লাভ নয়—অতিরিক্ত ফিক্সড কস্ট ও খেলাপি বাকি পুরো মূলধন শেষ করে দেয়!',
    width,
    height
  );
}

/**
 * Scene 7: Majid Chacha's Ledger & Turnover Wheel (536.03 - 649.70s)
 */
function renderMajidChachaLedger(ctx, time, width, height) {
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#292524');
  bgGrad.addColorStop(0.6, '#44403c');
  bgGrad.addColorStop(1, '#1c1917');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  renderWarehouseSackStack(ctx, 50, 720, 3, 4);
  renderWarehouseSackStack(ctx, 520, 720, 3, 4);

  // Turnover Wheel
  const wheelX = 360;
  const wheelY = 380;
  const wheelRadius = 110;
  const rotAngle = time * 0.8;

  ctx.save();
  ctx.translate(wheelX, wheelY);
  ctx.rotate(rotAngle);

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(0, 0, wheelRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 5;
  ctx.stroke();

  for (let s = 0; s < 4; s++) {
    const a1 = s * (Math.PI / 2);
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a1) * wheelRadius, Math.sin(a1) * wheelRadius);
    ctx.stroke();
  }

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

  renderModernCard(ctx, 160, 620, 400, 95, {
    bgColor: '#ecfdf5',
    borderColor: '#059669',
    icon: '💰',
    title: '৩৬ × ১.৫% = বছরে ৫৪% লাভ!',
    subtitle: 'ধীর কিন্তু পাহাড়ের মতো শক্ত ও নিরাপদ মূলধন বৃদ্ধি'
  });

  drawKhatunganjChacha(ctx, 360, 930, 1.4, 'raise_hand');

  drawSpeechBubble(
    ctx,
    '“বাবা, লাভ পাতলা হোক সমস্যা নেই—টাকার চাকা যেন বছরে ৩৬ বার ঘোরে!”',
    360,
    930 - 155,
    { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 360 }
  );

  renderHeaderCard(ctx, 'মজিদ চাচার খাতা: চক্রের ম্যাজিক', 'পুঁজি কত দ্রুত ঘোরে, সেটাই নির্ধারণ করে বিজয়');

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
  renderChalkboardBase(ctx, width, height, '#450a0a', '#1c0505');
  renderFloatingCoins(ctx, time, width, height);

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

  renderRedCircularStamp(ctx, 'মার্জিন পাতলা\nভুলের জায়গা\nনেই!', 560, 600, 52);

  drawKhatunganjChacha(ctx, 220, 930, 1.35, 'idle');
  drawYoungSon(ctx, 500, 930, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

  drawSpeechBubble(
    ctx,
    '“তর্ক নেই, রাগারাগি নেই—নিয়ম না মানলে খাতুনগঞ্জে পরের দিন থেকে কেউ বাকিতে এক বস্তা চালও দেবে না!”',
    220,
    930 - 150,
    { speaker: 'মজিদ চাচা', speakerColor: '#b91c1c', bubbleX: 350 }
  );

  renderHeaderCard(ctx, 'সবচেয়ে কড়া নিয়ম: বাকির শৃঙ্খলা', 'বিশ্বাস ভাঙলে ব্যবসা চিরতরে শেষ');

  renderNarrationSubtitle(
    ctx,
    'খাতুনগঞ্জে কারো চেক বা কথা বাউন্স করলে পুরো মোকামে তা মুহূর্তেই ছড়িয়ে পড়ে!',
    width,
    height
  );
}

/**
 * Scene 9: Flood at Khatunganj (784.60 - 902.27s)
 */
function renderKhatunganjFloodCrisis(ctx, time, width, height) {
  const stormGrad = ctx.createLinearGradient(0, 0, 0, height);
  stormGrad.addColorStop(0, '#1e293b');
  stormGrad.addColorStop(0.5, '#0f172a');
  stormGrad.addColorStop(1, '#172554');
  ctx.fillStyle = stormGrad;
  ctx.fillRect(0, 0, width, height);

  const warehouseY = 320;
  for (let w = 0; w < 5; w++) {
    const wx = 30 + w * 135;
    ctx.fillStyle = '#334155';
    ctx.fillRect(wx, warehouseY, 120, 260);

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

  const waterY = 560;
  const waterGrad = ctx.createLinearGradient(0, waterY, 0, height);
  waterGrad.addColorStop(0, '#1e3a8a');
  waterGrad.addColorStop(0.4, '#172554');
  waterGrad.addColorStop(1, '#020617');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, waterY, width, height - waterY);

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

  // Rain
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

  renderPaperQuoteBanner(ctx, '🌊 চাক্তাই খালের জোয়ার ও বন্যা: বাজার বন্ধ', 50, 220, width - 100, 60);

  drawSpeechBubble(
    ctx,
    '“জোয়ার আর বৃষ্টিতে পানি উঠলেও যাদের গুদাম উঁচুতে এবং অতিরিক্ত ঋণের বোঝা নেই, তারাই টিকে থাকে!”',
    width / 2,
    720,
    { speaker: 'বাস্তব শিক্ষা', speakerColor: '#0369a1', bubbleX: width / 2 }
  );

  renderHeaderCard(ctx, 'প্রকৃতির পরীক্ষা: দুর্যোগ ও টিকে থাকা', 'ক্যাশ ফ্লো ঠিক থাকলে মহামারী বা বন্যায়ও মৃত্যু নেই');

  renderNarrationSubtitle(
    ctx,
    'জোয়ারের পানি নেমে যাবে, কিন্তু অসতর্ক ব্যবসায়ীর জমে থাকা দেনা কখনো নামবে না...',
    width,
    height
  );
}

/**
 * Scene 10: 5 Golden Rules Dynamic (902.27 - 1103.07s)
 */
function renderGoldenTradingRulesDynamic(ctx, time, width, height) {
  renderChalkboardBase(ctx, width, height, '#3f1f0a', '#1c0a02');
  renderFloatingCoins(ctx, time, width, height);

  const localTime = time - 902.27;
  // Progressively reveal rules
  const activeCount = Math.min(5, Math.floor(localTime / 38) + 1);

  const rules = [
    { num: '১', title: 'দামের ওঠানামা -> অল্প অল্প কিনুন, দ্রুত বেচুন', sub: 'কখনোই অতিরিক্ত স্টক জমিয়ে ফাটকা খেলবেন না' },
    { num: '২', title: 'পণ্য নির্বাচন -> দ্রুত বিক্রি হয়, সহজে পচে না', sub: 'চাল, ডাল, চিনি, তেলের মতো অপরিহার্য নিত্যপণ্য' },
    { num: '৩', title: 'লো-কস্ট ওয়্যারহাউস -> ন্যূনতম দোকান ভাড়া', sub: 'চকচকে ডেকোরেশনের পেছনে অযথা টাকা নষ্ট করবেন না' },
    { num: '৪', title: 'নগদ বেচাকেনা ও বাকির কঠোর সীমা', sub: 'যে টাকা ঘরে এসেছে, শুধু সেটাই আপনার আসল মূলধন' },
    { num: '৫', title: 'দৈনিক পুঙ্খানুপুঙ্খ হিসাব ও শৃঙ্খলা', sub: 'প্রতিটি পাই-পয়সার দৈনিক অমিল রাতে মেলাতে হবে' }
  ];

  for (let idx = 0; idx < activeCount; idx++) {
    const r = rules[idx];
    const cardY = 240 + idx * 105;
    renderModernCard(ctx, 50, cardY, width - 100, 92, {
      bgColor: '#ffffff',
      borderColor: '#ca8a04',
      icon: r.num,
      title: r.title,
      subtitle: r.sub
    });
  }

  drawYoungSon(ctx, 560, 960, 1.35, 'presenting', { shirtColor: '#854d0e', redSash: true });

  drawSpeechBubble(
    ctx,
    '“এই ৫টি সোনালী নিয়ম মেনে চললে কোনো পাইকারি বা খুচরা ব্যবসাই কখনো ডুববে না!”',
    560,
    960 - 150,
    { speaker: 'সোনালী নিয়ম', speakerColor: '#b45309', bubbleX: 380 }
  );

  renderHeaderCard(ctx, '৫টি সোনালী নিয়ম: ব্যবসার আসল স্তম্ভ', 'খাতুনগঞ্জের অভিজ্ঞ সওদাগরদের শতবর্ষের রসদ');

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
  const dawnGrad = ctx.createLinearGradient(0, 0, 0, height);
  dawnGrad.addColorStop(0, '#0f172a');
  dawnGrad.addColorStop(0.4, '#1e1b4b');
  dawnGrad.addColorStop(0.7, '#431407');
  dawnGrad.addColorStop(1, '#78350f');
  ctx.fillStyle = dawnGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#1e1e24';
  ctx.fillRect(0, 720, width, height - 720);

  const names = ['মেসার্স রহমান ট্রেডার্স', 'মজিদ এন্টারপ্রাইজ'];
  names.forEach((name, idx) => {
    const wx = 60 + idx * 310;
    ctx.fillStyle = '#292524';
    ctx.fillRect(wx, 420, 280, 300);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(wx + 15, 470, 250, 240);
  });

  drawCargoTruck(ctx, 560, 780, 1.35, { cabColor: '#dc2626', bedColor: '#eab308' });

  for (let i = 0; i < 3; i++) {
    drawSingleJuteSack(ctx, 380 + i * 44, 850, 0.85, 'চাল');
  }

  drawLabourer(ctx, 480, 850, 1.15, { lungiColor: '#15803d', carryingSack: true });

  const interX = 420;
  const chachaX = 180;
  const fatherX = 70;

  drawYoungSon(ctx, interX, 900, 1.35, 'curious', { shirtColor: '#eab308', pantColor: '#1e3a8a' });
  drawKhatunganjChacha(ctx, chachaX, 890, 1.4, 'ledger');
  drawElderFather(ctx, fatherX, 905, 1.25, 'idle');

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

  renderPaperQuoteBanner(ctx, '১ টাকা লাভ × লক্ষ কেজি = টেকসই ও নিরাপদ সাফল্য', 60, 220, width - 120, 56);
  renderHeaderCard(ctx, 'ভোর ৪টা: ব্যবসার আসল মহত্ত্ব', 'অর্থের চেয়েও বড় সততা ও নিষ্ঠার শিক্ষা');

  renderNarrationSubtitle(
    ctx,
    'ব্যবসার মূল শক্তি কোনো গোপন জাদুতে নয়—প্রতিদিনের কঠোর সততা ও নিয়মিত ক্যাশ ফ্লোতেই লুকিয়ে থাকে!',
    width,
    height
  );
}

// ==================== REUSABLE CANVAS HELPER COMPONENTS ====================

/**
 * High-Visibility Narration Subtitle Box
 * Centered EXACTLY in the Red Box area indicated by user (Y = 1050 - 1120)
 * Completely safe above video player scrubber, progress bars & timecodes!
 */
function renderNarrationSubtitle(ctx, text, width, height) {
  ctx.save();
  const fontSize = 23;
  ctx.font = `bold ${fontSize}px "Nirmala UI", "Hind Siliguri", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Wrap text if wider than 640px
  const maxW = 630;
  const words = text.split(' ');
  const lines = [];
  let curLine = '';

  for (let i = 0; i < words.length; i++) {
    const test = curLine ? `${curLine} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxW && curLine) {
      lines.push(curLine);
      curLine = words[i];
    } else {
      curLine = test;
    }
  }
  if (curLine) lines.push(curLine);

  let maxLineWidth = 0;
  lines.forEach(l => {
    const w = ctx.measureText(l).width;
    if (w > maxLineWidth) maxLineWidth = w;
  });

  const padX = 26;
  const padY = 14;
  const lineHeight = fontSize + 7;
  const boxW = Math.max(260, Math.min(width - 40, maxLineWidth + padX * 2));
  const boxH = lines.length * lineHeight + padY * 2;

  // USER INDICATED RED RECTANGLE LOCATION:
  // Centered at Y = 1085 (boxY = 1055, bottom = 1125, player controls are at 1190-1280)
  const boxX = (width - boxW) / 2;
  const boxY = 1055 - (lines.length > 1 ? 10 : 0);

  // Background Box
  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 14);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Luminous border
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)'; // Gold / yellow glow
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Text
  ctx.fillStyle = '#fef08a'; // Bright yellow
  const startY = boxY + padY + fontSize / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineHeight);
  });

  ctx.restore();
}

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

  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 26px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 360, boxY + 40);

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
  ctx.roundRect(50, 145, 320, 65, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 18px "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('🌙 ' + tag, 65, 175);

  ctx.fillStyle = '#78350f';
  ctx.font = '13px "Nirmala UI", sans-serif';
  ctx.fillText(sub, 65, 196);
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

  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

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

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(opts.title || '', textLeft, y + 36);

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
