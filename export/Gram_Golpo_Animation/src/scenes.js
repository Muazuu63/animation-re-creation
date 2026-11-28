// Scenes for Gram Golpo (Clean 2D Animation: No watermarks, No logos, No text overlays)
// Canvas Resolution: 720 x 1280

function drawSteam(ctx, x, y, time, offset = 0) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const t = (time * 2 + offset) % 3;
  const alpha = 1 - (t / 3);
  ctx.strokeStyle = `rgba(230, 230, 230, ${alpha * 0.5})`;
  
  const yStart = y - t * 25;
  ctx.moveTo(x, yStart);
  ctx.bezierCurveTo(x - 5, yStart - 10, x + 5, yStart - 20, x, yStart - 30);
  ctx.stroke();
  ctx.restore();
}

function drawTeaCup(ctx, x, y, time, offset = 0) {
  ctx.save();
  ctx.translate(x, y);

  // Saucer
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, 8, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cup body
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-14, -10);
  ctx.lineTo(14, -10);
  ctx.lineTo(11, 7);
  ctx.lineTo(-11, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tea inside
  ctx.fillStyle = '#8B4513';
  ctx.beginPath();
  ctx.ellipse(0, -9, 12, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Blue pattern stripe
  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(-12, -2, 24, 3);

  // Steam
  drawSteam(ctx, 0, -12, time, offset);

  ctx.restore();
}

function drawLivingRoomScene(ctx, time, progress, mode = 'normal') {
  // 1. Wall Background (Beige wallpaper with soft vertical stripes)
  ctx.fillStyle = '#F5EDE0';
  ctx.fillRect(0, 0, 720, 680);

  ctx.strokeStyle = '#EADECB';
  ctx.lineWidth = 3;
  for (let x = 30; x < 720; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }

  // Picture frame on top left
  ctx.save();
  ctx.fillStyle = '#D9A441'; // Gold frame
  ctx.fillRect(70, 40, 150, 110);
  ctx.fillStyle = '#222';
  ctx.fillRect(76, 46, 138, 98);
  ctx.fillStyle = '#F5F5F0';
  ctx.fillRect(80, 50, 130, 90);
  // Inside picture silhouette
  ctx.fillStyle = '#888';
  ctx.beginPath();
  ctx.arc(125, 85, 14, 0, Math.PI * 2);
  ctx.arc(165, 85, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(112, 100, 26, 35);
  ctx.fillRect(152, 100, 26, 35);
  ctx.restore();

  // Red door on the right
  ctx.fillStyle = '#3E2516'; // Door frame
  ctx.fillRect(490, 80, 210, 560);
  ctx.fillStyle = '#B83232'; // Red door
  ctx.fillRect(500, 90, 190, 550);
  // Door vertical lines
  ctx.strokeStyle = '#8E2020';
  ctx.lineWidth = 3;
  for (let dx = 525; dx < 685; dx += 25) {
    ctx.beginPath();
    ctx.moveTo(dx, 90);
    ctx.lineTo(dx, 640);
    ctx.stroke();
  }
  // Door handle
  ctx.fillStyle = '#E5C052';
  ctx.beginPath();
  ctx.arc(520, 360, 6, 0, Math.PI * 2);
  ctx.fill();

  // Baseboard trim
  ctx.fillStyle = '#C89D6C';
  ctx.fillRect(0, 620, 720, 20);

  // 2. Wood Plank Flooring
  ctx.fillStyle = '#C68E5A';
  ctx.fillRect(0, 640, 720, 640);
  ctx.strokeStyle = '#9E6735';
  ctx.lineWidth = 2.5;
  for (let y = 680; y <= 1280; y += 75) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(720, y);
    ctx.stroke();
  }

  // 3. Luxurious Maroon Rug
  ctx.fillStyle = '#782835';
  ctx.fillRect(40, 840, 640, 400);
  // Golden border trim
  ctx.strokeStyle = '#E5C052';
  ctx.lineWidth = 5;
  ctx.strokeRect(55, 855, 610, 370);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(63, 863, 594, 354);

  // 4. Teal Sofa (Left side)
  ctx.fillStyle = '#267375';
  // Sofa Backrest
  ctx.beginPath();
  ctx.roundRect(40, 440, 370, 340, 16);
  ctx.fill();
  // Vertical cushion split lines
  ctx.strokeStyle = '#1B5456';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(225, 440); ctx.lineTo(225, 780);
  ctx.stroke();

  // Sofa Base
  ctx.fillStyle = '#1D5C5E';
  ctx.beginPath();
  ctx.roundRect(30, 740, 390, 100, 12);
  ctx.fill();

  // Sofa Armrests
  ctx.fillStyle = '#2F8587';
  ctx.beginPath();
  ctx.roundRect(20, 560, 48, 260, 14);
  ctx.roundRect(375, 560, 48, 260, 14);
  ctx.fill();

  // 5. Characters on Sofa
  // Grandpa sitting on left of sofa
  const grandpaTalk = (mode === 'grandpa_speaking') ? Math.max(0, Math.sin(time * 9)) : 0;
  drawGrandpa(ctx, {
    x: 135,
    y: 620,
    scale: 1.25,
    talking: grandpaTalk,
    blink: (Math.sin(time * 2.7) > 0.94) ? 1 : 0
  });

  // Boy sitting on right of sofa
  drawBoyGift(ctx, {
    x: 295,
    y: 615,
    scale: 1.28,
    talking: (mode === 'boy_speaking') ? Math.max(0, Math.sin(time * 8)) : 0,
    blink: (Math.sin(time * 3.1) > 0.94) ? 1 : 0,
    sad: (mode !== 'happy')
  });

  // 6. Wooden Coffee Table in front
  ctx.fillStyle = '#5A351D';
  // Table top
  ctx.beginPath();
  ctx.roundRect(70, 910, 480, 42, 6);
  ctx.fill();
  // Table legs
  ctx.fillStyle = '#422412';
  ctx.fillRect(95, 952, 22, 105);
  ctx.fillRect(495, 952, 22, 105);
  // Table bottom stretcher rail
  ctx.fillRect(95, 1010, 422, 16);

  // 3 Hot Tea Cups on Table
  drawTeaCup(ctx, 160, 902, time, 0);
  drawTeaCup(ctx, 240, 902, time, 1);
  drawTeaCup(ctx, 320, 902, time, 2);

  // Pink Sweet / Gift Box on Table
  drawGiftBox(ctx, 430, 895, 1.4);

  // 7. Uncle and Mother on Right side
  if (mode === 'mother_enters') {
    // Mother lecturing Uncle
    const motherTalk = Math.max(0, Math.sin(time * 9.5));
    drawMotherSaree(ctx, {
      x: 615,
      y: 630,
      scale: 1.35,
      talking: motherTalk,
      blink: (Math.sin(time * 2.8) > 0.93) ? 1 : 0
    });

    // Uncle listening, embarrassed/surprised
    drawUncleGlasses(ctx, {
      x: 485,
      y: 630,
      scale: 1.32,
      talking: 0,
      blink: (Math.sin(time * 3.4) > 0.93) ? 1 : 0
    });
  } else {
    // Uncle alone, pacing or gesturing angrily
    const uncleTalk = (mode === 'uncle_angry' || mode === 'normal') ? Math.max(0, Math.sin(time * 8.5)) : 0;
    const sway = Math.sin(time * 1.5) * 5;
    drawUncleGlasses(ctx, {
      x: 550 + sway,
      y: 620,
      scale: 1.35,
      talking: uncleTalk,
      blink: (Math.sin(time * 3.2) > 0.93) ? 1 : 0
    });
  }
}

function drawCloseUpSofaScene(ctx, time, progress) {
  // Zoomed in cozy perspective of Grandpa and Boy on Sofa
  ctx.fillStyle = '#F5EDE0';
  ctx.fillRect(0, 0, 720, 520);
  // Wall stripes
  ctx.strokeStyle = '#EADECB';
  ctx.lineWidth = 4;
  for (let x = 20; x < 720; x += 45) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x, 520);
    ctx.stroke();
  }

  // Wooden floor & rug
  ctx.fillStyle = '#C68E5A';
  ctx.fillRect(0, 520, 720, 760);
  ctx.fillStyle = '#782835';
  ctx.fillRect(0, 680, 720, 600);
  ctx.strokeStyle = '#E5C052';
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 700, 680, 560);

  // Big Sofa Backrest
  ctx.fillStyle = '#267375';
  ctx.beginPath();
  ctx.roundRect(10, 320, 700, 500, 20);
  ctx.fill();

  // Grandpa speaking gently
  const grandpaTalk = Math.max(0, Math.sin(time * 9));
  drawGrandpa(ctx, {
    x: 220,
    y: 530,
    scale: 1.85,
    talking: grandpaTalk,
    blink: (Math.sin(time * 2.9) > 0.94) ? 1 : 0
  });

  // Boy listening respectfully
  drawBoyGift(ctx, {
    x: 510,
    y: 530,
    scale: 1.88,
    talking: 0,
    blink: (Math.sin(time * 3.3) > 0.94) ? 1 : 0,
    sad: true
  });

  // Foreground Coffee table edge & Hot Tea Cup
  ctx.fillStyle = '#5A351D';
  ctx.fillRect(0, 1140, 720, 140);
  drawTeaCup(ctx, 360, 1130, time, 0);
  drawGiftBox(ctx, 580, 1120, 1.8);
}

