/**
 * Character and Object drawing library for Saimon & Father Quran Story
 * Canvas 720 x 1280 (9:16 Vertical format)
 */

/**
 * Draw a clean speech bubble with a pointer tail pointing directly to the speaker's mouth/head.
 */
export function drawSpeechBubble(ctx, text, targetX, targetY, options = {}) {
  const {
    bubbleX = targetX,
    bubbleY = targetY - 110,
    maxWidth = 420,
    fontSize = 20,
    speaker = '',
    speakerColor = '#1e3a8a',
    bgColor = 'rgba(255, 255, 255, 0.98)',
    borderColor = '#1e293b',
    borderWidth = 3,
    textColor = '#0f172a'
  } = options;

  ctx.save();
  ctx.font = `bold ${fontSize}px "Nirmala UI", "Kalpurush", sans-serif`;

  // Text wrap calculation
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (let w = 0; w < words.length; w++) {
    const testLine = currentLine ? currentLine + ' ' + words[w] : words[w];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth - 40 && currentLine !== '') {
      lines.push(currentLine);
      currentLine = words[w];
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const lineHeight = fontSize * 1.45;
  const bubbleHeight = Math.max(75, lines.length * lineHeight + 38);
  const bubbleWidth = Math.min(maxWidth, Math.max(260, ...lines.map(l => ctx.measureText(l).width + 50)));

  const left = Math.max(30, Math.min(720 - bubbleWidth - 30, bubbleX - bubbleWidth / 2));
  const top = bubbleY - bubbleHeight / 2;

  // Drop shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;

  // Rounded bubble body
  ctx.fillStyle = bgColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = borderWidth;
  ctx.beginPath();
  ctx.roundRect(left, top, bubbleWidth, bubbleHeight, 18);
  ctx.fill();

  // Pointer tail pointing to speaker
  ctx.beginPath();
  const tailBaseX = Math.max(left + 30, Math.min(left + bubbleWidth - 30, targetX));
  const tailTipX = targetX;
  const tailTipY = targetY;

  ctx.moveTo(tailBaseX - 16, top + bubbleHeight - 1);
  ctx.lineTo(tailTipX, tailTipY);
  ctx.lineTo(tailBaseX + 16, top + bubbleHeight - 1);
  ctx.closePath();
  ctx.fill();

  // Stroke border
  ctx.shadowColor = 'transparent';
  ctx.stroke();

  // Draw pointer outline cleanly
  ctx.beginPath();
  ctx.moveTo(tailBaseX - 16, top + bubbleHeight);
  ctx.lineTo(tailTipX, tailTipY);
  ctx.lineTo(tailBaseX + 16, top + bubbleHeight);
  ctx.stroke();

  // Inner fill over tail seam
  ctx.fillStyle = bgColor;
  ctx.fillRect(tailBaseX - 15, top + bubbleHeight - 4, 30, 6);

  // Optional Speaker Pill Tag
  if (speaker) {
    ctx.font = 'bold 13px "Nirmala UI", sans-serif';
    const tagW = ctx.measureText(speaker).width + 20;
    ctx.fillStyle = speakerColor;
    ctx.beginPath();
    ctx.roundRect(left + 16, top - 12, tagW, 24, 6);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(speaker, left + 16 + tagW / 2, top + 4);
  }

  // Bubble Text lines
  ctx.fillStyle = textColor;
  ctx.font = `bold ${fontSize}px "Nirmala UI", "Kalpurush", sans-serif`;
  ctx.textAlign = 'center';
  const textStartY = top + (bubbleHeight - (lines.length - 1) * lineHeight) / 2 + 5;
  lines.forEach((line, i) => {
    ctx.fillText(line, left + bubbleWidth / 2, textStartY + i * lineHeight);
  });

  ctx.restore();
}

/**
 * Draw Hospital Bed with patient (elder father) lying down
 */
export function drawHospitalBed(ctx, x, y, scale = 1.0, opts = {}) {
  const {
    handRaised = false, // father's left hand lifted to bless son's head
    glowingAura = false,
    eyeClosed = true,
    hasOxygenTube = true
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Optional Glowing Noor Aura around patient
  if (glowingAura) {
    const aura = ctx.createRadialGradient(40, -90, 20, 40, -90, 160);
    aura.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
    aura.addColorStop(0.6, 'rgba(253, 224, 71, 0.15)');
    aura.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(40, -90, 160, 0, Math.PI * 2);
    ctx.fill();
  }

  // Metal Bed Legs & Wheels
  ctx.fillStyle = '#64748b';
  ctx.fillRect(-170, 40, 14, 50); // back leg
  ctx.fillRect(170, 40, 14, 50);  // front leg
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(-163, 90, 8, 0, Math.PI * 2);
  ctx.arc(177, 90, 8, 0, Math.PI * 2);
  ctx.fill();

  // Bed Frame Base
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(-185, 30, 370, 14);

  // Mattress
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.roundRect(-180, 5, 360, 26, 6);
  ctx.fill();

  // Headboard & Footboard
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(-185, -60, 14, 100);
  ctx.fillRect(175, -20, 14, 60);

  // Pillow
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-165, -35, 75, 42, 12);
  ctx.fill();

  // Elder Father's Head on pillow
  ctx.fillStyle = '#c58a60'; // skin
  ctx.beginPath();
  ctx.arc(-125, -28, 26, 0, Math.PI * 2);
  ctx.fill();

  // Grey Hair & Beard
  ctx.fillStyle = '#e2e8f0';
  // Hair back
  ctx.beginPath();
  ctx.arc(-134, -30, 22, Math.PI * 0.5, Math.PI * 1.5);
  ctx.fill();
  // Beard
  ctx.beginPath();
  ctx.arc(-120, -18, 16, 0, Math.PI);
  ctx.fill();

  // Closed peaceful eyes
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-118, -32, 5, Math.PI * 0.1, Math.PI * 0.9);
  ctx.stroke();

  // Oxygen mask / tube
  if (hasOxygenTube) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-110, -20);
    ctx.bezierCurveTo(-90, -40, -160, -90, -210, -90);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(-110, -20, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Patient Body under Hospital Blanket
  // Blanket
  const blanketGrad = ctx.createLinearGradient(-110, 0, 165, 0);
  blanketGrad.addColorStop(0, '#93c5fd'); // hospital light blue
  blanketGrad.addColorStop(1, '#60a5fa');
  ctx.fillStyle = blanketGrad;
  ctx.beginPath();
  ctx.roundRect(-100, -16, 275, 45, [14, 14, 4, 4]);
  ctx.fill();

  // Blanket Fold line
  ctx.fillStyle = '#bfdbfe';
  ctx.fillRect(-105, -16, 285, 10);

  // Paralyzed Right arm resting motionless on blanket
  ctx.fillStyle = '#b4774e';
  ctx.beginPath();
  ctx.roundRect(-20, 2, 95, 14, 7);
  ctx.fill();

  // Left hand: either resting or RAISED to bless Saimon's head!
  if (handRaised) {
    // Raised blessing arm reaching over Saimon
    ctx.strokeStyle = '#c58a60';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-80, -2);
    ctx.quadraticCurveTo(-140, -85, -200, -95);
    ctx.stroke();

    // Hand palm touching Saimon's head
    ctx.fillStyle = '#b4774e';
    ctx.beginPath();
    ctx.arc(-200, -95, 11, 0, Math.PI * 2);
    ctx.fill();

    // Blessing light rays from hand
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
    ctx.lineWidth = 2;
    for (let r = 0; r < 5; r++) {
      const angle = (r - 2) * 0.35;
      ctx.beginPath();
      ctx.moveTo(-200, -95);
      ctx.lineTo(-200 + Math.cos(angle) * 35, -95 + Math.sin(angle) * 35);
      ctx.stroke();
    }
  } else {
    // Resting left hand near chest
    ctx.fillStyle = '#b4774e';
    ctx.beginPath();
    ctx.arc(-70, -2, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw Saimon as Child (10 years old)
 */
export function drawSaimonChild(ctx, x, y, scale = 1.0, opts = {}) {
  const { reading = false } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Legs
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-12, 10, 9, 45);
  ctx.fillRect(3, 10, 9, 45);

  // Shoes
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(-16, 52, 14, 8, 3);
  ctx.roundRect(1, 52, 14, 8, 3);
  ctx.fill();

  // Torso (Blue shirt)
  ctx.fillStyle = '#3b82f6';
  ctx.beginPath();
  ctx.roundRect(-18, -35, 36, 48, 8);
  ctx.fill();

  // Neck & Head
  ctx.fillStyle = '#c58a60';
  ctx.fillRect(-6, -45, 12, 12);
  ctx.beginPath();
  ctx.arc(0, -60, 20, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, -64, 21, Math.PI, Math.PI * 2);
  ctx.fill();

  // Face features
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-6, -60, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -60, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -53, 5, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Arms
  ctx.fillStyle = '#3b82f6';
  if (reading) {
    // Folded or holding book
    ctx.beginPath();
    ctx.roundRect(-22, -30, 10, 32, 5);
    ctx.roundRect(12, -30, 10, 32, 5);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(-24, -32, 9, 40, 4);
    ctx.roundRect(15, -32, 9, 40, 4);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw Saimon as Adult (38 years old software engineer)
 */
export function drawSaimonAdult(ctx, x, y, scale = 1.0, pose = 'standing', opts = {}) {
  const {
    crying = false,
    holdingQuran = false
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  if (pose === 'sitting_chair') {
    // Chair
    ctx.fillStyle = '#334155';
    ctx.fillRect(-22, 15, 6, 70); // back leg
    ctx.fillRect(18, 15, 6, 70);  // front leg
    ctx.fillRect(-22, 10, 46, 7);  // seat
    ctx.fillRect(-22, -60, 6, 70); // backrest

    // Sitting Legs
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-15, 12, 38, 14); // thighs
    ctx.fillRect(16, 24, 14, 58);  // shins
    // Shoes
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.roundRect(14, 78, 24, 10, 3);
    ctx.fill();

    // Torso (White shirt)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(-18, -48, 36, 62, 8);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Tie
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(-4, -46);
    ctx.lineTo(4, -46);
    ctx.lineTo(6, -8);
    ctx.lineTo(0, 0);
    ctx.lineTo(-6, -8);
    ctx.closePath();
    ctx.fill();

    // Head
    const headTilt = crying ? 10 : 0;
    ctx.save();
    ctx.translate(0, -68);
    ctx.rotate((headTilt * Math.PI) / 180);

    // Neck
    ctx.fillStyle = '#b4774e';
    ctx.fillRect(-7, 10, 14, 14);

    // Face
    ctx.fillStyle = '#c58a60';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, -4, 23, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#0f172a';
    if (crying) {
      // closed crying eyes
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-7, 2, 5, Math.PI * 0.1, Math.PI * 0.9);
      ctx.arc(7, 2, 5, Math.PI * 0.1, Math.PI * 0.9);
      ctx.stroke();

      // Tear drops
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(-5, 12, 3, 0, Math.PI * 2);
      ctx.arc(7, 14, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(-7, 0, 3, 0, Math.PI * 2);
      ctx.arc(7, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // Arms holding Quran
    if (holdingQuran) {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(-22, -38, 12, 42, 6);
      ctx.roundRect(10, -38, 12, 42, 6);
      ctx.fill();
      drawQuranMini(ctx, 0, -2, 0.9);
    }
  } else {
    // Standing Pose
    // Legs
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-14, 18, 12, 72);
    ctx.fillRect(4, 18, 12, 72);
    // Shoes
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.roundRect(-18, 86, 18, 10, 3);
    ctx.roundRect(2, 86, 18, 10, 3);
    ctx.fill();

    // Torso (White shirt)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(-20, -50, 40, 70, 8);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Dark Tie
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(-5, -48);
    ctx.lineTo(5, -48);
    ctx.lineTo(7, -8);
    ctx.lineTo(0, 0);
    ctx.lineTo(-7, -8);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = '#b4774e'; // neck
    ctx.fillRect(-7, -62, 14, 14);

    ctx.fillStyle = '#c58a60'; // head
    ctx.beginPath();
    ctx.arc(0, -74, 23, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, -78, 24, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-7, -74, 3, 0, Math.PI * 2);
    ctx.arc(7, -74, 3, 0, Math.PI * 2);
    ctx.fill();

    // Arms
    ctx.fillStyle = '#f8fafc';
    if (holdingQuran) {
      ctx.beginPath();
      ctx.roundRect(-26, -42, 12, 45, 6);
      ctx.roundRect(14, -42, 12, 45, 6);
      ctx.fill();
      drawQuranMini(ctx, 0, -5, 1.0);
    } else {
      ctx.beginPath();
      ctx.roundRect(-26, -45, 10, 60, 5);
      ctx.roundRect(16, -45, 10, 60, 5);
      ctx.fill();
    }
  }

  ctx.restore();
}

/**
 * Draw Huzoor (Islamic Madrasa Teacher)
 */
export function drawHuzoor(ctx, x, y, scale = 1.0, pose = 'welcoming') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // White Thobe / Jubba
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-24, -45);
  ctx.lineTo(24, -45);
  ctx.lineTo(32, 70);
  ctx.lineTo(-32, 70);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // White Islamic Cap (টুপি) & Head
  ctx.fillStyle = '#c58a60';
  ctx.beginPath();
  ctx.arc(0, -68, 22, 0, Math.PI * 2);
  ctx.fill();

  // White Cap
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, -75, 20, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.stroke();

  // White Beard
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(-16, -65);
  ctx.quadraticCurveTo(0, -32, 16, -65);
  ctx.fill();

  // Kind eyes
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-7, -70, 4, 0.2, Math.PI - 0.2);
  ctx.arc(7, -70, 4, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Arms
  ctx.fillStyle = '#f8fafc';
  if (pose === 'welcoming') {
    // Left arm down, right arm welcoming / pointing
    ctx.beginPath();
    ctx.roundRect(-32, -40, 11, 55, 5);
    ctx.fill();

    // Right arm reaching out
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -35);
    ctx.lineTo(60, -20);
    ctx.stroke();

    // Hand
    ctx.fillStyle = '#c58a60';
    ctx.beginPath();
    ctx.arc(62, -20, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === 'pointer') {
    // Holding wooden pointer
    ctx.beginPath();
    ctx.roundRect(-30, -40, 11, 55, 5);
    ctx.roundRect(19, -40, 11, 40, 5);
    ctx.fill();

    // Wooden pointer stick
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(25, -5);
    ctx.lineTo(95, -55);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(-32, -40, 11, 55, 5);
    ctx.roundRect(21, -40, 11, 55, 5);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw Madrasa Children row
 */
export function drawMadrasaChildren(ctx, startX, y, scale = 1.0, count = 4) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const cx = startX + i * 55;
    drawSaimonChild(ctx, cx, y, scale * 0.9, { reading: true });
    drawQuranMini(ctx, cx + 5, y + 25, 0.65);
  }
  ctx.restore();
}

/**
 * Draw Ward Boy Roni
 */
export function drawWardBoyRoni(ctx, x, y, scale = 1.0, opts = {}) {
  const { reciting = false } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Hospital uniform coat (Blue)
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.roundRect(-18, -45, 36, 60, 6);
  ctx.fill();

  // White inner shirt & tie
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-6, -45, 12, 20);
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(-2, -45, 4, 18);

  // Legs & Shoes
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-12, 15, 10, 65);
  ctx.fillRect(2, 15, 10, 65);
  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.roundRect(-15, 76, 15, 8, 3);
  ctx.roundRect(0, 76, 15, 8, 3);
  ctx.fill();

  // Head
  ctx.fillStyle = '#b4774e';
  ctx.fillRect(-6, -55, 12, 12);
  ctx.fillStyle = '#c58a60';
  ctx.beginPath();
  ctx.arc(0, -65, 20, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, -68, 21, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  // Gentle pious eyes
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-6, -65, 3, 0.2, Math.PI - 0.2);
  ctx.arc(6, -65, 3, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Arms holding Quran
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.roundRect(-22, -38, 10, 38, 5);
  ctx.roundRect(12, -38, 10, 38, 5);
  ctx.fill();

  drawQuranMini(ctx, 0, -2, 0.85);

  // Reciting Soundwaves radiating softly
  if (reciting) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
    ctx.lineWidth = 2;
    for (let w = 1; w <= 3; w++) {
      ctx.beginPath();
      ctx.arc(0, -65, 30 + w * 18, -Math.PI * 0.4, Math.PI * 0.4);
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Draw Quran on wooden Rehaal stand (large)
 */
export function drawQuranRehaal(ctx, x, y, scale = 1.0, opts = {}) {
  const { glow = true, open = true } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Divine Golden Glow
  if (glow) {
    const rad = ctx.createRadialGradient(0, -20, 10, 0, -20, 130);
    rad.addColorStop(0, 'rgba(253, 224, 71, 0.65)');
    rad.addColorStop(0.5, 'rgba(253, 224, 71, 0.2)');
    rad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(0, -20, 130, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wooden X-Stand (রেহাল)
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  // Left leg
  ctx.beginPath();
  ctx.moveTo(-50, -10);
  ctx.lineTo(45, 60);
  ctx.stroke();
  // Right leg
  ctx.beginPath();
  ctx.moveTo(50, -10);
  ctx.lineTo(-45, 60);
  ctx.stroke();

  // Carved wooden joint
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.arc(0, 25, 8, 0, Math.PI * 2);
  ctx.fill();

  if (open) {
    // Open Holy Quran
    // Green velvet cover edge
    ctx.fillStyle = '#065f46';
    ctx.beginPath();
    ctx.moveTo(-75, -55);
    ctx.quadraticCurveTo(0, -35, 75, -55);
    ctx.lineTo(75, -5);
    ctx.quadraticCurveTo(0, 15, -75, -5);
    ctx.closePath();
    ctx.fill();

    // Pages (Cream parchment)
    ctx.fillStyle = '#fefce8';
    ctx.beginPath();
    ctx.moveTo(-70, -52);
    ctx.quadraticCurveTo(0, -32, 70, -52);
    ctx.lineTo(70, -8);
    ctx.quadraticCurveTo(0, 12, -70, -8);
    ctx.closePath();
    ctx.fill();

    // Gold page border lines
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-64, -48, 58, 48);
    ctx.strokeRect(6, -48, 58, 48);

    // Center spine fold
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -33);
    ctx.lineTo(0, 13);
    ctx.stroke();

    // Arabic calligraphy lines
    ctx.fillStyle = '#1e293b';
    for (let r = 0; r < 4; r++) {
      ctx.fillRect(-58, -42 + r * 10, 46, 3);
      ctx.fillRect(12, -42 + r * 10, 46, 3);
    }
  } else {
    // Closed Holy Quran
    drawQuranMini(ctx, 0, 0, 1.4);
  }

  ctx.restore();
}

/**
 * Draw compact Quran book (closed)
 */
export function drawQuranMini(ctx, x, y, scale = 1.0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Green Cover
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(-16, -24, 32, 44, 4);
  ctx.fill();

  // Gold Borders
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-13, -21, 26, 38);

  // Gold Islamic medallion in center
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(0, -2, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draw Computer Code Screen
 */
export function drawComputerScreen(ctx, x, y, w, h, opts = {}) {
  const { title = 'Saimon IDE • 11 Languages' } = opts;
  ctx.save();

  // Outer Window Frame
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Window Top Bar
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 36, [14, 14, 0, 0]);
  ctx.fill();

  // Window Dots (Red, Yellow, Green)
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(x + 20, y + 18, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(x + 36, y + 18, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(x + 52, y + 18, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Title
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 13px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, x + w / 2, y + 23);

  // Syntax Highlighted Code Lines
  const colors = ['#38bdf8', '#f43f5e', '#a855f7', '#22c55e', '#eab308', '#ec4899', '#38bdf8'];
  const startY = y + 55;
  const lineH = 18;
  const numLines = Math.floor((h - 70) / lineH);

  for (let l = 0; l < numLines; l++) {
    const indent = (l % 4 === 1 || l % 4 === 2) ? 40 : 15;
    let segX = x + 20 + indent;
    const segs = 2 + (l % 4);
    for (let s = 0; s < segs; s++) {
      const segW = 35 + ((l * 17 + s * 29) % 75);
      ctx.fillStyle = colors[(l + s) % colors.length];
      ctx.beginPath();
      ctx.roundRect(segX, startY + l * lineH, segW, 9, 3);
      ctx.fill();
      segX += segW + 10;
    }
  }

  ctx.restore();
}

/**
 * Draw Hospital ECG Monitor
 */
export function drawECGMonitor(ctx, x, y, w, h, opts = {}) {
  const { flatline = false, pulseTime = 0 } = opts;
  ctx.save();

  // Outer Monitor Case
  ctx.fillStyle = '#020617';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();

  // Screen Grid lines
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
  ctx.lineWidth = 1;
  for (let gx = x + 15; gx < x + w; gx += 20) {
    ctx.beginPath();
    ctx.moveTo(gx, y + 5);
    ctx.lineTo(gx, y + h - 5);
    ctx.stroke();
  }
  for (let gy = y + 15; gy < y + h; gy += 20) {
    ctx.beginPath();
    ctx.moveTo(x + 5, gy);
    ctx.lineTo(x + w - 5, gy);
    ctx.stroke();
  }

  // ECG Line
  ctx.strokeStyle = flatline ? '#ef4444' : '#22c55e';
  ctx.lineWidth = 3;
  ctx.beginPath();

  const midY = y + h / 2;
  ctx.moveTo(x + 10, midY);

  if (flatline) {
    // Single blip then completely flatline!
    ctx.lineTo(x + w * 0.3, midY);
    ctx.lineTo(x + w * 0.35, midY - 35);
    ctx.lineTo(x + w * 0.4, midY + 40);
    ctx.lineTo(x + w * 0.45, midY);
    ctx.lineTo(x + w - 10, midY);
    ctx.stroke();

    // Red warning text
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 22px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('স্ট্রোক • জরুরি অবস্থা', x + w / 2, y + 36);
  } else {
    // Continuous pulse wave
    const waveW = 70;
    const offset = (pulseTime * 60) % waveW;
    for (let px = x + 10; px < x + w - 10; px += 5) {
      const rel = (px - offset) % waveW;
      let py = midY;
      if (rel > 20 && rel < 28) py = midY - 15;
      else if (rel >= 28 && rel < 36) py = midY + 12;
      else if (rel >= 36 && rel < 44) py = midY - 35;
      else if (rel >= 44 && rel < 52) py = midY + 25;
      ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Normal BPM
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 16px "Nirmala UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('BPM: 74', x + w - 15, y + 28);
  }

  ctx.restore();
}

/**
 * Draw Wall Clock
 */
export function drawWallClock(ctx, x, y, radius = 45, hour = 3, minute = 0) {
  ctx.save();
  ctx.translate(x, y);

  // Clock Rim
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Clock hour ticks
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  for (let a = 0; a < 12; a++) {
    const angle = (a * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * (radius - 8), Math.sin(angle) * (radius - 8));
    ctx.lineTo(Math.cos(angle) * (radius - 2), Math.sin(angle) * (radius - 2));
    ctx.stroke();
  }

  // Hour Hand
  const hAngle = ((hour % 12) + minute / 60) * (Math.PI / 6) - Math.PI / 2;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hAngle) * (radius * 0.55), Math.sin(hAngle) * (radius * 0.55));
  ctx.stroke();

  // Minute Hand
  const mAngle = (minute * Math.PI) / 30 - Math.PI / 2;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(mAngle) * (radius * 0.75), Math.sin(mAngle) * (radius * 0.75));
  ctx.stroke();

  // Red Center Dot
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
