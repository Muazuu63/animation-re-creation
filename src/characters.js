// Reusable vector character definitions for 2D animation
// Resolution baseline: 720 x 1280 (9:16 vertical)

function drawTakaNote(ctx, x, y, width = 85, height = 48, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  // Banknote base
  ctx.fillStyle = '#488AC7';
  ctx.beginPath();
  ctx.roundRect(-width / 2, -height / 2, width, height, 4);
  ctx.fill();

  // Outer border line
  ctx.strokeStyle = '#6FAFE0';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-width / 2 + 3, -height / 2 + 3, width - 6, height - 6);

  // Watermark circle
  ctx.fillStyle = '#62A1DB';
  ctx.beginPath();
  ctx.arc(-width * 0.18, 0, height * 0.32, 0, Math.PI * 2);
  ctx.fill();

  // 100 Bengali text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 14px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('১০০', width * 0.22, 0);

  ctx.restore();
}

function drawProtagonist(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0,
  armAction = 'idle',
  emotion = 'normal',
  flip = false
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((flip ? -1 : 1) * scale, scale);

  const skinColor = '#E0A882';
  const shirtColor = '#4B87C3';
  const pantsColor = '#252C37';
  const hairColor = '#1A1818';

  // --- LEGS & PANTS ---
  ctx.fillStyle = pantsColor;
  ctx.fillRect(-36, 120, 28, 160);
  ctx.fillRect(8, 120, 28, 160);

  // Shoes
  ctx.fillStyle = '#141416';
  ctx.beginPath();
  ctx.ellipse(-22, 280, 20, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(22, 280, 20, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // --- BODY & SHIRT ---
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.moveTo(-52, -20);
  ctx.lineTo(52, -20);
  ctx.lineTo(56, 130);
  ctx.lineTo(-56, 130);
  ctx.closePath();
  ctx.fill();

  // Collar
  ctx.fillStyle = '#3970A3';
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.lineTo(-18, -25);
  ctx.lineTo(18, -25);
  ctx.closePath();
  ctx.fill();

  // Center seam
  ctx.strokeStyle = '#3970A3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.lineTo(0, 130);
  ctx.stroke();

  // --- ARMS ---
  // Left arm
  ctx.fillStyle = shirtColor;
  ctx.fillRect(-70, -18, 22, 95);
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(-69, 77, 20, 42, 8);
  ctx.fill();

  // Right arm
  if (armAction === 'reach_right') {
    ctx.fillStyle = shirtColor;
    ctx.fillRect(45, -18, 110, 24);
    ctx.fillStyle = skinColor;
    ctx.save();
    ctx.translate(155, -6);
    ctx.beginPath();
    ctx.roundRect(0, 0, 22, 45, 8);
    ctx.fill();
    drawTakaNote(ctx, 40, 16, 75, 42, -0.15);
    ctx.restore();
  } else if (armAction === 'hold_phone') {
    ctx.fillStyle = shirtColor;
    ctx.fillRect(45, -15, 22, 75);
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(46, 60, 20, 30, 8);
    ctx.fill();
    // Phone
    ctx.fillStyle = '#111216';
    ctx.beginPath();
    ctx.roundRect(46, 30, 36, 70, 7);
    ctx.fill();
    ctx.fillStyle = '#3A4B5F';
    ctx.beginPath();
    ctx.roundRect(49, 34, 30, 62, 5);
    ctx.fill();
  } else if (armAction === 'reach_front') {
    ctx.fillStyle = shirtColor;
    ctx.fillRect(45, -18, 125, 26);
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(170, -16, 24, 40, 10);
    ctx.fill();
    drawTakaNote(ctx, 220, 5, 95, 54, 0.05);
  } else {
    ctx.fillStyle = shirtColor;
    ctx.fillRect(48, -18, 22, 95);
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(49, 77, 20, 42, 8);
    ctx.fill();
  }

  // --- NECK ---
  ctx.fillStyle = skinColor;
  ctx.fillRect(-14, -45, 28, 28);

  // --- HEAD & FACE ---
  // Hair Back / Silhouette
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -92, 53, 0, Math.PI * 2);
  ctx.fill();

  // Face Skin Oval (positioned to reveal hair only on top/back)
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.ellipse(0, -82, 48, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // Front Hairline (neat curve on top of forehead)
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -98, 51, Math.PI * 1.05, Math.PI * 1.95);
  ctx.bezierCurveTo(45, -112, 0, -118, -45, -112);
  ctx.closePath();
  ctx.fill();

  // Eyebrows
  ctx.fillStyle = hairColor;
  if (emotion === 'concerned') {
    ctx.fillRect(-34, -104, 20, 4);
    ctx.fillRect(14, -104, 20, 4);
  } else {
    ctx.fillRect(-34, -102, 20, 4);
    ctx.fillRect(14, -102, 20, 4);
  }

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = hairColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-32, -88); ctx.lineTo(-14, -88);
    ctx.moveTo(14, -88); ctx.lineTo(32, -88);
    ctx.stroke();
  } else {
    // White
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-23, -88, 10, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(23, -88, 10, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    // Iris
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-23, -88, 6, 0, Math.PI * 2);
    ctx.arc(23, -88, 6, 0, Math.PI * 2);
    ctx.fill();
    // Highlight
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-25, -90, 2, 0, Math.PI * 2);
    ctx.arc(21, -90, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose
  ctx.strokeStyle = '#BD855E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -78, 3, 0, Math.PI);
  ctx.stroke();

  // Mouth
  if (talking > 0.2) {
    ctx.fillStyle = '#873B32';
    ctx.strokeStyle = '#1A1818';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, -64, 8, 4 + talking * 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#1A1818';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -72, 10, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawBeggar(ctx, {
  x, y, scale = 1,
  blink = 0,
  talking = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#B8825E';
  const robeColor = '#8A715C';
  const hairColor = '#E2DFDC';

  // Red mat
  ctx.fillStyle = '#AA3D2C';
  ctx.fillRect(-120, 160, 240, 45);

  // Bowl
  ctx.fillStyle = '#C8CCD2';
  ctx.beginPath();
  ctx.ellipse(0, 172, 36, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9FA4AA';
  ctx.beginPath();
  ctx.ellipse(0, 170, 32, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Robe body
  ctx.fillStyle = robeColor;
  ctx.beginPath();
  ctx.moveTo(-56, 10);
  ctx.lineTo(56, 10);
  ctx.lineTo(64, 165);
  ctx.lineTo(-64, 165);
  ctx.closePath();
  ctx.fill();

  // Patch on robe
  ctx.fillStyle = '#BC9351';
  ctx.fillRect(18, 32, 24, 24);
  ctx.strokeStyle = '#634925';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 2]);
  ctx.strokeRect(18, 32, 24, 24);
  ctx.setLineDash([]);

  // Receiving left arm
  ctx.fillStyle = robeColor;
  ctx.save();
  ctx.translate(-45, 15);
  ctx.rotate(-0.4);
  ctx.fillRect(-70, -11, 75, 22);
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(-92, -9, 26, 18, 7);
  ctx.fill();
  ctx.restore();

  // Right arm down
  ctx.fillStyle = robeColor;
  ctx.fillRect(42, 15, 20, 75);
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(43, 85, 18, 28, 7);
  ctx.fill();

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-14, -15, 28, 25);

  // Grey Hair Back
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -60, 50, 0, Math.PI * 2);
  ctx.fill();

  // Face Skin
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.ellipse(0, -55, 42, 45, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Beard below chin
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.ellipse(0, -25, 36, 32, 0, 0, Math.PI);
  ctx.fill();

  // Eyebrows
  ctx.fillStyle = hairColor;
  ctx.fillRect(-28, -74, 18, 4);
  ctx.fillRect(10, -74, 18, 4);

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = '#4A3528';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-26, -58); ctx.lineTo(-10, -58);
    ctx.moveTo(10, -58); ctx.lineTo(26, -58);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-18, -58, 9, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(18, -58, 9, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#221915';
    ctx.beginPath();
    ctx.arc(-18, -58, 5, 0, Math.PI * 2);
    ctx.arc(18, -58, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.fillStyle = '#221915';
  ctx.beginPath();
  ctx.ellipse(0, -32, 7, 3 + talking * 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawHelperBoy(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0,
  holdBroom = false,
  sad = true
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#B87B57';
  const shirtColor = '#809F74';
  const pantsColor = '#6A5949';
  const hairColor = '#1F1A18';

  // Broom
  if (holdBroom) {
    ctx.save();
    ctx.translate(-75, 40);
    ctx.fillStyle = '#8B6538';
    ctx.fillRect(0, -120, 8, 250);
    ctx.fillStyle = '#BA984A';
    ctx.beginPath();
    ctx.moveTo(-25, 130);
    ctx.lineTo(33, 130);
    ctx.lineTo(40, 175);
    ctx.lineTo(-32, 175);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Legs
  ctx.fillStyle = pantsColor;
  ctx.fillRect(-28, 95, 22, 130);
  ctx.fillRect(6, 95, 22, 130);

  // Shoes
  ctx.fillStyle = '#161413';
  ctx.beginPath();
  ctx.ellipse(-17, 225, 16, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(17, 225, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.moveTo(-44, -20);
  ctx.lineTo(44, -20);
  ctx.lineTo(48, 105);
  ctx.lineTo(-48, 105);
  ctx.closePath();
  ctx.fill();

  // Stitched Pocket Patch
  ctx.fillStyle = '#C29853';
  ctx.fillRect(12, 10, 20, 20);
  ctx.strokeStyle = '#5E4221';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 2]);
  ctx.strokeRect(12, 10, 20, 20);
  ctx.setLineDash([]);

  // Arms
  ctx.fillStyle = shirtColor;
  ctx.fillRect(-58, -18, 18, 80);
  ctx.fillRect(40, -18, 18, 80);

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(-57, 60, 16, 32, 6);
  ctx.roundRect(41, 60, 16, 32, 6);
  ctx.fill();

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-11, -38, 22, 20);

  // Head Oval
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.ellipse(0, -75, 44, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spiky Hair on Top
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.moveTo(-44, -75);
  ctx.lineTo(-40, -112);
  ctx.lineTo(-24, -92);
  ctx.lineTo(-6, -122);
  ctx.lineTo(8, -96);
  ctx.lineTo(26, -118);
  ctx.lineTo(38, -94);
  ctx.lineTo(44, -75);
  ctx.bezierCurveTo(36, -92, 18, -100, 0, -100);
  ctx.bezierCurveTo(-18, -100, -36, -92, -44, -75);
  ctx.closePath();
  ctx.fill();

  // Eyebrows
  ctx.fillStyle = hairColor;
  if (sad) {
    ctx.save();
    ctx.translate(-20, -95);
    ctx.rotate(0.2);
    ctx.fillRect(-9, -2, 18, 3.5);
    ctx.restore();

    ctx.save();
    ctx.translate(20, -95);
    ctx.rotate(-0.2);
    ctx.fillRect(-9, -2, 18, 3.5);
    ctx.restore();
  } else {
    ctx.fillRect(-28, -94, 18, 3.5);
    ctx.fillRect(10, -94, 18, 3.5);
  }

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = hairColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-28, -80); ctx.lineTo(-10, -80);
    ctx.moveTo(10, -80); ctx.lineTo(28, -80);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-19, -80, 10, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(19, -80, 10, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-19, -80, 5.5, 0, Math.PI * 2);
    ctx.arc(19, -80, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-21, -82, 1.8, 0, Math.PI * 2);
    ctx.arc(17, -82, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#221915';
  ctx.lineWidth = 2;
  if (talking > 0.2) {
    ctx.fillStyle = '#7E3C36';
    ctx.beginPath();
    ctx.ellipse(0, -60, 6, 3 + talking * 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (sad) {
    ctx.beginPath();
    ctx.arc(0, -50, 8, 1.25 * Math.PI, 1.75 * Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, -66, 7, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawTakaNote,
    drawProtagonist,
    drawBeggar,
    drawHelperBoy
  };
}