function drawCourtyardEndingScene(ctx, time, progress) {
  // Outdoor Village Courtyard & Gate Scene (Ending revelation)
  // 1. Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 480);
  skyGrad.addColorStop(0, '#75C2F6');
  skyGrad.addColorStop(1, '#BBE2EC');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 720, 480);

  // Fluffy clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  const cloudX1 = (time * 8 + 40) % 850 - 100;
  ctx.beginPath();
  ctx.arc(cloudX1, 110, 35, 0, Math.PI * 2);
  ctx.arc(cloudX1 + 35, 100, 42, 0, Math.PI * 2);
  ctx.arc(cloudX1 + 75, 110, 32, 0, Math.PI * 2);
  ctx.fill();

  // Distant green rolling trees & hills
  ctx.fillStyle = '#65A359';
  ctx.beginPath();
  ctx.arc(100, 480, 220, Math.PI, 0);
  ctx.arc(380, 480, 260, Math.PI, 0);
  ctx.arc(650, 480, 210, Math.PI, 0);
  ctx.fill();

  // Village House on left with tin roof
  ctx.fillStyle = '#D6B87A'; // Clay wall
  ctx.fillRect(0, 340, 210, 260);
  // Corrugated tin roof
  ctx.fillStyle = '#8B9BA5';
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.lineTo(240, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();
  // Roof ridges
  ctx.strokeStyle = '#6E7C85';
  ctx.lineWidth = 3;
  for (let rx = 10; rx < 230; rx += 20) {
    ctx.beginPath();
    ctx.moveTo(rx, 340);
    ctx.lineTo(0, 260 + (rx * 0.35));
    ctx.stroke();
  }
  // Window
  ctx.fillStyle = '#5A8EB0';
  ctx.fillRect(60, 400, 80, 95);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 400, 80, 95);
  // Window bars
  for (let bx = 76; bx < 135; bx += 18) {
    ctx.beginPath(); ctx.moveTo(bx, 400); ctx.lineTo(bx, 495); ctx.stroke();
  }

  // Large Shade Tree behind brick wall
  ctx.fillStyle = '#5A351D'; // Trunk
  ctx.fillRect(360, 290, 42, 220);
  ctx.fillStyle = '#3E8E41'; // Foliage circles
  ctx.beginPath();
  ctx.arc(380, 220, 110, 0, Math.PI * 2);
  ctx.arc(320, 260, 80, 0, Math.PI * 2);
  ctx.arc(440, 250, 85, 0, Math.PI * 2);
  ctx.fill();

  // Banana Tree
  ctx.strokeStyle = '#2E7D32';
  ctx.lineWidth = 7;
  ctx.fillStyle = '#4CAF50';
  // Trunk
  ctx.beginPath();
  ctx.moveTo(215, 540); ctx.lineTo(210, 410);
  ctx.stroke();
  // Big leaves
  for (let a of [-0.6, -0.2, 0.4, 0.8]) {
    ctx.save();
    ctx.translate(210, 410);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(50, 0, 55, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Red Brick Wall & Gate
  ctx.fillStyle = '#C85A3D'; // Brick red
  ctx.fillRect(190, 450, 530, 130);
  // Brick mortar pattern
  ctx.strokeStyle = '#A8452D';
  ctx.lineWidth = 2;
  for (let by = 470; by <= 570; by += 20) {
    ctx.beginPath(); ctx.moveTo(190, by); ctx.lineTo(720, by); ctx.stroke();
  }

  // Gate Pillars
  ctx.fillStyle = '#D6D6D6';
  ctx.fillRect(520, 410, 36, 170);
  ctx.fillRect(680, 410, 36, 170);
  ctx.fillStyle = '#B0B0B0'; // Cap
  ctx.fillRect(514, 400, 48, 12);
  ctx.fillRect(674, 400, 48, 12);

  // 2. Village Courtyard Ground (Clay soil)
  ctx.fillStyle = '#E3C188';
  ctx.fillRect(0, 580, 720, 700);

  // Ground dirt texture & small tufts of grass
  ctx.fillStyle = '#4CAF50';
  for (let gx of [50, 180, 310, 620, 680]) {
    ctx.beginPath();
    ctx.moveTo(gx, 750); ctx.lineTo(gx - 8, 735); ctx.lineTo(gx, 742);
    ctx.lineTo(gx + 8, 735); ctx.closePath();
    ctx.fill();
  }

  // Character Shadows
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  ctx.beginPath();
  ctx.ellipse(350, 1070, 75, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(530, 1050, 65, 18, 0, 0, Math.PI * 2);
  ctx.ellipse(640, 1010, 60, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Characters in Ending
  // Uncle standing in center, tear on cheek, holding out the gift box
  const uncleTalk = Math.max(0, Math.sin(time * 7));
  drawUncleGlasses(ctx, {
    x: 350,
    y: 770,
    scale: 1.45,
    talking: uncleTalk,
    blink: (Math.sin(time * 3) > 0.94) ? 1 : 0
  });

  // Glistening tear under uncle's right eye
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(382, 698, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Gift Box handed forward by Uncle to Boy
  const boxFloat = Math.sin(time * 2.5) * 4;
  drawGiftBox(ctx, 440, 770 + boxFloat, 1.35);

  // Boy standing beside, delighted & surprised
  drawBoyGift(ctx, {
    x: 530,
    y: 770,
    scale: 1.4,
    talking: Math.max(0, Math.sin(time * 6)),
    blink: (Math.sin(time * 3.2) > 0.94) ? 1 : 0,
    sad: false
  });

  // Grandpa standing beside them with smiling expression
  drawGrandpa(ctx, {
    x: 640,
    y: 730,
    scale: 1.35,
    talking: 0,
    blink: (Math.sin(time * 2.8) > 0.94) ? 1 : 0
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawLivingRoomScene,
    drawCloseUpSofaScene,
    drawCourtyardEndingScene
  };
}