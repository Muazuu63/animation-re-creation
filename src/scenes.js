// Scene definitions and background renderers
// Canvas size: 720 x 1280

function drawCityStreetScene(ctx, time, sceneProgress) {
  // --- SKY BACKGROUND ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 800);
  skyGrad.addColorStop(0, '#98C2DC');
  skyGrad.addColorStop(1, '#D8E8F2');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 720, 1280);

  // --- DISTANT CITY BUILDINGS ---
  // Left Yellow Building
  ctx.fillStyle = '#E5C065';
  ctx.fillRect(20, 100, 220, 680);
  // Windows
  ctx.fillStyle = '#4B7B9E';
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.fillRect(45 + c * 65, 120 + r * 90, 45, 65);
    }
  }

  // Middle Blue Tower
  ctx.fillStyle = '#7CA7C7';
  ctx.fillRect(260, 40, 200, 740);
  ctx.fillStyle = '#3F6785';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.fillRect(285 + c * 58, 60 + r * 85, 42, 60);
    }
  }

  // Right Tan Building
  ctx.fillStyle = '#D69E63';
  ctx.fillRect(480, 70, 200, 710);
  ctx.fillStyle = '#48718E';
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.fillRect(500 + c * 60, 90 + r * 90, 42, 60);
    }
  }

  // Far Right Reddish Building
  ctx.fillStyle = '#C77567';
  ctx.fillRect(690, 110, 150, 670);
  ctx.fillStyle = '#43586C';
  for (let r = 0; r < 7; r++) {
    ctx.fillRect(705, 130 + r * 90, 40, 60);
  }

  // Colorful shop fronts behind characters
  ctx.fillStyle = '#4D804B'; // Green shutter
  ctx.fillRect(20, 500, 210, 280);

  ctx.fillStyle = '#773575'; // Purple shop
  ctx.fillRect(250, 470, 240, 310);
  ctx.fillStyle = '#481947';
  ctx.fillRect(270, 500, 200, 280);

  ctx.fillStyle = '#B86F28'; // Orange shop
  ctx.fillRect(510, 500, 220, 280);

  // Big Green Tree behind Beggar
  ctx.fillStyle = '#3E8A54';
  ctx.beginPath();
  ctx.arc(600, 430, 130, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2C6A3D';
  ctx.beginPath();
  ctx.arc(680, 450, 110, 0, Math.PI * 2);
  ctx.fill();

  // --- SIDEWALK & ROAD ---
  // Sidewalk curb
  ctx.fillStyle = '#C7C2B4';
  ctx.fillRect(0, 730, 720, 80);
  ctx.fillStyle = '#8E8A81';
  ctx.fillRect(0, 730, 720, 8);

  // Asphalt Road
  ctx.fillStyle = '#2D2F34';
  ctx.fillRect(0, 810, 720, 470);

  // Road dashed lines
  ctx.fillStyle = '#6E727A';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(40 + i * 180, 1020, 110, 14);
  }

  // Characters
  const blink = (Math.sin(time * 3) > 0.95) ? 1 : 0;
  const talking = Math.max(0, Math.sin(time * 10));

  // Protagonist giving money
  drawProtagonist(ctx, {
    x: 230,
    y: 530,
    scale: 1.45,
    armAction: 'reach_right',
    talking: talking,
    blink: blink
  });

  // Beggar sitting on ground
  drawBeggar(ctx, {
    x: 550,
    y: 620,
    scale: 1.35,
    blink: (Math.sin(time * 2.5 + 1) > 0.95) ? 1 : 0,
    talking: 0.1
  });
}

