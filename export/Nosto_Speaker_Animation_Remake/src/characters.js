// Characters and Vector Assets for Nosto Speaker Animation Remake
// Canvas dimensions: 720 x 1280 (9:16 vertical HD)

function drawNaim(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;
  const expr = options.expr || 'normal'; // 'normal', 'shocked', 'angry', 'sad', 'happy', 'regret'
  const blink = (Math.sin(t * 3) > 0.96) ? 0.1 : 1;
  const breath = Math.sin(t * 2) * 2;

  // Steam if angry
  if (options.steam) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    for (let i = 0; i < 3; i++) {
      const puffY = -180 - ((t * 60 + i * 25) % 70);
      const puffR = 10 + i * 6;
      ctx.beginPath();
      ctx.arc(-45 - i * 5, puffY, puffR, 0, Math.PI * 2);
      ctx.arc(45 + i * 5, puffY, puffR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Legs & Shoes
  ctx.fillStyle = '#1e2430'; // dark pants
  ctx.fillRect(-28, 50, 24, 150);
  ctx.fillRect(4, 50, 24, 150);

  // Shoes
  ctx.fillStyle = '#111318';
  ctx.beginPath();
  ctx.ellipse(-16, 200, 18, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(16, 200, 18, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso / Shirt
  ctx.save();
  ctx.translate(0, breath);

  // Brown plaid shirt
  ctx.fillStyle = '#7a4233';
  ctx.beginPath();
  ctx.roundRect(-46, -70, 92, 125, [12, 12, 4, 4]);
  ctx.fill();

  // Plaid pattern stripes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2.5;
  // horizontal grid
  for (let py = -50; py <= 40; py += 22) {
    ctx.beginPath();
    ctx.moveTo(-44, py);
    ctx.lineTo(44, py);
    ctx.stroke();
  }
  // vertical grid
  ctx.beginPath();
  ctx.moveTo(-20, -70);
  ctx.lineTo(-20, 52);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(20, -70);
  ctx.lineTo(20, 52);
  ctx.stroke();

  // Shirt Collar
  ctx.fillStyle = '#5c3125';
  ctx.beginPath();
  ctx.moveTo(0, -65);
  ctx.lineTo(-24, -45);
  ctx.lineTo(-6, -45);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -65);
  ctx.lineTo(24, -45);
  ctx.lineTo(6, -45);
  ctx.closePath();
  ctx.fill();

  // Shirt buttons
  ctx.fillStyle = '#e8d8c8';
  for (let by = -35; by <= 35; by += 22) {
    ctx.beginPath();
    ctx.arc(0, by, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Belt
  ctx.fillStyle = '#2d1810';
  ctx.fillRect(-45, 45, 90, 12);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(-10, 42, 20, 18);

  // Arms
  if (options.holdingPhone) {
    // Left arm down
    ctx.fillStyle = '#7a4233';
    ctx.beginPath();
    ctx.roundRect(-58, -65, 18, 90, 8);
    ctx.fill();
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-49, 32, 11, 0, Math.PI * 2);
    ctx.fill();

    // Right arm raised holding phone
    ctx.save();
    ctx.translate(40, -55);
    ctx.rotate(0.35 + Math.sin(t * 3) * 0.05);
    ctx.fillStyle = '#7a4233';
    ctx.beginPath();
    ctx.roundRect(0, -10, 85, 20, 8);
    ctx.fill();

    // Hand holding phone
    ctx.translate(85, 0);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(5, 0, 13, 0, Math.PI * 2);
    ctx.fill();

    // Phone
    ctx.fillStyle = '#1c2028';
    ctx.beginPath();
    ctx.roundRect(-2, -32, 26, 48, 5);
    ctx.fill();
    ctx.fillStyle = '#4da3ff'; // glowing screen
    ctx.fillRect(1, -28, 20, 40);

    ctx.restore();
  } else if (options.huggingMother) {
    // Arms wrapped around mother
    ctx.fillStyle = '#7a4233';
    ctx.beginPath();
    ctx.roundRect(-55, -60, 20, 85, 8);
    ctx.fill();
    ctx.save();
    ctx.translate(35, -55);
    ctx.rotate(-0.35);
    ctx.roundRect(0, -10, 100, 22, 10);
    ctx.fill();
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(102, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Normal arms down
    ctx.fillStyle = '#7a4233';
    ctx.beginPath();
    ctx.roundRect(-58, -65, 18, 95, 8);
    ctx.roundRect(40, -65, 18, 95, 8);
    ctx.fill();

    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-49, 36, 11, 0, Math.PI * 2);
    ctx.arc(49, 36, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-12, -88, 24, 25);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -118, 42, 48, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.beginPath();
  ctx.arc(-42, -118, 9, 0, Math.PI * 2);
  ctx.arc(42, -118, 9, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.ellipse(0, -145, 43, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  // Side burns
  ctx.beginPath();
  ctx.moveTo(-42, -142);
  ctx.lineTo(-44, -118);
  ctx.lineTo(-37, -118);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(42, -142);
  ctx.lineTo(44, -118);
  ctx.lineTo(37, -118);
  ctx.closePath();
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (expr === 'shocked' || expr === 'confused_angry') {
    ctx.beginPath();
    ctx.moveTo(-28, -134);
    ctx.lineTo(-8, -130);
    ctx.moveTo(28, -134);
    ctx.lineTo(8, -130);
    ctx.stroke();
  } else if (expr === 'angry') {
    ctx.beginPath();
    ctx.moveTo(-28, -128);
    ctx.lineTo(-8, -134);
    ctx.moveTo(28, -128);
    ctx.lineTo(8, -134);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-26, -130);
    ctx.lineTo(-8, -131);
    ctx.moveTo(26, -130);
    ctx.lineTo(8, -131);
    ctx.stroke();
  }

  // Eyes
  const eyeR = (expr === 'shocked') ? 10 : 8;
  // Sclera
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-18, -118, eyeR, eyeR * blink, 0, 0, Math.PI * 2);
  ctx.ellipse(18, -118, eyeR, eyeR * blink, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pupils
  ctx.fillStyle = '#1e1c1b';
  if (blink > 0.3) {
    const pupilR = (expr === 'shocked') ? 4.5 : 3.5;
    ctx.beginPath();
    ctx.arc(-18, -118, pupilR, 0, Math.PI * 2);
    ctx.arc(18, -118, pupilR, 0, Math.PI * 2);
    ctx.fill();
    // Catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-19, -120, 1.5, 0, Math.PI * 2);
    ctx.arc(17, -120, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose
  ctx.fillStyle = '#b57948';
  ctx.beginPath();
  ctx.arc(0, -110, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  if (expr === 'shocked') {
    ctx.fillStyle = '#4a1515';
    ctx.beginPath();
    ctx.ellipse(0, -96, 7, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'angry') {
    ctx.strokeStyle = '#4a1515';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, -95);
    ctx.lineTo(10, -95);
    ctx.stroke();
  } else if (expr === 'happy') {
    ctx.strokeStyle = '#6b2020';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -100, 10, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#6b2020';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-7, -98);
    ctx.lineTo(7, -98);
    ctx.stroke();
  }

  ctx.restore(); // breath
  ctx.restore();
}

function drawMother(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;
  const expr = options.expr || 'normal'; // 'normal', 'guilty', 'talking', 'smile'
  const blink = (Math.sin(t * 2.8) > 0.96) ? 0.1 : 1;

  // Lavender Saree Body
  ctx.fillStyle = '#9b80b5';
  ctx.beginPath();
  ctx.roundRect(-48, -40, 96, 220, [15, 15, 0, 0]);
  ctx.fill();

  // White polka dots pattern on Saree
  ctx.fillStyle = '#e8dff2';
  for (let r = -20; r < 170; r += 26) {
    for (let c = -36; c <= 36; c += 22) {
      ctx.beginPath();
      ctx.arc(c + ((r % 52 === 0) ? 10 : 0), r, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Saree Pallu / Anchal draped diagonally
  ctx.fillStyle = '#7d5c9c';
  ctx.beginPath();
  ctx.moveTo(-42, -35);
  ctx.lineTo(25, 140);
  ctx.lineTo(44, 130);
  ctx.lineTo(-15, -35);
  ctx.closePath();
  ctx.fill();

  // Pallu gold border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-42, -35);
  ctx.lineTo(25, 140);
  ctx.stroke();

  // Saree bottom gold border
  ctx.fillStyle = '#d4af37';
  ctx.fillRect(-48, 170, 96, 6);

  // Arms / Hands
  if (options.holdingButtonPhone) {
    // Left hand down
    ctx.fillStyle = '#7d5c9c';
    ctx.fillRect(-56, -30, 16, 75);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-48, 50, 10, 0, Math.PI * 2);
    ctx.fill();

    // Right arm holding button phone towards Naim
    ctx.save();
    ctx.translate(35, -20);
    ctx.rotate(0.3);
    ctx.fillStyle = '#7d5c9c';
    ctx.beginPath();
    ctx.roundRect(0, -10, 80, 18, 6);
    ctx.fill();
    ctx.translate(80, 0);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(6, 0, 11, 0, Math.PI * 2);
    ctx.fill();

    // Button phone in hand
    ctx.fillStyle = '#2d333b';
    ctx.beginPath();
    ctx.roundRect(-2, -30, 24, 46, 4);
    ctx.fill();
    ctx.fillStyle = '#8bd48b'; // retro green lcd
    ctx.fillRect(1, -26, 18, 20);
    ctx.restore();
  } else {
    ctx.fillStyle = '#7d5c9c';
    ctx.fillRect(-56, -30, 16, 80);
    ctx.fillRect(40, -30, 16, 80);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-48, 55, 10, 0, Math.PI * 2);
    ctx.arc(48, 55, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-10, -60, 20, 25);

  // Black Hijab Cap / inner hijab
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.ellipse(0, -85, 42, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Face inside Hijab
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -82, 32, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hijab Drape / Hood (Lavender)
  ctx.strokeStyle = '#9b80b5';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(0, -86, 38, 0.85 * Math.PI, 2.15 * Math.PI);
  ctx.stroke();

  // Eyebrows
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  if (expr === 'guilty') {
    // downcast worried brows
    ctx.beginPath();
    ctx.moveTo(-20, -96);
    ctx.lineTo(-6, -92);
    ctx.moveTo(20, -96);
    ctx.lineTo(6, -92);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-20, -94);
    ctx.lineTo(-6, -96);
    ctx.moveTo(20, -94);
    ctx.lineTo(6, -96);
    ctx.stroke();
  }

  // Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-14, -84, 7, 7 * blink, 0, 0, Math.PI * 2);
  ctx.ellipse(14, -84, 7, 7 * blink, 0, 0, Math.PI * 2);
  ctx.fill();

  if (blink > 0.3) {
    ctx.fillStyle = '#1e1c1b';
    const lookY = (expr === 'guilty') ? -82 : -84;
    ctx.beginPath();
    ctx.arc(-14, lookY, 3.5, 0, Math.PI * 2);
    ctx.arc(14, lookY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose
  ctx.fillStyle = '#b57948';
  ctx.beginPath();
  ctx.arc(0, -78, 3, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  if (expr === 'talking') {
    ctx.fillStyle = '#5c1f1f';
    ctx.beginPath();
    ctx.ellipse(0, -68, 6, 5 + Math.sin(t * 8) * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'guilty') {
    ctx.strokeStyle = '#5c1f1f';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -64, 7, 1.2 * Math.PI, 1.8 * Math.PI);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#5c1f1f';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -72, 8, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawUncle(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Lungi (Green checkered)
  ctx.fillStyle = '#23593b';
  ctx.beginPath();
  ctx.roundRect(-42, 60, 84, 140, [0, 0, 6, 6]);
  ctx.fill();

  // Lungi stripes
  ctx.strokeStyle = '#3e875d';
  ctx.lineWidth = 2.5;
  for (let ly = 75; ly <= 190; ly += 20) {
    ctx.beginPath();
    ctx.moveTo(-40, ly);
    ctx.lineTo(40, ly);
    ctx.stroke();
  }
  for (let lx = -30; lx <= 30; lx += 20) {
    ctx.beginPath();
    ctx.moveTo(lx, 60);
    ctx.lineTo(lx, 200);
    ctx.stroke();
  }

  // White Kurta / Punjabi
  ctx.fillStyle = '#f5f6f8';
  ctx.beginPath();
  ctx.roundRect(-45, -50, 90, 115, [10, 10, 0, 0]);
  ctx.fill();

  // Kurta buttons
  ctx.fillStyle = '#9ca3af';
  for (let by = -30; by <= 30; by += 20) {
    ctx.beginPath();
    ctx.arc(0, by, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Arms
  ctx.fillStyle = '#e8ebee';
  ctx.fillRect(-56, -45, 16, 90);
  ctx.fillRect(40, -45, 16, 90);
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.arc(-48, 50, 10, 0, Math.PI * 2);
  ctx.arc(48, 50, 10, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-11, -70, 22, 22);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -95, 38, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Beard
  ctx.fillStyle = '#dcdfe4';
  ctx.beginPath();
  ctx.arc(0, -90, 36, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineTo(0, -45);
  ctx.closePath();
  ctx.fill();

  // White Islamic Cap (Tupi)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-36, -135, 72, 35, [18, 18, 4, 4]);
  ctx.fill();
  // Tupi lace pattern
  ctx.strokeStyle = '#d0d5dc';
  ctx.lineWidth = 1.5;
  for (let tx = -28; tx <= 28; tx += 10) {
    ctx.beginPath();
    ctx.arc(tx, -118, 2.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Eyebrows (Grey)
  ctx.strokeStyle = '#9ca3af';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-22, -108);
  ctx.lineTo(-6, -107);
  ctx.moveTo(22, -108);
  ctx.lineTo(6, -107);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-14, -98, 4, 0, Math.PI * 2);
  ctx.arc(14, -98, 4, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = '#b57948';
  ctx.beginPath();
  ctx.arc(0, -92, 4, 0, Math.PI * 2);
  ctx.fill();

  // Mouth talking
  ctx.fillStyle = '#5c1f1f';
  ctx.beginPath();
  ctx.ellipse(0, -78, 6, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawChachi(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Orange Saree Body
  ctx.fillStyle = '#e67a28';
  ctx.beginPath();
  ctx.roundRect(-44, -40, 88, 220, [12, 12, 0, 0]);
  ctx.fill();

  // Saree Pallu / Anchal draped
  ctx.fillStyle = '#c75810';
  ctx.beginPath();
  ctx.moveTo(-38, -35);
  ctx.lineTo(20, 140);
  ctx.lineTo(40, 130);
  ctx.lineTo(-15, -35);
  ctx.closePath();
  ctx.fill();

  // Gold key bunch tucked at waist
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(28, 125, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(28, 131);
  ctx.lineTo(26, 145);
  ctx.moveTo(31, 130);
  ctx.lineTo(33, 142);
  ctx.stroke();

  // Arms
  ctx.fillStyle = '#c75810';
  ctx.fillRect(-54, -30, 16, 80);
  ctx.fillRect(38, -30, 16, 80);
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.arc(-46, 55, 10, 0, Math.PI * 2);
  ctx.arc(46, 55, 10, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-10, -60, 20, 25);

  // Black inner Hijab
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.ellipse(0, -85, 40, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  // Face
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -82, 30, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  // Orange Saree Hood
  ctx.strokeStyle = '#e67a28';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(0, -85, 36, 0.85 * Math.PI, 2.15 * Math.PI);
  ctx.stroke();

  // Eyebrows (bold styled)
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-18, -94);
  ctx.lineTo(-6, -92);
  ctx.moveTo(18, -94);
  ctx.lineTo(6, -92);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-12, -84, 6.5, 6.5, 0, 0, Math.PI * 2);
  ctx.ellipse(12, -84, 6.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-11, -84, 3.5, 0, Math.PI * 2);
  ctx.arc(13, -84, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Mouth talking
  ctx.fillStyle = '#5c1f1f';
  ctx.beginPath();
  ctx.ellipse(0, -68, 6, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBabu(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Blue Jeans
  ctx.fillStyle = '#2c4365';
  ctx.fillRect(-24, 45, 20, 140);
  ctx.fillRect(4, 45, 20, 140);

  // Shoes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-14, 185, 14, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 185, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yellow T-shirt
  ctx.fillStyle = '#e8b835';
  ctx.beginPath();
  ctx.roundRect(-38, -55, 76, 105, [10, 10, 4, 4]);
  ctx.fill();

  // Graphic symbol on t-shirt
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-12, -15);
  ctx.lineTo(0, -5);
  ctx.lineTo(12, -15);
  ctx.stroke();

  // Arms
  if (options.raisedVisa) {
    // Left arm down
    ctx.fillStyle = '#e8b835';
    ctx.fillRect(-48, -50, 15, 70);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-41, 25, 9, 0, Math.PI * 2);
    ctx.fill();

    // Right arm raised holding Saudi Visa paper
    ctx.save();
    ctx.translate(30, -45);
    ctx.rotate(-0.85);
    ctx.fillStyle = '#e8b835';
    ctx.fillRect(0, -8, 75, 16);
    ctx.translate(75, 0);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(5, 0, 10, 0, Math.PI * 2);
    ctx.fill();

    // Visa booklet
    ctx.fillStyle = '#d9b68a';
    ctx.beginPath();
    ctx.roundRect(-4, -28, 22, 36, 3);
    ctx.fill();
    ctx.fillStyle = '#2d572c'; // green emblem
    ctx.fillRect(2, -20, 10, 10);
    ctx.restore();
  } else {
    ctx.fillStyle = '#e8b835';
    ctx.fillRect(-48, -50, 15, 75);
    ctx.fillRect(33, -50, 15, 75);
    ctx.fillStyle = '#c68b59';
    ctx.beginPath();
    ctx.arc(-41, 30, 9, 0, Math.PI * 2);
    ctx.arc(41, 30, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-10, -75, 20, 22);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -100, 34, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Curly Black Hair
  ctx.fillStyle = '#1e1c1b';
  for (let a = 0; a < Math.PI; a += 0.28) {
    const hx = Math.cos(a + Math.PI) * 35;
    const hy = -100 + Math.sin(a + Math.PI) * 35;
    ctx.beginPath();
    ctx.arc(hx, hy, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyebrows
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-20, -112);
  ctx.lineTo(-6, -110);
  ctx.moveTo(20, -112);
  ctx.lineTo(6, -110);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-12, -100, 7, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(12, -100, 7, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-12, -100, 3.5, 0, Math.PI * 2);
  ctx.arc(12, -100, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.fillStyle = '#5c1f1f';
  ctx.beginPath();
  ctx.ellipse(0, -84, 6, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawRafikBhai(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Dark Formal Pants
  ctx.fillStyle = '#222831';
  ctx.fillRect(-26, 50, 22, 140);
  ctx.fillRect(4, 50, 22, 140);

  // Grey Panjabi/Kurta
  ctx.fillStyle = '#8e9aa8';
  ctx.beginPath();
  ctx.roundRect(-44, -55, 88, 115, [10, 10, 0, 0]);
  ctx.fill();

  // Kurta buttons
  ctx.fillStyle = '#ffffff';
  for (let by = -35; by <= 25; by += 20) {
    ctx.beginPath();
    ctx.arc(0, by, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Arms
  ctx.fillStyle = '#7a8694';
  ctx.fillRect(-56, -50, 16, 90);
  ctx.fillRect(40, -50, 16, 90);
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.arc(-48, 45, 10, 0, Math.PI * 2);
  ctx.arc(48, 45, 10, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = '#b57948';
  ctx.fillRect(-11, -75, 22, 22);

  // Head
  ctx.fillStyle = '#c68b59';
  ctx.beginPath();
  ctx.ellipse(0, -105, 38, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Silver Grey Hair
  ctx.fillStyle = '#a2aab5';
  ctx.beginPath();
  ctx.ellipse(0, -132, 40, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Silver Grey Beard
  ctx.beginPath();
  ctx.arc(0, -98, 36, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineTo(0, -60);
  ctx.closePath();
  ctx.fill();

  // Spectacles / Glasses
  ctx.strokeStyle = '#1e1c1b';
  ctx.lineWidth = 3;
  ctx.strokeRect(-26, -116, 20, 16);
  ctx.strokeRect(6, -116, 20, 16);
  ctx.beginPath();
  ctx.moveTo(-6, -108);
  ctx.lineTo(6, -108);
  ctx.stroke();

  // Eyes behind glasses
  ctx.fillStyle = '#1e1c1b';
  ctx.beginPath();
  ctx.arc(-16, -108, 3.5, 0, Math.PI * 2);
  ctx.arc(16, -108, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Mouth talking
  ctx.fillStyle = '#5c1f1f';
  ctx.beginPath();
  ctx.ellipse(0, -88, 7, 5 + Math.sin(t * 7) * 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Retro Button Phone with Cracked Speaker Grille
function drawButtonPhoneDetailed(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Phone Body
  ctx.fillStyle = '#2d333b';
  ctx.beginPath();
  ctx.roundRect(-90, -180, 180, 360, 28);
  ctx.fill();
  ctx.strokeStyle = '#444c56';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Top Speaker Grille
  ctx.fillStyle = '#1c2128';
  ctx.beginPath();
  ctx.roundRect(-60, -165, 120, 32, 8);
  ctx.fill();

  // Speaker holes
  ctx.fillStyle = '#444c56';
  for (let r = -158; r <= -142; r += 8) {
    for (let c = -45; c <= 45; c += 15) {
      ctx.beginPath();
      ctx.arc(c, r, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Speaker Crack Mark (Crossed zigzag white crack)
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-18, -162);
  ctx.lineTo(20, -138);
  ctx.moveTo(15, -162);
  ctx.lineTo(-12, -138);
  ctx.stroke();

  // Radiating Sound Waves from Cracked Speaker!
  if (options.radiatingWaves) {
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.85)';
    ctx.lineWidth = 4;
    for (let w = 1; w <= 3; w++) {
      const waveR = 40 + w * 28 + (t * 40) % 35;
      const waveAlpha = Math.max(0, 1 - (w * 0.25));
      ctx.strokeStyle = `rgba(255, 215, 0, ${waveAlpha})`;
      ctx.beginPath();
      ctx.arc(0, -150, waveR, 1.2 * Math.PI, 1.8 * Math.PI);
      ctx.stroke();
    }
  }

  // Retro Green Monochrome LCD Screen
  ctx.fillStyle = '#a6d9a6';
  ctx.beginPath();
  ctx.roundRect(-70, -118, 140, 120, 8);
  ctx.fill();
  ctx.strokeStyle = '#223022';
  ctx.lineWidth = 3;
  ctx.stroke();

  // LCD Text / Content
  ctx.fillStyle = '#1e331e';
  ctx.font = 'bold 18px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('কল চলছে...', 0, -68);
  ctx.font = 'bold 22px "Nirmala UI", sans-serif';
  ctx.fillText('খালা', 0, -32);

  // Keypad
  const keyW = 38;
  const keyH = 26;
  const startX = -50;
  const startY = 18;
  const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

  labels.forEach((lbl, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const kx = startX + col * 50;
    const ky = startY + row * 34;

    ctx.fillStyle = '#f0f3f6';
    ctx.beginPath();
    ctx.roundRect(kx - keyW/2, ky - keyH/2, keyW, keyH, 6);
    ctx.fill();

    ctx.fillStyle = '#24292f';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lbl, kx, ky + 5);
  });

  ctx.restore();
}

// Smartphone Incoming / In-Call UI
function drawSmartPhoneDetailed(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const t = options.time || 0;

  // Phone outer body
  ctx.fillStyle = '#111418';
  ctx.beginPath();
  ctx.roundRect(-160, -320, 320, 640, 42);
  ctx.fill();
  ctx.strokeStyle = '#333b47';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Screen background (Dark forest/teal green)
  ctx.fillStyle = '#193326';
  ctx.beginPath();
  ctx.roundRect(-148, -305, 296, 610, 32);
  ctx.fill();

  // Speaker & front camera notch
  ctx.fillStyle = '#0a0d10';
  ctx.beginPath();
  ctx.roundRect(-50, -300, 100, 18, 9);
  ctx.fill();
  ctx.fillStyle = '#1e2430';
  ctx.beginPath();
  ctx.arc(30, -291, 5, 0, Math.PI * 2);
  ctx.fill();

  // Concentric audio sound waves if speaker on
  if (options.speakerWaves) {
    for (let w = 1; w <= 3; w++) {
      const rad = 60 + w * 35 + (t * 50) % 40;
      ctx.strokeStyle = 'rgba(255, 220, 90, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -90, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Caller avatar circle
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.beginPath();
  ctx.arc(0, -90, 65, 0, Math.PI * 2);
  ctx.fill();

  if (options.caller === 'babu') {
    // Babu avatar
    drawBabu(ctx, 0, -25, 0.55, { time: t });
  } else if (options.caller === 'khala') {
    // Khala avatar
    drawChachi(ctx, 0, -20, 0.55, { time: t });
  }

  // Caller Name
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(options.callerName || 'বাবু', 0, 15);

  // Status subtitle
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '22px "Nirmala UI", sans-serif';
  ctx.fillText(options.callStatus || 'ইনকামিং কল...', 0, 52);

  // Action Buttons (Red decline, Green accept)
  // Decline (Red)
  ctx.fillStyle = '#eb3b5a';
  ctx.beginPath();
  ctx.arc(-70, 180, 36, 0, Math.PI * 2);
  ctx.fill();
  // Phone icon decline
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-70, 180, 16, 0.8 * Math.PI, 1.2 * Math.PI);
  ctx.stroke();

  // Accept (Green)
  ctx.fillStyle = '#20bf6b';
  ctx.beginPath();
  ctx.arc(70, 180, 36, 0, Math.PI * 2);
  ctx.fill();
  // Phone icon accept
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(70, 180, 16, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

// 48 Laws of Power Book
function drawBook48Laws(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.roundRect(-100, -150, 215, 320, 12);
  ctx.fill();

  // Leather book cover
  ctx.fillStyle = '#7a1c1c';
  ctx.beginPath();
  ctx.roundRect(-110, -160, 220, 320, 10);
  ctx.fill();

  // Gold embossed frame
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(-92, -142, 184, 284);

  // Gold typography
  ctx.fillStyle = '#ffd700';
  ctx.textAlign = 'center';
  ctx.font = 'bold 22px serif';
  ctx.fillText('ROBERT GREENE', 0, -100);

  ctx.font = 'bold 64px serif';
  ctx.fillText('48', 0, -25);

  ctx.font = 'bold 24px serif';
  ctx.fillText('LAWS OF', 0, 25);
  ctx.fillText('POWER', 0, 60);

  // Medallion circle
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 95, 14, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

// Bedroom Background
function drawBedroomBackground(ctx, w, h, isNight = false) {
  // Walls
  ctx.fillStyle = isNight ? '#16222f' : '#2b4455';
  ctx.fillRect(0, 0, w, h);

  // Wall vertical wallpaper stripes
  ctx.strokeStyle = isNight ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 14;
  for (let x = 0; x < w; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h * 0.65);
    ctx.stroke();
  }

  // Wooden Floor
  ctx.fillStyle = isNight ? '#3a2518' : '#734d31';
  ctx.fillRect(0, h * 0.65, w, h * 0.35);

  // Baseboard trim
  ctx.fillStyle = isNight ? '#22150d' : '#4d301b';
  ctx.fillRect(0, h * 0.65 - 12, w, 16);

  // Window with blinds
  ctx.save();
  ctx.translate(80, 180);
  ctx.fillStyle = '#5c3d26'; // window frame
  ctx.fillRect(0, 0, 180, 220);
  ctx.fillStyle = isNight ? '#0b131e' : '#87ceeb'; // sky
  ctx.fillRect(12, 12, 156, 196);

  if (isNight) {
    // Moon
    ctx.fillStyle = '#fffae6';
    ctx.beginPath();
    ctx.arc(120, 60, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b131e';
    ctx.beginPath();
    ctx.arc(114, 55, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // White window blinds louvers
  ctx.fillStyle = '#f0f4f8';
  for (let ly = 20; ly <= 195; ly += 14) {
    ctx.fillRect(14, ly, 152, 4);
  }
  ctx.restore();

  // Wall Calendar
  ctx.save();
  ctx.translate(320, 180);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 90, 110);
  ctx.fillStyle = '#eb3b5a'; // red month header
  ctx.fillRect(0, 0, 90, 32);
  // calendar grid dots
  ctx.fillStyle = '#a5b1c2';
  for (let cy = 44; cy <= 95; cy += 14) {
    for (let cx = 14; cx <= 76; cx += 15) {
      ctx.fillRect(cx, cy, 6, 6);
    }
  }
  ctx.restore();

  // Steel Almirah / Wardrobe
  ctx.save();
  ctx.translate(470, 180);
  ctx.fillStyle = '#7a8594';
  ctx.fillRect(0, 0, 190, 480);
  // Almirah 2 doors divider
  ctx.fillStyle = '#57606f';
  ctx.fillRect(94, 0, 4, 480);
  // Door handles
  ctx.fillStyle = '#2f3542';
  ctx.fillRect(80, 220, 8, 40);
  ctx.fillRect(104, 220, 8, 40);
  ctx.restore();

  // Bed edge on left
  ctx.fillStyle = '#53351f';
  ctx.fillRect(0, h * 0.58, 220, 20);
  ctx.fillStyle = '#dcd6cd';
  ctx.fillRect(0, h * 0.55, 210, 35);
}

// Office Room Background
function drawOfficeBackground(ctx, w, h) {
  // Wall
  ctx.fillStyle = '#f0f3f6';
  ctx.fillRect(0, 0, w, h);

  // Panoramic Window on left
  ctx.fillStyle = '#d0dbe5';
  ctx.fillRect(60, 120, 220, 260);
  // Skyscrapers silhouette
  ctx.fillStyle = '#8ea1b4';
  ctx.fillRect(80, 220, 40, 160);
  ctx.fillRect(130, 180, 45, 200);
  ctx.fillRect(185, 250, 40, 130);
  ctx.fillRect(235, 200, 35, 180);

  // Bookshelf on right
  ctx.fillStyle = '#8c593b';
  ctx.fillRect(440, 100, 220, 360);
  // shelves
  ctx.fillStyle = '#5e3a24';
  for (let sy = 180; sy <= 420; sy += 80) {
    ctx.fillRect(440, sy, 220, 12);
  }
  // Colorful book spines
  const colors = ['#eb3b5a', '#20bf6b', '#fa8231', '#4b7bec', '#8854d0', '#fed330', '#2bcbba'];
  for (let row = 0; row < 4; row++) {
    const by = 112 + row * 80;
    let bx = 450;
    for (let b = 0; b < 10; b++) {
      ctx.fillStyle = colors[(b + row * 3) % colors.length];
      const bw = 14 + (b % 3) * 3;
      ctx.fillRect(bx, by, bw, 68);
      bx += bw + 4;
    }
  }

  // Wooden Floor
  ctx.fillStyle = '#b38e74';
  ctx.fillRect(0, h * 0.65, w, h * 0.35);

  // Office desk
  ctx.fillStyle = '#613f27';
  ctx.fillRect(120, h * 0.52, 480, 18);
  // desk legs
  ctx.fillRect(140, h * 0.52 + 18, 18, 140);
  ctx.fillRect(560, h * 0.52 + 18, 18, 140);

  // Laptop on desk
  ctx.fillStyle = '#2d3436';
  ctx.fillRect(410, h * 0.52 - 70, 95, 65);
  ctx.fillStyle = '#4da3ff';
  ctx.fillRect(416, h * 0.52 - 65, 83, 55);
}

// Top Category / Story Header Card (Golden & Emerald)
function drawTopHeaderBox(ctx, title, subtitle) {
  ctx.save();
  const boxW = 580;
  const boxH = subtitle ? 120 : 80;
  const boxX = (720 - boxW) / 2;
  const boxY = 85;

  // Box shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.roundRect(boxX + 4, boxY + 6, boxW, boxH, 16);
  ctx.fill();

  // Dark emerald green card
  ctx.fillStyle = '#16382a';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 16);
  ctx.fill();

  // Gold border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 360, boxY + (subtitle ? 48 : 52));

  // Subtitle
  if (subtitle) {
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 30px "Nirmala UI", sans-serif';
    ctx.fillText(subtitle, 360, boxY + 92);
  }

  ctx.restore();
}

// Subtitle Pill Overlay (Bottom)
function drawSubtitlePill(ctx, text, subBadge = null) {
  if (!text) return;

  ctx.save();
  const lines = text.split('\n');
  const fontSize = 34;
  const lineH = 46;
  const totalH = lines.length * lineH + 26;
  const subY = 930;

  // Measure max width
  ctx.font = `bold ${fontSize}px "Nirmala UI", sans-serif`;
  let maxW = 340;
  lines.forEach(l => {
    const w = ctx.measureText(l).width + 60;
    if (w > maxW) maxW = w;
  });
  if (maxW > 680) maxW = 680;

  const subX = (720 - maxW) / 2;

  // Pill background
  ctx.fillStyle = 'rgba(18, 22, 28, 0.92)';
  ctx.beginPath();
  ctx.roundRect(subX, subY, maxW, totalH, 16);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Render text with golden highlight
  ctx.textAlign = 'center';
  lines.forEach((line, idx) => {
    const ly = subY + 38 + idx * lineH;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(line, 360, ly);
  });

  // Optional secondary sub-badge below
  if (subBadge) {
    ctx.fillStyle = 'rgba(22, 56, 42, 0.95)';
    const bW = ctx.measureText(subBadge).width + 36;
    ctx.beginPath();
    ctx.roundRect((720 - bW) / 2, subY + totalH + 10, bW, 40, 8);
    ctx.fill();
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 22px "Nirmala UI", sans-serif';
    ctx.fillText(subBadge, 360, subY + totalH + 37);
  }

  ctx.restore();
}

// Day of Week Selector Pills: [সোম] [বুধ] [শুক্র]
function drawDaySelector(ctx, activeDay) {
  ctx.save();
  const days = [
    { id: 'som', label: 'সোম' },
    { id: 'budh', label: 'বুধ' },
    { id: 'shukro', label: 'শুক্র' }
  ];

  const pillW = 85;
  const pillH = 46;
  const gap = 16;
  const totalW = days.length * pillW + (days.length - 1) * gap;
  const startX = (720 - totalW) / 2;
  const startY = 110;

  days.forEach((d, i) => {
    const px = startX + i * (pillW + gap);
    const isActive = (d.id === activeDay);

    ctx.fillStyle = isActive ? '#f59e0b' : '#334155';
    ctx.beginPath();
    ctx.roundRect(px, startY, pillW, pillH, 23);
    ctx.fill();

    if (isActive) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    ctx.fillStyle = isActive ? '#1e293b' : '#cbd5e1';
    ctx.font = 'bold 24px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(d.label, px + pillW / 2, startY + 32);
  });

  ctx.restore();
}

// Floating thought bubble
function drawThoughtBubble(ctx, x, y, text) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#2d3436';
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.ellipse(x, y, 65, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Little trailing circles
  ctx.beginPath();
  ctx.arc(x - 20, y + 42, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x - 30, y + 56, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Text
  ctx.fillStyle = '#16382a';
  ctx.font = 'bold 26px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 9);

  ctx.restore();
}

// Gold Badge Pill (Header Tag)
function drawTagBadge(ctx, text, x = 360, y = 140, bg = '#5c2d1b') {
  ctx.save();
  ctx.font = 'bold 24px "Nirmala UI", sans-serif';
  const textW = ctx.measureText(text).width;
  const bw = textW + 36;
  const bh = 46;

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(x - bw/2, y - bh/2, bw, bh, 10);
  ctx.fill();

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 8);
  ctx.restore();
}

// Export for node or browser
if (typeof module !== 'undefined') {
  module.exports = {
    drawNaim,
    drawMother,
    drawUncle,
    drawChachi,
    drawBabu,
    drawRafikBhai,
    drawButtonPhoneDetailed,
    drawSmartPhoneDetailed,
    drawBook48Laws,
    drawBedroomBackground,
    drawOfficeBackground,
    drawTopHeaderBox,
    drawSubtitlePill,
    drawDaySelector,
    drawThoughtBubble,
    drawTagBadge
  };
}
