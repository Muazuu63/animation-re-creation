// Vector Assets and Characters for Classroom Student Animation Remake
// Canvas size: 720 x 1280 (9:16 vertical HD)

function drawSourav(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;
  const expr = options.expr || 'normal'; // 'normal', 'sad', 'thinking', 'happy', 'speaking'
  const blink = (Math.sin(t * 3.2) > 0.96) ? 0.1 : 1;
  const breath = Math.sin(t * 2.2) * 2;

  // School Backpack (red straps)
  if (options.backpack) {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(-42, -55, 12, 100, 4);
    ctx.roundRect(30, -55, 12, 100, 4);
    ctx.fill();
  }

  // Dark Blue School Pants
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(-24, 45, 20, 140);
  ctx.fillRect(4, 45, 20, 140);

  // Black Shoes
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.ellipse(-14, 185, 14, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 185, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // White School Shirt
  ctx.save();
  ctx.translate(0, breath);

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-38, -55, 76, 105, [10, 10, 2, 2]);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Shirt V-neck / Collar
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(0, -55);
  ctx.lineTo(-14, -35);
  ctx.lineTo(14, -35);
  ctx.closePath();
  ctx.fill();

  // Arms / Hands
  if (options.speakingMic) {
    // Left arm down
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-48, -50, 14, 70);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-41, 24, 9, 0, Math.PI * 2);
    ctx.fill();

    // Right arm holding stage microphone
    ctx.save();
    ctx.translate(30, -45);
    ctx.rotate(-0.5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, -7, 65, 15);
    ctx.translate(65, 0);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(4, 0, 9, 0, Math.PI * 2);
    ctx.fill();

    // Microphone
    ctx.fillStyle = '#374151';
    ctx.fillRect(-2, -26, 8, 30);
    ctx.fillStyle = '#6b7280';
    ctx.beginPath();
    ctx.arc(2, -28, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (options.holdingNotebook) {
    // Both arms holding notebook in front
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-46, -50, 14, 75);
    ctx.fillRect(32, -50, 14, 75);

    // Notebook
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-25, 0, 50, 65, 4);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#dc2626';
    ctx.font = 'bold 10px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('স্কুলের খাতা', 0, 34);

    // Hands
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-26, 32, 8, 0, Math.PI * 2);
    ctx.arc(26, 32, 8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Normal arms down
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-48, -50, 14, 75);
    ctx.fillRect(34, -50, 14, 75);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-41, 30, 9, 0, Math.PI * 2);
    ctx.arc(41, 30, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-10, -75, 20, 24);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -100, 34, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Short Black Hair
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.ellipse(0, -124, 35, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  if (expr === 'sad') {
    // drooped sad brows
    ctx.beginPath();
    ctx.moveTo(-18, -114);
    ctx.lineTo(-6, -118);
    ctx.moveTo(18, -114);
    ctx.lineTo(6, -118);
    ctx.stroke();
  } else if (expr === 'thinking') {
    ctx.beginPath();
    ctx.moveTo(-18, -116);
    ctx.lineTo(-6, -114);
    ctx.moveTo(18, -114);
    ctx.lineTo(6, -116);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-18, -114);
    ctx.lineTo(-6, -114);
    ctx.moveTo(18, -114);
    ctx.lineTo(6, -114);
    ctx.stroke();
  }

  // Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-12, -100, 7, 7 * blink, 0, 0, Math.PI * 2);
  ctx.ellipse(12, -100, 7, 7 * blink, 0, 0, Math.PI * 2);
  ctx.fill();

  if (blink > 0.3) {
    ctx.fillStyle = '#1e1c1b';
    const lookX = (options.lookWindow) ? 14 : 0;
    ctx.beginPath();
    ctx.arc(-12 + lookX * 0.2, -100, 3.5, 0, Math.PI * 2);
    ctx.arc(12 + lookX * 0.2, -100, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose
  ctx.fillStyle = '#b57948';
  ctx.beginPath();
  ctx.arc(0, -94, 3, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  if (expr === 'speaking') {
    ctx.fillStyle = '#4a1515';
    ctx.beginPath();
    ctx.ellipse(0, -84, 5, 4 + Math.sin(t * 8) * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'sad') {
    ctx.strokeStyle = '#4a1515';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -78, 6, 1.2 * Math.PI, 1.8 * Math.PI);
    ctx.stroke();
  } else if (expr === 'happy') {
    ctx.strokeStyle = '#4a1515';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -88, 7, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#4a1515';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, -85);
    ctx.lineTo(6, -85);
    ctx.stroke();
  }

  ctx.restore(); // breath
  ctx.restore();
}

function drawTeacher(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Dark Trousers
  ctx.fillStyle = '#374151';
  ctx.fillRect(-24, 50, 20, 140);
  ctx.fillRect(4, 50, 20, 140);

  // Shoes
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.ellipse(-14, 185, 14, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 185, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sky Blue Punjabi / Kurta
  ctx.fillStyle = '#93c5fd';
  ctx.beginPath();
  ctx.roundRect(-42, -50, 84, 115, [10, 10, 0, 0]);
  ctx.fill();

  // Kurta buttons
  ctx.fillStyle = '#2563eb';
  for (let by = -30; by <= 30; by += 20) {
    ctx.beginPath();
    ctx.arc(0, by, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Arms holding attendance sheet / certificate
  ctx.fillStyle = '#bfdbfe';
  ctx.fillRect(-54, -45, 15, 85);
  ctx.fillRect(39, -45, 15, 85);

  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.arc(-46, 45, 9, 0, Math.PI * 2);
  ctx.arc(46, 45, 9, 0, Math.PI * 2);
  ctx.fill();

  // Paper / Attendance sheet
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-30, 25, 36, 45, 3);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-10, -70, 20, 22);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -96, 36, 40, 0, 0, Math.PI * 2);
  ctx.fill();

  // Grey Hair
  ctx.fillStyle = '#9ca3af';
  ctx.beginPath();
  ctx.ellipse(0, -122, 38, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Round Glasses
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-14, -98, 10, 0, Math.PI * 2);
  ctx.arc(14, -98, 10, 0, Math.PI * 2);
  ctx.moveTo(-4, -98);
  ctx.lineTo(4, -98);
  ctx.stroke();

  // Eyes behind glasses
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-14, -98, 3.5, 0, Math.PI * 2);
  ctx.arc(14, -98, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Mouth (fatherly warm smile)
  ctx.strokeStyle = '#5c1f1f';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -78, 8, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

function drawMother(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Green Saree Body
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.roundRect(-42, -40, 84, 210, [12, 12, 0, 0]);
  ctx.fill();

  // Yellow Blouse & Pallu
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.moveTo(-36, -35);
  ctx.lineTo(18, 130);
  ctx.lineTo(36, 120);
  ctx.lineTo(-12, -35);
  ctx.closePath();
  ctx.fill();

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-9, -60, 18, 22);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -85, 30, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Black Hair Bun on top
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(0, -118, 14, 0, Math.PI * 2);
  ctx.ellipse(0, -96, 32, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Red Bindi
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(0, -95, 3, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-11, -85, 3.5, 0, Math.PI * 2);
  ctx.arc(11, -85, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Tears of Joy if options.tearsOfJoy
  if (options.tearsOfJoy) {
    ctx.fillStyle = '#60a5fa';
    ctx.beginPath();
    ctx.ellipse(-11, -78, 2.5, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(11, -78, 2.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth (tender smile)
  ctx.strokeStyle = '#5c1f1f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -74, 6, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

function drawFather(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Grey Shirt
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(-40, -50, 80, 110, [8, 8, 0, 0]);
  ctx.fill();

  // Left arm normal
  ctx.fillStyle = '#475569';
  ctx.fillRect(-52, -45, 14, 80);
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.arc(-45, 40, 8, 0, Math.PI * 2);
  ctx.fill();

  // Right arm in WHITE BANDAGE / SLING
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(15, -40, 26, 75, 6);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Neck & Head
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-10, -70, 20, 22);
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -96, 34, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Short grey/black hair
  ctx.fillStyle = '#374151';
  ctx.beginPath();
  ctx.ellipse(0, -120, 35, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spectacles
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-22, -106, 18, 14);
  ctx.strokeRect(4, -106, 18, 14);
  ctx.beginPath();
  ctx.moveTo(-4, -99);
  ctx.lineTo(4, -99);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-13, -99, 3, 0, Math.PI * 2);
  ctx.arc(13, -99, 3, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.strokeStyle = '#5c1f1f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -82, 6, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

function drawRollCard(ctx, x, y, rollNumber) {
  ctx.save();
  ctx.translate(x, y);

  // White card with red border
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-70, -45, 140, 90, 14);
  ctx.fill();

  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Bengali Roll Number
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 54px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(rollNumber, 0, 18);

  ctx.restore();
}

// Background: School Classroom
function drawClassroomBackground(ctx, w, h) {
  // Pale yellow classroom walls
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(0, 0, w, h);

  // Large Green Blackboard
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.roundRect(80, 140, 420, 240, 10);
  ctx.fill();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Chalk lines on blackboard
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(120, 200);
  ctx.bezierCurveTo(200, 180, 280, 220, 360, 200);
  ctx.moveTo(140, 260);
  ctx.bezierCurveTo(240, 240, 320, 280, 420, 260);
  ctx.stroke();

  // Wall Clock
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(55, 180, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Hands
  ctx.beginPath();
  ctx.moveTo(55, 180);
  ctx.lineTo(55, 162);
  ctx.moveTo(55, 180);
  ctx.lineTo(70, 180);
  ctx.stroke();

  // Window with Autumn Tree on Right
  ctx.save();
  ctx.translate(540, 140);
  ctx.fillStyle = '#5c3d26';
  ctx.fillRect(0, 0, 160, 240);
  ctx.fillStyle = '#bae6fd'; // sky
  ctx.fillRect(8, 8, 144, 224);

  // Autumn Tree (orange circles)
  ctx.fillStyle = '#78350f';
  ctx.fillRect(72, 100, 16, 120);
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.arc(80, 80, 42, 0, Math.PI * 2);
  ctx.arc(52, 95, 28, 0, Math.PI * 2);
  ctx.arc(108, 95, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Wooden Floor
  ctx.fillStyle = '#d4a373';
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // Front wooden desks
  for (let d = 0; d < 3; d++) {
    const dx = 60 + d * 210;
    ctx.fillStyle = '#b08968';
    ctx.beginPath();
    ctx.roundRect(dx, 640, 180, 160, 8);
    ctx.fill();
    ctx.strokeStyle = '#7f5539';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
}

// Background: Dinner Room Night
function drawDinnerBackground(ctx, w, h) {
  // Pale warm wall
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(0, 0, w, h);

  // Night window with crescent moon
  ctx.save();
  ctx.translate(60, 140);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(0, 0, 140, 200);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(8, 8, 124, 184);

  // Crescent Moon
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(80, 60, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(74, 55, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Hanging lamp
  ctx.save();
  ctx.translate(360, 0);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 160);
  ctx.stroke();
  // Shade
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(-35, 200);
  ctx.lineTo(35, 200);
  ctx.lineTo(20, 160);
  ctx.lineTo(-20, 160);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Floor
  ctx.fillStyle = '#c28e67';
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // Long Dining Table
  ctx.fillStyle = '#854d0e';
  ctx.fillRect(60, 620, 600, 180);
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 4;
  ctx.strokeRect(60, 620, 600, 180);
}

// Background: School Field Assembly Stage
function drawAssemblyBackground(ctx, w, h) {
  // Clear Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.5);
  skyGrad.addColorStop(0, '#7dd3fc');
  skyGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // White clouds
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(140, 120, 35, 0, Math.PI * 2);
  ctx.arc(180, 110, 45, 0, Math.PI * 2);
  ctx.arc(220, 125, 30, 0, Math.PI * 2);
  ctx.fill();

  // School Building in Background
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(180, 240, 360, 160);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.strokeRect(180, 240, 360, 160);

  // Building windows
  ctx.fillStyle = '#60a5fa';
  for (let wx = 210; wx <= 480; wx += 55) {
    ctx.fillRect(wx, 260, 36, 48);
  }

  // Bangladesh Flag on Pole
  ctx.save();
  ctx.translate(560, 160);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 240);
  ctx.stroke();

  // Flag Green & Red
  ctx.fillStyle = '#047857';
  ctx.fillRect(0, 0, 75, 45);
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(34, 22, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Green Lush Grass Field
  ctx.fillStyle = '#4ade80';
  ctx.fillRect(0, h * 0.45, w, h * 0.55);

  // Big Assembly Stage
  ctx.fillStyle = '#a16207';
  ctx.fillRect(80, 480, 560, 180);
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 4;
  ctx.strokeRect(80, 480, 560, 180);

  // Stage Banner
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.roundRect(160, 180, 400, 120, 12);
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('বার্ষিক ফল ঘোষণা', 360, 235);
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 24px "Nirmala UI", sans-serif';
  ctx.fillText('দশম শ্রেণি', 360, 275);
}

// Subtitle Pill
function drawSubtitlePill(ctx, text) {
  if (!text) return;
  ctx.save();
  const lines = text.split('\n');
  const fontSize = 34;
  const lineH = 46;
  const totalH = lines.length * lineH + 24;
  const subY = 940;

  ctx.font = `bold ${fontSize}px "Nirmala UI", sans-serif`;
  let maxW = 340;
  lines.forEach(l => {
    const w = ctx.measureText(l).width + 60;
    if (w > maxW) maxW = w;
  });
  if (maxW > 680) maxW = 680;

  const subX = (720 - maxW) / 2;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.beginPath();
  ctx.roundRect(subX, subY, maxW, totalH, 16);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  lines.forEach((line, idx) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillText(line, 360, subY + 38 + idx * lineH);
  });

  ctx.restore();
}

// Speech Bubble
function drawSpeechBubble(ctx, x, y, text) {
  ctx.save();
  const lines = text.split('\n');
  const boxW = 540;
  const boxH = lines.length * 42 + 40;
  const boxX = x - boxW / 2;
  const boxY = y;

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 16);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Tail
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(x + 40, boxY + boxH);
  ctx.lineTo(x + 20, boxY + boxH + 20);
  ctx.lineTo(x + 10, boxY + boxH);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  lines.forEach((l, i) => {
    ctx.fillText(l, x, boxY + 36 + i * 40);
  });

  ctx.restore();
}

// Final Moral Card
function drawMoralCard(ctx, w, h, text) {
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(60, 480, 600, 220, 20);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 36px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('শেষ বেঞ্চে বসে থাকা মানে', 360, 570);
  ctx.fillStyle = '#b91c1c';
  ctx.fillText('হেরে যাওয়া নয়।', 360, 630);
  ctx.restore();
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawSourav,
    drawTeacher,
    drawMother,
    drawFather,
    drawRollCard,
    drawClassroomBackground,
    drawDinnerBackground,
    drawAssemblyBackground,
    drawSubtitlePill,
    drawSpeechBubble,
    drawMoralCard
  };
}
