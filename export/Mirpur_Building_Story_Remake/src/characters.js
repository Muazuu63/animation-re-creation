// Character vector drawing library for Mirpur Building Story
// Designed for vertical 9:16 (720x1280) canvas

export function drawSaymon(ctx, x, y, scale = 1, pose = 'idle', options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#c8916d';
  const hairColor = '#241a15';
  const shirtColor = options.shirtColor || '#ffffff';
  const tieColor = '#1e385b';
  const pantColor = '#2d3b48';
  const shoeColor = '#1a1f26';

  if (pose === 'back') {
    // Looking away at the city skyline
    // Legs
    ctx.fillStyle = pantColor;
    ctx.fillRect(-16, 40, 14, 75);
    ctx.fillRect(2, 40, 14, 75);

    // Shoes
    ctx.fillStyle = shoeColor;
    ctx.beginPath();
    ctx.ellipse(-9, 115, 8, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(9, 115, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body / Shirt
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-24, -30, 48, 72, 8);
    ctx.fill();

    // Arms hanging down
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-30, -25, 10, 55, 5);
    ctx.roundRect(20, -25, 10, 55, 5);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-25, 33, 6, 0, Math.PI * 2);
    ctx.arc(25, 33, 6, 0, Math.PI * 2);
    ctx.fill();

    // Head back
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(0, -52, 19, 0, Math.PI * 2);
    ctx.fill();

    // Hair from back
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(0, -57, 21, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return;
  }

  if (pose === 'pray_stand') {
    // Standing in prayer with hands folded on chest/navel
    ctx.fillStyle = '#f0f3f6'; // white punjabi
    // Lower body / Pajama
    ctx.fillRect(-15, 45, 13, 70);
    ctx.fillRect(2, 45, 13, 70);
    // Feet
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.ellipse(-8, 115, 7, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(8, 115, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Punjabi tunic
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-22, -30, 44, 80, 8);
    ctx.fill();

    // Arms folded
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, -15);
    ctx.lineTo(-5, 10);
    ctx.lineTo(5, 10);
    ctx.lineTo(20, -15);
    ctx.stroke();

    // Hands folded
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.ellipse(0, 10, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head bowed slightly
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(0, -48, 18, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(0, -53, 19, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return;
  }

  // Default Front / Idle / Talking / Phone
  // Legs
  ctx.fillStyle = pantColor;
  ctx.fillRect(-15, 40, 13, 75);
  ctx.fillRect(2, 40, 13, 75);

  // Shoes
  ctx.fillStyle = shoeColor;
  ctx.beginPath();
  ctx.ellipse(-8, 115, 9, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(8, 115, 9, 4, 0, 0, Math.PI * 2);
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
    ctx.lineTo(6, 12);
    ctx.lineTo(0, 22);
    ctx.lineTo(-6, 12);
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

    // Right arm holding phone to ear
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(18, -25, 9, 35, 4);
    ctx.fill();
    // Forearm up
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(18, -48, 8, 30, 4);
    ctx.fill();
    // Smartphone
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.roundRect(17, -54, 10, 20, 2);
    ctx.fill();
  } else if (pose === 'point_left') {
    // Right arm down
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(18, -25, 9, 55, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(22, 33, 5, 0, Math.PI * 2);
    ctx.fill();

    // Left arm pointing left
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-45, -24, 25, 9, 4);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-47, -20, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Both arms relaxed down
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
  // Side burns
  ctx.fillRect(-19, -54, 4, 10);
  ctx.fillRect(15, -54, 4, 10);

  // Eyes & Eyebrows
  ctx.fillStyle = '#222222';
  if (options.eyesClosed) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#222222';
    ctx.beginPath();
    ctx.arc(-6, -48, 3, 0, Math.PI);
    ctx.arc(6, -48, 3, 0, Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-6, -48, 2.5, 0, Math.PI * 2);
    ctx.arc(6, -48, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#8d4a36';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (options.talking) {
    ctx.fillStyle = '#61241a';
    ctx.ellipse(0, -39, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.arc(0, -40, 4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawSardarChacha(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#ba825a';
  const beardColor = '#ebebeb';
  const capColor = '#f5f5f5';
  const kurtaColor = options.kurtaColor || '#ffffff';
  const pantColor = '#e6eaed';

  // Pajama / Legs
  ctx.fillStyle = pantColor;
  ctx.fillRect(-14, 45, 12, 70);
  ctx.fillRect(2, 45, 12, 70);

  // Sandals
  ctx.fillStyle = '#4a3728';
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
  ctx.fillStyle = kurtaColor;
  ctx.beginPath();
  ctx.roundRect(-30, -25, 9, 56, 4);
  ctx.roundRect(21, -25, 9, 56, 4);
  ctx.fill();
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(-25, 34, 5, 0, Math.PI * 2);
  ctx.arc(25, 34, 5, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -48, 18, 0, Math.PI * 2);
  ctx.fill();

  // White Islamic Topi (Cap)
  ctx.fillStyle = capColor;
  ctx.beginPath();
  ctx.arc(0, -56, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(-17, -56, 34, 4);

  // White Beard
  ctx.fillStyle = beardColor;
  ctx.beginPath();
  ctx.moveTo(-16, -48);
  ctx.quadraticCurveTo(-14, -26, 0, -22);
  ctx.quadraticCurveTo(14, -26, 16, -48);
  ctx.closePath();
  ctx.fill();

  // Moustache
  ctx.fillStyle = '#dfdfdf';
  ctx.beginPath();
  ctx.ellipse(0, -42, 8, 3, 0, 0, Math.PI);
  ctx.fill();

  // Eyes (gentle elderly eyes)
  ctx.fillStyle = '#222222';
  ctx.beginPath();
  ctx.arc(-6, -49, 2.2, 0, Math.PI * 2);
  ctx.arc(6, -49, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Gentle smile
  ctx.strokeStyle = '#a66a4f';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -39, 4, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

export function drawWorker(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#9e6744';
  const shirtColor = '#b59265';
  const pantColor = '#3b434a';

  // Bent over lifting cement
  if (options.lifting) {
    ctx.fillStyle = pantColor;
    ctx.fillRect(-12, 10, 10, 50);
    ctx.fillRect(2, 10, 10, 50);

    // Torso horizontal
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-40, -10, 48, 20, 6);
    ctx.fill();

    // Head
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(14, -5, 14, 0, Math.PI * 2);
    ctx.fill();

    // Arms holding cement sack
    ctx.fillStyle = skinColor;
    ctx.fillRect(-38, 10, 8, 25);

    // Cement sack
    ctx.fillStyle = '#e0d6c3';
    ctx.beginPath();
    ctx.roundRect(-55, 30, 40, 22, 3);
    ctx.fill();
    ctx.fillStyle = '#7a6a53';
    ctx.font = 'bold 8px Nirmala UI, sans-serif';
    ctx.fillText('CEMENT', -50, 44);

    ctx.restore();
    return;
  }

  // Standing
  ctx.fillStyle = pantColor;
  ctx.fillRect(-12, 30, 10, 50);
  ctx.fillRect(2, 30, 10, 50);

  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-18, -20, 36, 52, 6);
  ctx.fill();

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -34, 15, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawWorshipperRow(ctx, x, y, count = 6, spacing = 80, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < count; i++) {
    const wx = (i - (count - 1) / 2) * spacing;
    drawSardarChacha(ctx, wx, 0, scale, {
      kurtaColor: i % 2 === 0 ? '#ffffff' : '#f0f4f8'
    });
  }
  ctx.restore();
}
