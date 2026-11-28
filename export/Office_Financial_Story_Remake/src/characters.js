// Character vector drawing library for Office Financial Story (Saymon Alam Shuvo • 34)
// Vertical 9:16 (720x1280) canvas

export function drawShuvo(ctx, x, y, scale = 1, pose = 'idle', options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#c8916d';
  const hairColor = '#241a15';
  const shirtColor = options.shirtColor || '#ffffff';
  const tieColor = '#1e385b';
  const pantColor = '#2d3b48';
  const shoeColor = '#1a1f26';

  if (pose === 'sujood') {
    // Person in Sujood (prostration) on prayer mat
    ctx.fillStyle = '#ffffff'; // white kurta/shirt
    // Body curved in prostration
    ctx.beginPath();
    ctx.moveTo(35, 15);
    ctx.quadraticCurveTo(10, -25, -20, -10);
    ctx.quadraticCurveTo(-45, 10, -35, 20);
    ctx.quadraticCurveTo(-15, 25, 35, 20);
    ctx.closePath();
    ctx.fill();

    // Head on ground
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(42, 16, 14, 0, Math.PI * 2);
    ctx.fill();
    // Hair
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(42, 12, 15, Math.PI * 0.8, Math.PI * 2.2);
    ctx.fill();

    // Arms bent forward resting on ground
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(15, 10, 22, 10, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(36, 18, 5, 0, Math.PI * 2);
    ctx.fill();

    // Feet folded behind
    ctx.fillStyle = pantColor;
    ctx.fillRect(-50, 10, 18, 12);
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.ellipse(-52, 20, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return;
  }

  // Legs
  ctx.fillStyle = pantColor;
  ctx.fillRect(-14, 40, 12, 75);
  ctx.fillRect(2, 40, 12, 75);

  // Shoes
  ctx.fillStyle = shoeColor;
  ctx.beginPath();
  ctx.ellipse(-8, 115, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(8, 115, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso / Shirt
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-22, -30, 44, 72, 8);
  ctx.fill();

  // Tie
  if (!options.noTie) {
    ctx.fillStyle = tieColor;
    ctx.beginPath();
    ctx.moveTo(-4, -28);
    ctx.lineTo(4, -28);
    ctx.lineTo(6, 14);
    ctx.lineTo(0, 24);
    ctx.lineTo(-6, 14);
    ctx.closePath();
    ctx.fill();
  }

  // Collar
  ctx.fillStyle = '#e4ebf2';
  ctx.beginPath();
  ctx.moveTo(-10, -30);
  ctx.lineTo(0, -18);
  ctx.lineTo(10, -30);
  ctx.stroke();

  // Arms
  if (pose === 'phone') {
    // Left arm down
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-27, -25, 9, 55, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-22, 33, 5, 0, Math.PI * 2);
    ctx.fill();

    // Right arm holding phone
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(18, -25, 9, 35, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(18, -48, 8, 30, 4);
    ctx.fill();
    // Smartphone
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.roundRect(17, -54, 10, 20, 2);
    ctx.fill();
  } else {
    // Arms relaxed down
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-28, -25, 9, 55, 4);
    ctx.roundRect(19, -25, 9, 55, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-23, 33, 5, 0, Math.PI * 2);
    ctx.arc(23, 33, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -48, 18, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -54, 19, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();
  ctx.fillRect(-19, -54, 4, 10);
  ctx.fillRect(15, -54, 4, 10);

  // Eyes
  ctx.fillStyle = '#222222';
  ctx.beginPath();
  ctx.arc(-6, -48, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -48, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.strokeStyle = '#8d4a36';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (options.talking) {
    ctx.fillStyle = '#61241a';
    ctx.ellipse(0, -39, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.arc(0, -39, 4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawElderFather(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#ba825a';
  const hairColor = '#94a3b8'; // grey
  const kurtaColor = options.kurtaColor || '#ffffff';
  const pantColor = '#334155';

  // Pajama / Pants
  ctx.fillStyle = pantColor;
  ctx.fillRect(-14, 45, 12, 70);
  ctx.fillRect(2, 45, 12, 70);

  // Shoes
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.ellipse(-8, 115, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(8, 115, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kurta
  ctx.fillStyle = kurtaColor;
  ctx.beginPath();
  ctx.roundRect(-24, -30, 48, 80, 8);
  ctx.fill();

  // Arms
  if (options.chestPain) {
    // Left hand over chest
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(-28, -25, 9, 35, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(-20, 0, 25, 9, 4);
    ctx.fill();

    // Right arm down
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(19, -25, 9, 56, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(23, 34, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (options.pointing) {
    // Right arm pointing forward/door
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(18, -25, 50, 9, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(70, -20, 5, 0, Math.PI * 2);
    ctx.fill();

    // Left arm down
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(-28, -25, 9, 56, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-23, 34, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Relaxed down
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(-28, -25, 9, 56, 4);
    ctx.roundRect(19, -25, 9, 56, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-23, 34, 5, 0, Math.PI * 2);
    ctx.arc(23, 34, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -48, 18, 0, Math.PI * 2);
  ctx.fill();

  // Grey Hair
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -53, 19, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();
  ctx.fillRect(-18, -50, 4, 8);
  ctx.fillRect(14, -50, 4, 8);

  // Spectacles (Glasses)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.strokeRect(-12, -54, 10, 8);
  ctx.strokeRect(2, -54, 10, 8);
  ctx.beginPath();
  ctx.moveTo(-2, -50);
  ctx.lineTo(2, -50);
  ctx.stroke();

  // Grey moustache
  ctx.fillStyle = '#64748b';
  ctx.fillRect(-8, -42, 16, 3);

  // Eyes
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-7, -50, 2, 0, Math.PI * 2);
  ctx.arc(7, -50, 2, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.strokeStyle = '#8d4a36';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -37, 3, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

export function drawChild(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#c8916d';
  const hairColor = '#241a15';
  const shirtColor = '#eab308'; // yellow shirt
  const pantColor = '#2563eb'; // blue shorts

  // Shorts
  ctx.fillStyle = pantColor;
  ctx.fillRect(-10, 25, 8, 30);
  ctx.fillRect(2, 25, 8, 30);

  // Legs & Shoes
  ctx.fillStyle = skinColor;
  ctx.fillRect(-10, 55, 8, 20);
  ctx.fillRect(2, 55, 8, 20);
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.ellipse(-6, 75, 6, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(6, 75, 6, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // T-Shirt
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-16, -15, 32, 42, 6);
  ctx.fill();

  // Arms outstretched playing
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-30, -12, 16, 7, 3);
  ctx.roundRect(14, -12, 16, 7, 3);
  ctx.fill();
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(-32, -8, 4, 0, Math.PI * 2);
  ctx.arc(32, -8, 4, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -30, 15, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -34, 16, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-5, -30, 2, 0, Math.PI * 2);
  ctx.arc(5, -30, 2, 0, Math.PI * 2);
  ctx.fill();

  // Happy smile
  ctx.strokeStyle = '#8d4a36';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -24, 4, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

export function drawReportHolders(ctx, x, y, count = 9, spacing = 75, scale = 1) {
  ctx.save();
  ctx.translate(x, y);

  for (let i = 0; i < count; i++) {
    const px = (i - (count - 1) / 2) * spacing;
    ctx.save();
    ctx.translate(px, 0);
    ctx.scale(scale, scale);

    // Person silhouette
    ctx.fillStyle = i % 2 === 0 ? '#3b82f6' : '#ffffff';
    ctx.fillRect(-10, 40, 8, 50);
    ctx.fillRect(2, 40, 8, 50);
    ctx.fillStyle = i % 2 === 0 ? '#1e40af' : '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(-16, -10, 32, 52, 6);
    ctx.fill();
    ctx.fillStyle = '#c8916d';
    ctx.beginPath();
    ctx.arc(0, -24, 13, 0, Math.PI * 2);
    ctx.fill();

    // White envelope with red stamp
    ctx.fillStyle = '#f8fafc';
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.roundRect(-24, -85, 48, 65, 4);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Red wax seal / stamp
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(0, -65, 7, 0, Math.PI * 2);
    ctx.fill();

    // Text: তারিখ: _____
    ctx.font = 'bold 9px Nirmala UI, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.textAlign = 'center';
    ctx.fillText('তারিখ: _____', 0, -35);

    ctx.restore();
  }

  ctx.restore();
}
