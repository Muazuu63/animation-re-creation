// Vector Characters & Elements for Sirajul Huq Matbor Animation
// Resolution: 720 x 1280 (Clean 2D: No watermarks, No logos, No text overlays)

function drawCookingPotStove(ctx, x, y, scale = 1, time = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Warm background glow
  const glow = ctx.createRadialGradient(0, 40, 20, 0, 40, 160);
  glow.addColorStop(0, 'rgba(255, 140, 0, 0.35)');
  glow.addColorStop(1, 'rgba(255, 69, 0, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 40, 160, 0, Math.PI * 2);
  ctx.fill();

  // Clay Stove Base (মাটির চুলা)
  ctx.fillStyle = '#B47B52';
  ctx.beginPath();
  ctx.moveTo(-110, 130);
  ctx.lineTo(110, 130);
  ctx.lineTo(85, 30);
  ctx.lineTo(-85, 30);
  ctx.closePath();
  ctx.fill();

  // Stove Mouth / Opening
  ctx.fillStyle = '#30180B';
  ctx.beginPath();
  ctx.roundRect(-55, 45, 110, 75, 12);
  ctx.fill();

  // Flickering Fire / Flame Tongues
  const f1 = Math.sin(time * 14) * 8;
  const f2 = Math.cos(time * 18) * 10;
  ctx.fillStyle = '#FF4500';
  ctx.beginPath();
  ctx.moveTo(-45, 120);
  ctx.lineTo(-20, 55 + f1);
  ctx.lineTo(0, 120);
  ctx.lineTo(20, 50 + f2);
  ctx.lineTo(45, 120);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFA500';
  ctx.beginPath();
  ctx.moveTo(-35, 120);
  ctx.lineTo(-12, 70 + f2);
  ctx.lineTo(0, 120);
  ctx.lineTo(12, 65 + f1);
  ctx.lineTo(35, 120);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFFF66';
  ctx.beginPath();
  ctx.moveTo(-20, 120);
  ctx.lineTo(0, 85 + f1 * 0.5);
  ctx.lineTo(20, 120);
  ctx.closePath();
  ctx.fill();

  // Big Cooking Handi (হাঁড়ি)
  // Pot Belly
  ctx.fillStyle = '#3E424B';
  ctx.beginPath();
  ctx.arc(0, -10, 80, 0, Math.PI * 2);
  ctx.fill();

  // Pot Rim & Lid
  ctx.fillStyle = '#4D535E';
  ctx.beginPath();
  ctx.ellipse(0, -78, 72, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2C3038';
  ctx.beginPath();
  ctx.ellipse(0, -82, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pot Lid Handle
  ctx.fillStyle = '#1F2228';
  ctx.beginPath();
  ctx.arc(0, -90, 8, 0, Math.PI * 2);
  ctx.fill();

  // Steam bubbles rising from lid
  for (let i = 0; i < 4; i++) {
    const st = (time * 1.5 + i * 0.7) % 2.8;
    const sy = -95 - st * 60;
    const sx = Math.sin(time * 3 + i) * 16;
    const sAlpha = Math.max(0, 1 - (st / 2.8)) * 0.45;
    const sRad = 12 + st * 10;
    ctx.fillStyle = `rgba(240, 240, 240, ${sAlpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sRad, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawSirajulHuqMatbor(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#D9A07A';
  const panjabi = '#F8F8F8';
  const hair = '#1F1E1D';

  // Legs / Pajama
  ctx.fillStyle = '#ECECEC';
  ctx.fillRect(-26, 110, 22, 120);
  ctx.fillRect(4, 110, 22, 120);

  // Shoes
  ctx.fillStyle = '#2D2825';
  ctx.beginPath();
  ctx.ellipse(-15, 230, 16, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(15, 230, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Panjabi / Kurta
  ctx.fillStyle = panjabi;
  ctx.beginPath();
  ctx.moveTo(-46, -15);
  ctx.lineTo(46, -15);
  ctx.lineTo(52, 125);
  ctx.lineTo(-52, 125);
  ctx.closePath();
  ctx.fill();

  // Center button strip & buttons
  ctx.strokeStyle = '#D5D5D5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -15); ctx.lineTo(0, 75);
  ctx.stroke();
  ctx.fillStyle = '#C89D6C';
  for (let by = 0; by <= 60; by += 20) {
    ctx.beginPath(); ctx.arc(0, by, 3, 0, Math.PI * 2); ctx.fill();
  }

  // Sleeves & Arms
  ctx.fillStyle = panjabi;
  ctx.fillRect(-62, -12, 18, 75);
  ctx.fillRect(44, -12, 18, 75);

  // Hands
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-60, 60, 14, 16, 4);
  ctx.roundRect(46, 60, 14, 16, 4);
  ctx.fill();

  // Neck
  ctx.fillStyle = skin;
  ctx.fillRect(-12, -38, 24, 25);

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -70, 44, 0, Math.PI * 2);
  ctx.fill();

  // White Islamic Topi (Cap)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -82, 43, Math.PI * 0.95, Math.PI * 2.05);
  ctx.lineTo(42, -75);
  ctx.lineTo(-42, -75);
  ctx.closePath();
  ctx.fill();
  // Topi subtle embroidery pattern
  ctx.strokeStyle = '#E0E0E0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-36, -78); ctx.lineTo(36, -78);
  ctx.stroke();

  // Ears
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(-44, -70, 7, 11, 0, 0, Math.PI * 2);
  ctx.ellipse(44, -70, 7, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & Eyebrows
  ctx.strokeStyle = hair;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-28, -80); ctx.lineTo(-10, -80);
  ctx.moveTo(10, -80); ctx.lineTo(28, -80);
  ctx.stroke();

  if (blink > 0.5) {
    ctx.beginPath();
    ctx.moveTo(-24, -70); ctx.lineTo(-10, -70);
    ctx.moveTo(10, -70); ctx.lineTo(24, -70);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-17, -70, 8, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(17, -70, 8, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1F1E1D';
    ctx.beginPath();
    ctx.arc(-17, -70, 5, 0, Math.PI * 2);
    ctx.arc(17, -70, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neat Moustache
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.ellipse(0, -56, 18, 6.5, 0, 0, Math.PI);
  ctx.fill();

  // Mouth
  if (talking > 0.2) {
    ctx.fillStyle = '#852A2A';
    ctx.beginPath();
    ctx.ellipse(0, -46, 6, 3 + talking * 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#852A2A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -45, 6, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawVillager(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0,
  shirtColor = '#2F7BB8',
  lungiColor = '#6E4528'
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#C28B62';
  const hair = '#181615';

  // Lungi
  ctx.fillStyle = lungiColor;
  ctx.fillRect(-28, 95, 56, 125);
  // Lungi check lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 2;
  for (let ly = 115; ly < 210; ly += 25) {
    ctx.beginPath(); ctx.moveTo(-28, ly); ctx.lineTo(28, ly); ctx.stroke();
  }

  // Feet
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(-14, 222, 12, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 222, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shirt
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.moveTo(-42, -15);
  ctx.lineTo(42, -15);
  ctx.lineTo(45, 100);
  ctx.lineTo(-45, 100);
  ctx.closePath();
  ctx.fill();

  // Sleeves
  ctx.fillRect(-56, -10, 16, 70);
  ctx.fillRect(40, -10, 16, 70);

  // Hands
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-54, 58, 12, 15, 3);
  ctx.roundRect(42, 58, 12, 15, 3);
  ctx.fill();

  // Neck & Head
  ctx.fillStyle = skin;
  ctx.fillRect(-11, -36, 22, 22);

  // Hair
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -72, 44, 0, Math.PI * 2);
  ctx.fill();

  // Face
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -66, 38, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair bangs
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -82, 40, Math.PI * 1.1, Math.PI * 1.9);
  ctx.bezierCurveTo(28, -90, 0, -96, -28, -90);
  ctx.closePath();
  ctx.fill();

  // Eyes & Eyebrows
  ctx.strokeStyle = hair;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-24, -76); ctx.lineTo(-8, -76);
  ctx.moveTo(8, -76); ctx.lineTo(24, -76);
  ctx.stroke();

  if (blink > 0.5) {
    ctx.beginPath();
    ctx.moveTo(-20, -66); ctx.lineTo(-8, -66);
    ctx.moveTo(8, -66); ctx.lineTo(20, -66);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-14, -66, 7, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(14, -66, 7, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.arc(-14, -66, 4.5, 0, Math.PI * 2);
    ctx.arc(14, -66, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moustache
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.ellipse(0, -53, 15, 5, 0, 0, Math.PI);
  ctx.fill();

  // Mouth
  if (talking > 0.2) {
    ctx.fillStyle = '#7C2D2D';
    ctx.beginPath();
    ctx.ellipse(0, -44, 5, 2.5 + talking * 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#7C2D2D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -43, 5, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawVillageGirl(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#D9A07A';
  const dress = '#E86A92'; // cute pink
  const hair = '#181615';

  // Legs & Shoes
  ctx.fillStyle = skin;
  ctx.fillRect(-16, 70, 10, 65);
  ctx.fillRect(6, 70, 10, 65);
  ctx.fillStyle = '#333';
  ctx.beginPath();
  ctx.ellipse(-11, 135, 9, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(11, 135, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Frock / Dress
  ctx.fillStyle = dress;
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(24, 0);
  ctx.lineTo(38, 75);
  ctx.lineTo(-38, 75);
  ctx.closePath();
  ctx.fill();

  // Golden sash / hem
  ctx.fillStyle = '#F5C542';
  ctx.fillRect(-38, 70, 76, 6);
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(15, 70);
  ctx.lineTo(24, 70);
  ctx.lineTo(-12, 0);
  ctx.closePath();
  ctx.fill();

  // Arms
  ctx.fillStyle = skin;
  ctx.fillRect(-32, 5, 8, 45);
  ctx.fillRect(24, 5, 8, 45);

  // Hair Bob
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -45, 34, 0, Math.PI * 2);
  ctx.fill();
  // Side hair bunches
  ctx.beginPath();
  ctx.arc(-26, -30, 14, 0, Math.PI * 2);
  ctx.arc(26, -30, 14, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -40, 28, 0, Math.PI * 2);
  ctx.fill();

  // Golden hairband
  ctx.strokeStyle = '#F5C542';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -48, 28, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  // Eyes (Large, anime/cartoon innocent eyes)
  if (blink > 0.5) {
    ctx.strokeStyle = hair;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -40); ctx.lineTo(-6, -40);
    ctx.moveTo(6, -40); ctx.lineTo(16, -40);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-11, -40, 7, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(11, -40, 7, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#261D19';
    ctx.beginPath();
    ctx.arc(-11, -40, 5, 0, Math.PI * 2);
    ctx.arc(11, -40, 5, 0, Math.PI * 2);
    ctx.fill();
    // Catchlight
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-9, -42, 2, 0, Math.PI * 2);
    ctx.arc(13, -42, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.fillStyle = '#C24D5F';
  ctx.beginPath();
  ctx.ellipse(0, -25, 4, 2 + talking * 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawQurbaniBull(ctx, x, y, scale = 1, time = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const black = '#222224';
  const horn = '#D0D0C8';

  // Tail swinging
  const tailAngle = Math.sin(time * 3) * 0.25;
  ctx.save();
  ctx.translate(-110, -20);
  ctx.rotate(tailAngle);
  ctx.strokeStyle = black;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-20, 40, -10, 80);
  ctx.stroke();
  // Tail tuft
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(-10, 82, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4 Legs
  ctx.fillStyle = black;
  ctx.fillRect(-80, 20, 18, 100);
  ctx.fillRect(-45, 20, 18, 100);
  ctx.fillRect(40, 20, 18, 100);
  ctx.fillRect(75, 20, 18, 100);
  // Hooves
  ctx.fillStyle = '#111';
  for (let lx of [-80, -45, 40, 75]) {
    ctx.fillRect(lx, 114, 18, 8);
  }

  // Massive Torso / Body
  ctx.fillStyle = black;
  ctx.beginPath();
  ctx.ellipse(0, 0, 115, 65, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bull Hump
  ctx.beginPath();
  ctx.ellipse(35, -60, 36, 26, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.ellipse(115, -45, 38, 30, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Curved Horns
  ctx.fillStyle = horn;
  // Left Horn
  ctx.beginPath();
  ctx.moveTo(110, -65);
  ctx.quadraticCurveTo(125, -105, 145, -95);
  ctx.quadraticCurveTo(128, -75, 118, -60);
  ctx.closePath();
  ctx.fill();
  // Right Horn
  ctx.beginPath();
  ctx.moveTo(95, -65);
  ctx.quadraticCurveTo(105, -100, 125, -90);
  ctx.quadraticCurveTo(112, -72, 102, -60);
  ctx.closePath();
  ctx.fill();

  // Ears
  ctx.fillStyle = black;
  ctx.beginPath();
  ctx.ellipse(88, -48, 16, 7, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // Snout / Muzzle
  ctx.fillStyle = '#4B423D';
  ctx.beginPath();
  ctx.ellipse(142, -35, 18, 15, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Nostril
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(146, -33, 4, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(120, -52, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(121, -52, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Decorative Garland around neck (Red & Yellow Beads)
  ctx.save();
  ctx.translate(85, -20);
  ctx.rotate(0.65);
  for (let i = 0; i < 9; i++) {
    const beadY = (i - 4) * 11;
    ctx.fillStyle = (i % 2 === 0) ? '#E63946' : '#FFD166';
    ctx.beginPath();
    ctx.arc(0, beadY, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

function drawMeatList(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // White Paper Sheet
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#D0D0D0';
  ctx.lineWidth = 2;
  ctx.fillRect(-35, -50, 70, 100);
  ctx.strokeRect(-35, -50, 70, 100);

  // Header banner / text simulation
  ctx.fillStyle = '#C8382B';
  ctx.fillRect(-28, -42, 56, 8);

  // Text bullet lines
  ctx.fillStyle = '#444444';
  ctx.fillRect(-28, -25, 45, 4);
  ctx.fillRect(-28, -12, 50, 4);
  ctx.fillRect(-28, 1, 40, 4);
  ctx.fillRect(-28, 14, 48, 4);
  ctx.fillRect(-28, 27, 35, 4);

  ctx.restore();
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawCookingPotStove,
    drawSirajulHuqMatbor,
    drawVillager,
    drawVillageGirl,
    drawQurbaniBull,
    drawMeatList
  };
}