function drawTeaStallScene(ctx, time, sceneProgress) {
  // Warm Cafe / Tea Stall background
  ctx.fillStyle = '#B48B57';
  ctx.fillRect(0, 0, 720, 1280);

  // Wooden Book / Canister Shelves
  const shelfColors = ['#D13838', '#2DAA83', '#D69336', '#2877B6', '#87409E', '#E0983A', '#2E9F6E'];
  for (let s = 0; s < 4; s++) {
    const shelfY = 80 + s * 170;
    // Shelf wood
    ctx.fillStyle = '#84572D';
    ctx.fillRect(0, shelfY + 80, 720, 20);

    // Items on shelf
    for (let c = 0; c < 7; c++) {
      const col = shelfColors[(s * 3 + c) % shelfColors.length];
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(30 + c * 98, shelfY, 75, 80, 6);
      ctx.fill();

      // Top label bar
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fillRect(38 + c * 98, shelfY + 12, 59, 14);
    }
  }

  // Counter
  ctx.fillStyle = '#483424';
  ctx.fillRect(0, 700, 720, 580);
  ctx.fillStyle = '#6E4E32';
  ctx.fillRect(0, 700, 720, 22);

  // Teacups with animated steam
  function drawCup(x, y) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(x - 18, y, 36, 30, 4);
    ctx.fill();
    // Handle
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + 20, y + 14, 8, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();

    // Steam wisps
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 2.5;
    const wave = Math.sin(time * 4 + x) * 5;
    ctx.beginPath();
    ctx.moveTo(x - 5, y - 5);
    ctx.quadraticCurveTo(x - 10 + wave, y - 30, x - 2, y - 50);
    ctx.moveTo(x + 6, y - 5);
    ctx.quadraticCurveTo(x + wave, y - 25, x + 8, y - 45);
    ctx.stroke();
  }

  drawCup(140, 740);
  drawCup(590, 740);

  // Characters:
  // Friend 1 on Left (Orange shirt, listening)
  ctx.save();
  ctx.translate(70, 530);
  ctx.fillStyle = '#C47731'; // orange kurta
  ctx.fillRect(-45, -20, 90, 220);
  // Head
  ctx.fillStyle = '#B6825E';
  ctx.beginPath();
  ctx.arc(0, -75, 45, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1A1818';
  ctx.fillRect(-20, -115, 40, 40); // spiky hair
  ctx.restore();

  // Friend 2 on Right (Green shirt, beard, listening)
  ctx.save();
  ctx.translate(650, 530);
  ctx.fillStyle = '#398C68'; // green kurta
  ctx.fillRect(-45, -20, 90, 220);
  ctx.fillStyle = '#B6825E';
  ctx.beginPath();
  ctx.arc(0, -75, 45, 0, Math.PI * 2);
  ctx.fill();
  // Beard
  ctx.fillStyle = '#1A1818';
  ctx.beginPath();
  ctx.arc(0, -55, 48, 0, Math.PI);
  ctx.fill();
  ctx.restore();

  // Protagonist in Center talking with hand gesture
  const talking = Math.max(0, Math.sin(time * 12));
  drawProtagonist(ctx, {
    x: 360,
    y: 540,
    scale: 1.55,
    talking: talking,
    armAction: 'idle',
    emotion: 'smile',
    blink: (Math.sin(time * 3.2) > 0.95) ? 1 : 0
  });

  // Animated gestured right arm on table
  ctx.save();
  ctx.translate(360, 540);
  ctx.scale(1.55, 1.55);
  ctx.fillStyle = '#4B87C3';
  ctx.fillRect(45, -18, 90, 24);
  ctx.fillStyle = '#E0A882';
  ctx.beginPath();
  ctx.roundRect(130, -15, 25, 20, 8);
  ctx.fill();
  ctx.restore();
}

