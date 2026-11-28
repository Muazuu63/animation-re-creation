// Characters for Gram Golpo: Uncle with glasses, Boy with gift box, Old Grandpa
// Resolution: 720 x 1280

function drawGiftBox(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Pink sweet box
  ctx.fillStyle = '#E886A2';
  ctx.beginPath();
  ctx.roundRect(-24, -14, 48, 28, 4);
  ctx.fill();

  // White ribbon
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-4, -14, 8, 28);
  ctx.fillRect(-24, -3, 48, 6);

  ctx.restore();
}

function drawUncleGlasses(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#B8825E';
  const kurta = '#782835'; // maroon
  const pajama = '#F4F4F4';
  const hair = '#181615';

  // Legs & White Pajama
  ctx.fillStyle = pajama;
  ctx.fillRect(-30, 110, 24, 150);
  ctx.fillRect(6, 110, 24, 150);

  // Shoes
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(-18, 260, 18, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(18, 260, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Maroon Kurta
  ctx.fillStyle = kurta;
  ctx.beginPath();
  ctx.moveTo(-52, -20);
  ctx.lineTo(52, -20);
  ctx.lineTo(58, 120);
  ctx.lineTo(-58, 120);
  ctx.closePath();
  ctx.fill();

  // Folded Arms in front (authoritative stance)
  ctx.fillStyle = kurta;
  ctx.fillRect(-68, -15, 20, 80);
  ctx.fillRect(48, -15, 20, 80);

  // Crossed forearm
  ctx.beginPath();
  ctx.roundRect(-45, 45, 90, 22, 6);
  ctx.fill();
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-42, 47, 18, 18, 4);
  ctx.roundRect(24, 47, 18, 18, 4);
  ctx.fill();

  // Neck
  ctx.fillStyle = skin;
  ctx.fillRect(-14, -45, 28, 28);

  // Head (Semi-bald with side hair)
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -82, 52, 0, Math.PI * 2);
  ctx.fill();

  // Skin (Revealing bald top crown)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -80, 48, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glasses (Thick black frames)
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 4;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  // Left lens
  ctx.beginPath();
  ctx.roundRect(-36, -95, 28, 24, 4);
  ctx.fill(); ctx.stroke();
  // Right lens
  ctx.beginPath();
  ctx.roundRect(8, -95, 28, 24, 4);
  ctx.fill(); ctx.stroke();
  // Bridge
  ctx.beginPath();
  ctx.moveTo(-8, -83); ctx.lineTo(8, -83);
  ctx.stroke();

  // Eyes inside glasses
  if (blink > 0.5) {
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-30, -83); ctx.lineTo(-14, -83);
    ctx.moveTo(14, -83); ctx.lineTo(30, -83);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-22, -83, 8, 0, Math.PI * 2);
    ctx.arc(22, -83, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-22, -83, 5, 0, Math.PI * 2);
    ctx.arc(22, -83, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Thick Moustache
  ctx.fillStyle = '#1A1818';
  ctx.beginPath();
  ctx.ellipse(0, -64, 24, 9, 0, 0, Math.PI);
  ctx.fill();

  // Mouth
  if (talking > 0.2) {
    ctx.fillStyle = '#802B24';
    ctx.beginPath();
    ctx.ellipse(0, -52, 7, 3 + talking * 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#1A1818';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, -52); ctx.lineTo(10, -52);
    ctx.stroke();
  }

  ctx.restore();
}

function drawBoyGift(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0,
  sad = true
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#B8825E';
  const shirt = '#7EB8E2';
  const pants = '#222B38';
  const hair = '#181615';

  // Legs
  ctx.fillStyle = pants;
  ctx.fillRect(-28, 90, 22, 140);
  ctx.fillRect(6, 90, 22, 140);

  // Shoes
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.ellipse(-17, 230, 16, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(17, 230, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Blue Shirt
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(-45, -15);
  ctx.lineTo(45, -15);
  ctx.lineTo(48, 98);
  ctx.lineTo(-48, 98);
  ctx.closePath();
  ctx.fill();

  // Arms holding gift box in front
  ctx.fillStyle = shirt;
  ctx.fillRect(-58, -12, 18, 70);
  ctx.fillRect(40, -12, 18, 70);

  // Hands & Gift Box
  drawGiftBox(ctx, 0, 60, 1.3);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-30, 52, 14, 18, 4);
  ctx.roundRect(16, 52, 14, 18, 4);
  ctx.fill();

  // Neck
  ctx.fillStyle = skin;
  ctx.fillRect(-11, -36, 22, 22);

  // Head
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -75, 45, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -68, 42, 45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair bangs
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -82, 44, Math.PI * 1.1, Math.PI * 1.9);
  ctx.bezierCurveTo(35, -95, 0, -100, -35, -95);
  ctx.closePath();
  ctx.fill();

  // Sad slanted eyebrows
  ctx.fillStyle = hair;
  if (sad) {
    ctx.save();
    ctx.translate(-18, -88); ctx.rotate(0.2);
    ctx.fillRect(-8, -2, 16, 3.5);
    ctx.restore();
    ctx.save();
    ctx.translate(18, -88); ctx.rotate(-0.2);
    ctx.fillRect(-8, -2, 16, 3.5);
    ctx.restore();
  }

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-26, -72); ctx.lineTo(-10, -72);
    ctx.moveTo(10, -72); ctx.lineTo(26, -72);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-18, -72, 9, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(18, -72, 9, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-18, -72, 5.5, 0, Math.PI * 2);
    ctx.arc(18, -72, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  if (sad) {
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -48, 7, 1.25 * Math.PI, 1.75 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawGrandpa(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#B8825E';
  const punjabi = '#FFFFFF';
  const beard = '#E8E5E2';

  // Body
  ctx.fillStyle = punjabi;
  ctx.beginPath();
  ctx.moveTo(-50, 0);
  ctx.lineTo(50, 0);
  ctx.lineTo(55, 170);
  ctx.lineTo(-55, 170);
  ctx.closePath();
  ctx.fill();

  // White shawl over shoulder
  ctx.fillStyle = '#8B6A47';
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.lineTo(25, 170);
  ctx.lineTo(45, 170);
  ctx.lineTo(-25, 0);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -60, 44, 0, Math.PI * 2);
  ctx.fill();

  // White Topi
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -75, 44, Math.PI, 0);
  ctx.fill();

  // White Beard
  ctx.fillStyle = beard;
  ctx.beginPath();
  ctx.arc(0, -35, 40, 0, Math.PI);
  ctx.fill();

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -60); ctx.lineTo(-10, -60);
    ctx.moveTo(10, -60); ctx.lineTo(24, -60);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-17, -60, 9, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(17, -60, 9, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(-17, -60, 5, 0, Math.PI * 2);
    ctx.arc(17, -60, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(0, -36, 6, 3 + talking * 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMotherSaree(ctx, {
  x, y, scale = 1,
  talking = 0,
  blink = 0
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#B8825E';
  const saree = '#2C7A4B'; // green
  const sareeLight = '#3BA566';
  const hair = '#181615';

  // Saree Body / Skirt
  ctx.fillStyle = saree;
  ctx.beginPath();
  ctx.moveTo(-45, 20);
  ctx.lineTo(45, 20);
  ctx.lineTo(58, 220);
  ctx.lineTo(-58, 220);
  ctx.closePath();
  ctx.fill();

  // Saree pleats & pleat lines
  ctx.strokeStyle = '#23613B';
  ctx.lineWidth = 2.5;
  for (let i = -30; i <= 30; i += 15) {
    ctx.beginPath();
    ctx.moveTo(i, 40);
    ctx.lineTo(i * 1.2, 220);
    ctx.stroke();
  }

  // Blouse / Torso
  ctx.fillStyle = sareeLight;
  ctx.fillRect(-38, -10, 76, 38);

  // Anchal diagonal drape across torso
  ctx.fillStyle = saree;
  ctx.beginPath();
  ctx.moveTo(-40, -10);
  ctx.lineTo(35, 70);
  ctx.lineTo(45, 60);
  ctx.lineTo(-20, -10);
  ctx.closePath();
  ctx.fill();

  // Arms
  ctx.fillStyle = sareeLight;
  ctx.fillRect(-52, -8, 16, 65);
  ctx.fillRect(36, -8, 16, 65);

  // Forearms gesturing
  ctx.fillStyle = skin;
  ctx.fillRect(-50, 52, 14, 25);
  ctx.fillRect(36, 52, 14, 25);

  // Gold bangles
  ctx.fillStyle = '#E5C052';
  ctx.fillRect(-51, 50, 16, 4);
  ctx.fillRect(35, 50, 16, 4);

  // Neck
  ctx.fillStyle = skin;
  ctx.fillRect(-12, -35, 24, 28);

  // Head
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -68, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -64, 38, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Saree Veil / Ghungat covering head
  ctx.fillStyle = saree;
  ctx.beginPath();
  ctx.arc(0, -75, 48, Math.PI * 0.85, Math.PI * 2.15);
  ctx.lineTo(46, -15);
  ctx.quadraticCurveTo(0, -25, -46, -15);
  ctx.closePath();
  ctx.fill();

  // Veil inner opening showing face
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -62, 34, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gold Tikli / Bindi
  ctx.fillStyle = '#C8382B';
  ctx.beginPath();
  ctx.arc(0, -78, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows (Stern / Firm)
  ctx.strokeStyle = hair;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-28, -75); ctx.lineTo(-8, -71);
  ctx.moveTo(8, -71); ctx.lineTo(28, -75);
  ctx.stroke();

  // Eyes
  if (blink > 0.5) {
    ctx.strokeStyle = hair;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-24, -64); ctx.lineTo(-8, -64);
    ctx.moveTo(8, -64); ctx.lineTo(24, -64);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-16, -64, 8, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(16, -64, 8, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D1A18';
    ctx.beginPath();
    ctx.arc(-16, -64, 5, 0, Math.PI * 2);
    ctx.arc(16, -64, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  if (talking > 0.2) {
    ctx.fillStyle = '#9C2A3A';
    ctx.beginPath();
    ctx.ellipse(0, -44, 7, 3 + talking * 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#9C2A3A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -42, 6, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawGiftBox,
    drawUncleGlasses,
    drawBoyGift,
    drawGrandpa,
    drawMotherSaree
  };
}
