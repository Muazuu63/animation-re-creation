// Vector characters for Story 2: Rakib, Sojib, Father, Salesman
// Resolution: 720 x 1280

function drawTakaBundle(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Stacks of Bangladeshi Taka notes (Green bundle)
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#489A6A';
    ctx.beginPath();
    ctx.roundRect(-45 + i * 2, -25 - i * 4, 90, 50, 4);
    ctx.fill();
    ctx.strokeStyle = '#2E6E49';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Red band strap around bundle
  ctx.fillStyle = '#C8382B';
  ctx.fillRect(-12, -37, 24, 52);

  ctx.restore();
}

function drawMotorcycle(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Wheels
  function drawWheel(wx, wy) {
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(wx, wy, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#888';
    ctx.beginPath();
    ctx.arc(wx, wy, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(wx, wy, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  drawWheel(-55, 30);
  drawWheel(55, 30);

  // Chassis / Engine block
  ctx.fillStyle = '#444';
  ctx.beginPath();
  ctx.roundRect(-25, 10, 45, 25, 4);
  ctx.fill();

  // Blue fuel tank & seat
  ctx.fillStyle = '#2968B8';
  ctx.beginPath();
  ctx.roundRect(-20, -10, 50, 22, 6);
  ctx.fill();

  // Black seat
  ctx.fillStyle = '#1A1A1A';
  ctx.beginPath();
  ctx.roundRect(-45, -8, 30, 14, 4);
  ctx.fill();

  // Headlight
  ctx.fillStyle = '#F4E468';
  ctx.beginPath();
  ctx.arc(58, -5, 10, 0, Math.PI * 2);
  ctx.fill();

  // Handlebars
  ctx.strokeStyle = '#1A1A1A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(35, -5);
  ctx.lineTo(42, -22);
  ctx.stroke();

  ctx.restore();
}

function drawAutoRickshaw(ctx, x, y, scale = 1, color = '#2E8B57') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Wheels
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(-40, 50, 18, 0, Math.PI * 2);
  ctx.arc(40, 50, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#888';
  ctx.beginPath();
  ctx.arc(-40, 50, 8, 0, Math.PI * 2);
  ctx.arc(40, 50, 8, 0, Math.PI * 2);
  ctx.fill();

  // Body Base
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-60, -20, 120, 60, 10);
  ctx.fill();

  // Roof Hood (Dark Green)
  ctx.fillStyle = '#1E5838';
  ctx.beginPath();
  ctx.roundRect(-64, -48, 128, 30, 8);
  ctx.fill();

  // Open Cabin / Window area
  ctx.fillStyle = '#1E242B';
  ctx.fillRect(-45, -16, 90, 32);

  // Number plate
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-22, 28, 44, 12);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 1;
  ctx.strokeRect(-22, 28, 44, 12);

  ctx.restore();
}

function drawRakib(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0,
  sad = false
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#B8825E';
  const jacketColor = '#D43833';
  const pantsColor = '#242D45';
  const hairColor = '#1A1818';

  // Legs & Jeans
  ctx.fillStyle = pantsColor;
  ctx.fillRect(-32, 120, 26, 160);
  ctx.fillRect(6, 120, 26, 160);

  // White sneakers
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-19, 280, 20, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(19, 280, 20, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Red Jacket
  ctx.fillStyle = jacketColor;
  ctx.beginPath();
  ctx.moveTo(-50, -20);
  ctx.lineTo(50, -20);
  ctx.lineTo(54, 130);
  ctx.lineTo(-54, 130);
  ctx.closePath();
  ctx.fill();

  // White horizontal stripe on jacket
  ctx.fillStyle = '#F2E8E4';
  ctx.fillRect(-52, 95, 104, 14);

  // Arms
  ctx.fillStyle = jacketColor;
  ctx.fillRect(-70, -18, 22, 95);
  ctx.fillRect(48, -18, 22, 95);

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(-69, 77, 20, 42, 8);
  ctx.roundRect(49, 77, 20, 42, 8);
  ctx.fill();

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-14, -45, 28, 28);

  // Head
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -92, 53, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.ellipse(0, -82, 48, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair top
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -98, 51, Math.PI * 1.05, Math.PI * 1.95);
  ctx.bezierCurveTo(45, -112, 0, -118, -45, -112);
  ctx.closePath();
  ctx.fill();

  // Sunglasses on forehead
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.roundRect(-35, -125, 32, 16, 4);
  ctx.roundRect(3, -125, 32, 16, 4);
  ctx.fill();
  ctx.fillRect(-5, -121, 10, 4);

  // Eyebrows
  ctx.fillStyle = hairColor;
  if (sad) {
    ctx.save();
    ctx.translate(-22, -100);
    ctx.rotate(0.2);
    ctx.fillRect(-9, -2, 18, 4);
    ctx.restore();

    ctx.save();
    ctx.translate(22, -100);
    ctx.rotate(-0.2);
    ctx.fillRect(-9, -2, 18, 4);
    ctx.restore();
  } else {
    // Smug slanted eyebrow
    ctx.save();
    ctx.translate(-22, -100);
    ctx.rotate(-0.1);
    ctx.fillRect(-9, -2, 18, 4);
    ctx.restore();
    ctx.fillRect(12, -102, 18, 4);
  }

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = hairColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-30, -88); ctx.lineTo(-14, -88);
    ctx.moveTo(14, -88); ctx.lineTo(30, -88);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-22, -88, 10, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(22, -88, 10, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-22, -88, 6, 0, Math.PI * 2);
    ctx.arc(22, -88, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#1A1818';
  ctx.lineWidth = 2;
  if (talking > 0.2) {
    ctx.fillStyle = '#7E3C36';
    ctx.beginPath();
    ctx.ellipse(0, -64, 8, 4 + talking * 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (sad) {
    ctx.beginPath();
    ctx.arc(0, -52, 10, 1.25 * Math.PI, 1.75 * Math.PI);
    ctx.stroke();
  } else {
    // Smirk
    ctx.beginPath();
    ctx.arc(4, -72, 11, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawSojib(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#B8825E';
  const shirtColor = '#2DAA65';
  const pantsColor = '#7A624A';
  const hairColor = '#1A1818';

  // Pants
  ctx.fillStyle = pantsColor;
  ctx.fillRect(-32, 120, 26, 160);
  ctx.fillRect(6, 120, 26, 160);

  // Shoes
  ctx.fillStyle = '#3E2F23';
  ctx.beginPath();
  ctx.ellipse(-19, 280, 20, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(19, 280, 20, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Green Shirt
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.moveTo(-50, -20);
  ctx.lineTo(50, -20);
  ctx.lineTo(54, 130);
  ctx.lineTo(-54, 130);
  ctx.closePath();
  ctx.fill();

  // Collar V
  ctx.fillStyle = '#21804C';
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.lineTo(-18, -25);
  ctx.lineTo(18, -25);
  ctx.closePath();
  ctx.fill();

  // Arms
  ctx.fillStyle = shirtColor;
  ctx.fillRect(-70, -18, 22, 95);
  ctx.fillRect(48, -18, 22, 95);

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(-69, 77, 20, 42, 8);
  ctx.roundRect(49, 77, 20, 42, 8);
  ctx.fill();

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-14, -45, 28, 28);

  // Head
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -92, 53, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.ellipse(0, -82, 48, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -98, 51, Math.PI * 1.05, Math.PI * 1.95);
  ctx.bezierCurveTo(45, -112, 0, -118, -45, -112);
  ctx.closePath();
  ctx.fill();

  // Eyebrows
  ctx.fillStyle = hairColor;
  ctx.fillRect(-32, -102, 18, 4);
  ctx.fillRect(14, -102, 18, 4);

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = hairColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-30, -88); ctx.lineTo(-14, -88);
    ctx.moveTo(14, -88); ctx.lineTo(30, -88);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-22, -88, 10, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(22, -88, 10, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-22, -88, 6, 0, Math.PI * 2);
    ctx.arc(22, -88, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#1A1818';
  ctx.lineWidth = 2;
  if (talking > 0.2) {
    ctx.fillStyle = '#7E3C36';
    ctx.beginPath();
    ctx.ellipse(0, -64, 8, 4 + talking * 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, -72, 10, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawFather(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#B8825E';
  const punjabiColor = '#FAFAFA';
  const scarfColor = '#C8382B';
  const beardColor = '#E2DFDC';

  // Punjabi body
  ctx.fillStyle = punjabiColor;
  ctx.beginPath();
  ctx.moveTo(-54, 0);
  ctx.lineTo(54, 0);
  ctx.lineTo(60, 160);
  ctx.lineTo(-60, 160);
  ctx.closePath();
  ctx.fill();

  // Scarf / Shawl
  ctx.fillStyle = scarfColor;
  ctx.beginPath();
  ctx.roundRect(-45, -5, 90, 22, 6);
  ctx.fill();

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -60, 46, 0, Math.PI * 2);
  ctx.fill();

  // White Islamic Topi (Cap)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -75, 46, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#DDD';
  ctx.lineWidth = 2;
  ctx.stroke();

  // White Beard
  ctx.fillStyle = beardColor;
  ctx.beginPath();
  ctx.arc(0, -35, 42, 0, Math.PI);
  ctx.fill();

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-28, -62); ctx.lineTo(-12, -62);
    ctx.moveTo(12, -62); ctx.lineTo(28, -62);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-20, -62, 10, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(20, -62, 10, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-20, -62, 6, 0, Math.PI * 2);
    ctx.arc(20, -62, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(0, -38, 7, 3 + talking * 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawTakaBundle,
    drawMotorcycle,
    drawAutoRickshaw,
    drawRakib,
    drawSojib,
    drawFather
  };
}