function drawLivingRoomScene(ctx, time, sceneProgress) {
  // Living room wall
  ctx.fillStyle = '#BF9F7A';
  ctx.fillRect(0, 0, 720, 1280);

  // Modern Wall Light / Switch Box
  ctx.fillStyle = '#ECECEC';
  ctx.fillRect(520, 70, 150, 180);
  ctx.fillStyle = '#CC4030';
  ctx.fillRect(530, 80, 130, 40);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(595, 170, 35, 0, Math.PI * 2);
  ctx.fill();

  // Window on left
  ctx.fillStyle = '#3F352E';
  ctx.fillRect(40, 70, 110, 200);
  ctx.fillStyle = '#556E82';
  ctx.fillRect(46, 76, 45, 90);
  ctx.fillRect(99, 76, 45, 90);
  ctx.fillRect(46, 172, 45, 90);
  ctx.fillRect(99, 172, 45, 90);

  // Sofa / Armchair
  ctx.fillStyle = '#773528';
  // Sofa backrest
  ctx.beginPath();
  ctx.roundRect(180, 560, 480, 400, 30);
  ctx.fill();
  // Sofa armrest left
  ctx.fillStyle = '#5A251C';
  ctx.beginPath();
  ctx.roundRect(160, 580, 70, 360, 25);
  ctx.fill();

  // Floor
  ctx.fillStyle = '#261F1A';
  ctx.fillRect(0, 940, 720, 340);

  // Protagonist sitting on sofa holding smartphone
  drawProtagonist(ctx, {
    x: 440,
    y: 530,
    scale: 1.5,
    armAction: 'hold_phone',
    talking: (sceneProgress > 0.5) ? Math.max(0, Math.sin(time * 10)) : 0,
    blink: (Math.sin(time * 3.5) > 0.95) ? 1 : 0
  });

  // Helper Boy entering from left
  drawHelperBoy(ctx, {
    x: 80,
    y: 650,
    scale: 1.4,
    sad: true,
    talking: (sceneProgress < 0.5) ? Math.max(0, Math.sin(time * 9)) : 0,
    blink: (Math.sin(time * 2.8) > 0.95) ? 1 : 0
  });

  // Thought / Speech Bubble "বেতন?"
  if (sceneProgress < 0.6) {
    const bubbleAlpha = Math.min(1, sceneProgress * 4);
    ctx.save();
    ctx.globalAlpha = bubbleAlpha;
    ctx.translate(140, 210);

    // Thought bubble shapes (clean without text)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, 60, 0, Math.PI * 2);
    ctx.arc(-40, -10, 40, 0, Math.PI * 2);
    ctx.arc(40, -10, 40, 0, Math.PI * 2);
    ctx.arc(-25, -35, 35, 0, Math.PI * 2);
    ctx.arc(25, -35, 35, 0, Math.PI * 2);
    ctx.arc(0, -45, 35, 0, Math.PI * 2);
    ctx.fill();

    // Tail dots
    ctx.beginPath();
    ctx.arc(-40, 75, 14, 0, Math.PI * 2);
    ctx.arc(-60, 105, 8, 0, Math.PI * 2);
    ctx.fill();

    // Small coin icon inside bubble instead of text
    ctx.fillStyle = '#E5C052';
    ctx.beginPath();
    ctx.arc(0, -15, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#CFA534';
    ctx.beginPath();
    ctx.arc(0, -15, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawEveningGateScene(ctx, time, sceneProgress) {
  // Evening sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 700);
  skyGrad.addColorStop(0, '#534C68');
  skyGrad.addColorStop(1, '#8C7767');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 720, 1280);

  // Background apartment with lit windows
  ctx.fillStyle = '#D6B487';
  ctx.fillRect(80, 60, 560, 600);

  // Windows (some glowing warm yellow, some dark night blue)
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 4; c++) {
      const isLit = (r + c * 2) % 3 === 0;
      ctx.fillStyle = isLit ? '#F7DF65' : '#2C344D';
      ctx.fillRect(120 + c * 125, 100 + r * 105, 80, 75);
    }
  }

  // Street lamp warm glow
  const lampGlow = ctx.createRadialGradient(600, 200, 20, 600, 200, 180);
  lampGlow.addColorStop(0, 'rgba(255, 230, 130, 0.45)');
  lampGlow.addColorStop(1, 'rgba(255, 230, 130, 0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(400, 20, 400, 400);

  // Ground
  ctx.fillStyle = '#1D1E24';
  ctx.fillRect(0, 840, 720, 440);

  // Characters
  // Helper Boy standing sadly
  drawHelperBoy(ctx, {
    x: 480,
    y: 620,
    scale: 1.45,
    sad: true,
    talking: (sceneProgress < 0.5) ? Math.max(0, Math.sin(time * 9)) : 0,
    blink: (Math.sin(time * 3) > 0.95) ? 1 : 0
  });

  // Protagonist standing by gate handing 100 Taka
  drawProtagonist(ctx, {
    x: 210,
    y: 530,
    scale: 1.45,
    armAction: (sceneProgress > 0.5) ? 'reach_right' : 'idle',
    talking: (sceneProgress > 0.4) ? Math.max(0, Math.sin(time * 10)) : 0,
    blink: (Math.sin(time * 3.4) > 0.95) ? 1 : 0
  });

  // Iron Railing / Gate Bars in front
  ctx.fillStyle = '#1F2432';
  // Pillar
  ctx.fillRect(0, 440, 45, 450);
  ctx.fillRect(675, 440, 45, 450);

  // Horizontal rails
  ctx.fillRect(0, 480, 720, 18);
  ctx.fillRect(0, 830, 720, 22);

  // Vertical iron bars
  for (let b = 0; b < 16; b++) {
    ctx.fillRect(55 + b * 40, 480, 12, 360);
  }
}

function drawConceptualDiagramScene(ctx, time, sceneProgress) {
  // Deep navy starry night gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 1280);
  bg.addColorStop(0, '#161935');
  bg.addColorStop(0.5, '#24244D');
  bg.addColorStop(1, '#1A1832');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Subtle sparkling stars
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 25; i++) {
    const sx = (i * 123 + 45) % 720;
    const sy = (i * 267 + 89) % 1280;
    const pulse = Math.abs(Math.sin(time * 2 + i));
    ctx.globalAlpha = 0.3 + pulse * 0.7;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.8 + pulse * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Center subtle soft glow
  const centerGlow = ctx.createRadialGradient(360, 540, 30, 360, 540, 300);
  centerGlow.addColorStop(0, 'rgba(120, 110, 180, 0.25)');
  centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 200, 720, 700);

  // Helper Hand drawing helper
  function drawHandIcon(x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#B6825E';
    // Palm
    ctx.beginPath();
    ctx.roundRect(-25, 0, 50, 45, 12);
    ctx.fill();
    // 4 fingers
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.roundRect(-22 + f * 11, -38, 8, 42, 4);
      ctx.fill();
    }
    // Thumb
    ctx.beginPath();
    ctx.roundRect(-36, 10, 14, 25, 6);
    ctx.fill();
    ctx.restore();
  }

  // --- TOP SECTION: Charity Hand & Coin (clean without text) ---
  drawHandIcon(280, 350, 1.3);

  // Gold Coin
  ctx.fillStyle = '#E5C052';
  ctx.beginPath();
  ctx.arc(430, 330, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#CFA534';
  ctx.beginPath();
  ctx.arc(430, 330, 28, 0, Math.PI * 2);
  ctx.fill();

  // Center Divider Line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(360, 480);
  ctx.lineTo(360, 560);
  ctx.stroke();

  // --- BOTTOM SECTION: Due Rights Hand & Note (clean without text) ---
  drawHandIcon(280, 680, 1.3);

  // 100 Taka Note
  drawTakaNote(ctx, 440, 655, 110, 60, 0);

  // Green Checkmark Badge
  ctx.fillStyle = '#2DAA65';
  ctx.beginPath();
  ctx.arc(540, 705, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(528, 705);
  ctx.lineTo(536, 713);
  ctx.lineTo(552, 697);
  ctx.stroke();
}

function drawBalanceScaleScene(ctx, time, sceneProgress) {
  // Royal purple gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 1280);
  bg.addColorStop(0, '#2C1D42');
  bg.addColorStop(0.6, '#4E2C58');
  bg.addColorStop(1, '#271932');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Subtle stars
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 20; i++) {
    const sx = (i * 157 + 33) % 720;
    const sy = (i * 211 + 67) % 1280;
    ctx.globalAlpha = 0.2 + Math.abs(Math.sin(time + i)) * 0.6;
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Balance scale tilting angle (sways smoothly with moral weight)
  const tilt = Math.sin(time * 1.8) * 0.08;

  // Base stand of scale
  ctx.fillStyle = '#5C4028';
  ctx.beginPath();
  ctx.roundRect(240, 720, 240, 24, 8);
  ctx.fill();

  // Vertical pole
  ctx.fillStyle = '#C4A052';
  ctx.fillRect(352, 330, 16, 400);

  // Top center pivot
  ctx.fillStyle = '#D6B462';
  ctx.beginPath();
  ctx.arc(360, 330, 20, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal Cross Beam
  ctx.save();
  ctx.translate(360, 330);
  ctx.rotate(tilt);

  ctx.fillStyle = '#D6B462';
  ctx.fillRect(-280, -6, 560, 12);

  // Left chain & pan position
  const leftX = -240;
  const leftY = 0;
  ctx.strokeStyle = '#D6B462';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(leftX, leftY); ctx.lineTo(leftX - 45, leftY + 130);
  ctx.moveTo(leftX, leftY); ctx.lineTo(leftX + 45, leftY + 130);
  ctx.stroke();

  // Left Pan
  ctx.fillStyle = '#D6B462';
  ctx.beginPath();
  ctx.ellipse(leftX, leftY + 135, 75, 18, 0, 0, Math.PI);
  ctx.fill();

  // 100 Taka Note on Left Pan
  drawTakaNote(ctx, leftX, leftY + 115, 80, 42, 0);

  // Right chain & pan position
  const rightX = 240;
  const rightY = 0;
  ctx.beginPath();
  ctx.moveTo(rightX, rightY); ctx.lineTo(rightX - 45, rightY + 130);
  ctx.moveTo(rightX, rightY); ctx.lineTo(rightX + 45, rightY + 130);
  ctx.stroke();

  // Right Pan
  ctx.fillStyle = '#D6B462';
  ctx.beginPath();
  ctx.ellipse(rightX, rightY + 135, 75, 18, 0, 0, Math.PI);
  ctx.fill();

  // Calendar block on Right Pan (clean without text)
  ctx.save();
  ctx.translate(rightX, rightY + 110);
  // Red top header
  ctx.fillStyle = '#C9382B';
  ctx.fillRect(-60, -22, 120, 12);
  // White card base
  ctx.fillStyle = '#FAFAFA';
  ctx.fillRect(-60, -10, 120, 30);
  ctx.strokeStyle = '#D0D0D0';
  ctx.lineWidth = 1;
  ctx.strokeRect(-60, -10, 120, 30);
  ctx.restore();

  ctx.restore();
}

function drawIslamicQuranScene(ctx, time, sceneProgress) {
  // Emerald green background
  const bg = ctx.createLinearGradient(0, 0, 0, 1280);
  bg.addColorStop(0, '#0E4438');
  bg.addColorStop(0.5, '#175D4E');
  bg.addColorStop(1, '#0C352B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Background Islamic 8-point geometric stars
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  function drawIslamicStar(cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 3; c++) {
      drawIslamicStar(120 + c * 240, 150 + r * 240, 55);
    }
  }

  // Golden Sunburst Rays radiating from center
  ctx.save();
  ctx.translate(360, 540);
  const numRays = 14;
  for (let i = 0; i < numRays; i++) {
    const angle = (i * Math.PI * 2) / numRays + time * 0.1;
    ctx.fillStyle = (i % 2 === 0) ? 'rgba(235, 245, 210, 0.15)' : 'rgba(235, 245, 210, 0.03)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 800, angle - 0.1, angle + 0.1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Radiant central glow
  const sunGlow = ctx.createRadialGradient(360, 540, 20, 360, 540, 350);
  sunGlow.addColorStop(0, 'rgba(255, 250, 200, 0.5)');
  sunGlow.addColorStop(1, 'rgba(255, 250, 200, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 180, 720, 720);

  // Crescent Moon at top right
  ctx.save();
  ctx.translate(580, 140);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#175D4E'; // cut out
  ctx.beginPath();
  ctx.arc(-18, -12, 45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Wooden Rehal (Book Stand)
  ctx.fillStyle = '#7E4928';
  ctx.beginPath();
  ctx.roundRect(140, 650, 440, 32, 12);
  ctx.fill();

  // Holy Quran Open Book
  const bookX = 360;
  const bookY = 560;

  // Book Pages (Cream / Golden border)
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = '#D1B468';
  ctx.lineWidth = 4;

  // Left Page
  ctx.beginPath();
  ctx.roundRect(bookX - 210, bookY - 95, 205, 190, 8);
  ctx.fill();
  ctx.stroke();

  // Right Page
  ctx.beginPath();
  ctx.roundRect(bookX + 5, bookY - 95, 205, 190, 8);
  ctx.fill();
  ctx.stroke();

  // Decorative text lines inside pages
  ctx.strokeStyle = '#BEA678';
  ctx.lineWidth = 2.5;
  for (let l = 0; l < 9; l++) {
    const lineY = bookY - 70 + l * 18;
    // Left lines
    ctx.beginPath();
    ctx.moveTo(bookX - 190, lineY);
    ctx.lineTo(bookX - 25, lineY);
    ctx.stroke();
    // Right lines
    ctx.beginPath();
    ctx.moveTo(bookX + 25, lineY);
    ctx.lineTo(bookX + 190, lineY);
    ctx.stroke();
  }

  // Center binding shadow
  ctx.fillStyle = '#74623C';
  ctx.fillRect(bookX - 5, bookY - 95, 10, 190);
}

function drawDreamReflectionScene(ctx, time, sceneProgress) {
  // Living room at night
  ctx.fillStyle = '#9C7A58';
  ctx.fillRect(0, 0, 720, 1280);

  // Night window with moon
  ctx.fillStyle = '#181E30';
  ctx.fillRect(40, 40, 150, 200);
  // Crescent moon
  ctx.fillStyle = '#E8E8E8';
  ctx.beginPath();
  ctx.arc(115, 110, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#181E30';
  ctx.beginPath();
  ctx.arc(102, 102, 30, 0, Math.PI * 2);
  ctx.fill();

  // Window mullions
  ctx.strokeStyle = '#5E422C';
  ctx.lineWidth = 6;
  ctx.strokeRect(40, 40, 150, 200);
  ctx.beginPath();
  ctx.moveTo(115, 40); ctx.lineTo(115, 240);
  ctx.moveTo(40, 140); ctx.lineTo(190, 140);
  ctx.stroke();

  // Sofa
  ctx.fillStyle = '#6E2D23';
  ctx.beginPath();
  ctx.roundRect(140, 670, 520, 300, 24);
  ctx.fill();

  // Helper Boy on Left holding broom
  drawHelperBoy(ctx, {
    x: 180,
    y: 640,
    scale: 1.45,
    holdBroom: true,
    sad: true,
    talking: 0,
    blink: (Math.sin(time * 2.8) > 0.95) ? 1 : 0
  });

  // Protagonist on Sofa
  drawProtagonist(ctx, {
    x: 480,
    y: 600,
    scale: 1.45,
    armAction: 'idle',
    talking: Math.max(0, Math.sin(time * 10)),
    blink: (Math.sin(time * 3.2) > 0.95) ? 1 : 0
  });

  // Big Thought / Dream Cloud above protagonist
  ctx.save();
  ctx.translate(320, 210);

  // Cloud puffs
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 85, 0, Math.PI * 2);
  ctx.arc(-80, -10, 65, 0, Math.PI * 2);
  ctx.arc(80, -10, 65, 0, Math.PI * 2);
  ctx.arc(-130, 15, 45, 0, Math.PI * 2);
  ctx.arc(130, 15, 45, 0, Math.PI * 2);
  ctx.arc(-45, -60, 55, 0, Math.PI * 2);
  ctx.arc(45, -60, 55, 0, Math.PI * 2);
  ctx.fill();

  // Cloud dots down to head
  ctx.beginPath();
  ctx.arc(120, 150, 18, 0, Math.PI * 2);
  ctx.arc(140, 195, 10, 0, Math.PI * 2);
  ctx.fill();

  // Stacks of 100 Taka notes in dream
  drawTakaNote(ctx, -60, 20, 80, 44, -0.1);
  drawTakaNote(ctx, 60, 20, 80, 44, 0.1);
  drawTakaNote(ctx, 0, -20, 80, 44, 0);
  drawTakaNote(ctx, -80, -15, 75, 40, -0.15);
  drawTakaNote(ctx, 80, -15, 75, 40, 0.15);

  // Open Hand over the money
  ctx.fillStyle = '#B6825E';
  ctx.beginPath();
  ctx.roundRect(-15, -15, 30, 30, 8);
  ctx.fill();
  for (let f = 0; f < 4; f++) {
    ctx.roundRect(-13 + f * 7, -35, 5, 24, 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawClimaxQuestionScene(ctx, time, sceneProgress) {
  // Sunset / Twilight cosmic gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 1280);
  bg.addColorStop(0, '#36243A');
  bg.addColorStop(0.5, '#785566');
  bg.addColorStop(1, '#2E1E2B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Soft sparkle particles
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 20; i++) {
    const sx = (i * 187 + 29) % 720;
    const sy = (i * 243 + 71) % 1280;
    const pulse = Math.abs(Math.sin(time * 3 + i));
    ctx.globalAlpha = 0.2 + pulse * 0.8;
    ctx.beginPath();
    ctx.arc(sx, sy, 2 + pulse * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Protagonist in center holding 100 Taka forward
  drawProtagonist(ctx, {
    x: 360,
    y: 530,
    scale: 1.6,
    armAction: 'reach_front',
    talking: Math.max(0, Math.sin(time * 10)),
    emotion: 'normal',
    blink: (Math.sin(time * 3.1) > 0.95) ? 1 : 0
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawCityStreetScene,
    drawTeaStallScene,
    drawLivingRoomScene,
    drawEveningGateScene,
    drawConceptualDiagramScene,
    drawBalanceScaleScene,
    drawIslamicQuranScene,
    drawDreamReflectionScene,
    drawClimaxQuestionScene
  };
}
