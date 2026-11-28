// Scene Renderers for Sirajul Huq Matbor Animation
// Clean 2D Animation: No watermarks, No logos, No text overlays
// Canvas Resolution: 720 x 1280 (9:16 vertical)

function drawNightCookingScene(ctx, time, progress) {
  // 1. Dark warm nocturnal background
  const bg = ctx.createRadialGradient(360, 640, 50, 360, 640, 650);
  bg.addColorStop(0, '#3A2016');
  bg.addColorStop(0.6, '#1C100B');
  bg.addColorStop(1, '#0C0604');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Soft floating fire embers
  for (let i = 0; i < 16; i++) {
    const ex = (Math.sin(time * 1.5 + i * 2) * 120 + 360);
    const ey = 900 - ((time * 60 + i * 50) % 600);
    const eAlpha = Math.max(0, 1 - ((900 - ey) / 600));
    ctx.fillStyle = `rgba(255, 170, 50, ${eAlpha * 0.7})`;
    ctx.beginPath();
    ctx.arc(ex, ey, 2.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Large central traditional earthen clay stove & simmering pot
  drawCookingPotStove(ctx, 360, 680, 2.1, time);
}

function drawVillageDayScene(ctx, time, progress, mode = 'normal') {
  // 1. Blue sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 520);
  skyGrad.addColorStop(0, '#75C2F6');
  skyGrad.addColorStop(1, '#D8EBF5');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 720, 520);

  // Clouds drifting slowly
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  const cx1 = (time * 6 + 60) % 900 - 150;
  ctx.beginPath();
  ctx.arc(cx1, 120, 38, 0, Math.PI * 2);
  ctx.arc(cx1 + 45, 110, 48, 0, Math.PI * 2);
  ctx.arc(cx1 + 90, 120, 35, 0, Math.PI * 2);
  ctx.fill();

  const cx2 = (time * 4 + 480) % 900 - 150;
  ctx.beginPath();
  ctx.arc(cx2, 180, 30, 0, Math.PI * 2);
  ctx.arc(cx2 + 35, 170, 40, 0, Math.PI * 2);
  ctx.arc(cx2 + 70, 180, 28, 0, Math.PI * 2);
  ctx.fill();

  // 2. Tall Coconut & Palm Trees in background
  const treePositions = [120, 280, 450, 620];
  for (let tx of treePositions) {
    // Slender trunk
    ctx.strokeStyle = '#6E4E37';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(tx, 520);
    ctx.quadraticCurveTo(tx + 15, 260, tx, 80);
    ctx.stroke();

    // Palm fronds
    ctx.save();
    ctx.translate(tx, 80);
    ctx.fillStyle = '#2D6A28';
    ctx.strokeStyle = '#1E4A1A';
    ctx.lineWidth = 3;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(55, 0, 55, 14, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // 3. Bamboo groves on far left and right edges
  ctx.fillStyle = '#4D8B41';
  ctx.strokeStyle = '#2E5B26';
  ctx.lineWidth = 2;
  // Left bamboo
  for (let bx = 10; bx <= 60; bx += 18) {
    ctx.fillRect(bx, 60, 10, 460);
    for (let by = 90; by < 520; by += 45) {
      ctx.strokeRect(bx - 2, by, 14, 3);
    }
  }
  // Right bamboo
  for (let bx = 650; bx <= 700; bx += 18) {
    ctx.fillRect(bx, 60, 10, 460);
    for (let by = 90; by < 520; by += 45) {
      ctx.strokeRect(bx - 2, by, 14, 3);
    }
  }

  // Green bushes & hedge behind houses
  ctx.fillStyle = '#3E7D32';
  ctx.beginPath();
  ctx.arc(180, 520, 160, Math.PI, 0);
  ctx.arc(540, 520, 170, Math.PI, 0);
  ctx.fill();

  // 4. Village Corrugated Tin Houses
  // House 1 (Left - Yellow wall, Blue tin roof)
  ctx.fillStyle = '#E8C547'; // Yellow clay wall
  ctx.fillRect(80, 360, 240, 160);
  // Blue tin roof
  ctx.fillStyle = '#2B5B84';
  ctx.beginPath();
  ctx.moveTo(60, 360); ctx.lineTo(200, 260); ctx.lineTo(340, 360); ctx.closePath();
  ctx.fill();
  // Roof corrugated lines
  ctx.strokeStyle = '#1D3F5E';
  ctx.lineWidth = 2.5;
  for (let rx = 75; rx <= 325; rx += 16) {
    ctx.beginPath(); ctx.moveTo(rx, 360); ctx.lineTo(200, 260); ctx.stroke();
  }
  // Window & Door
  ctx.fillStyle = '#5A351D';
  ctx.fillRect(100, 400, 45, 45); // Window left
  ctx.fillRect(255, 400, 45, 45); // Window right
  ctx.fillStyle = '#A32A2A'; // Red Door
  ctx.fillRect(175, 420, 50, 100);

  // House 2 (Right - Cyan wall, Red tin roof)
  ctx.fillStyle = '#4BA8B8'; // Cyan wall
  ctx.fillRect(400, 360, 240, 160);
  // Red tin roof
  ctx.fillStyle = '#B83A2A';
  ctx.beginPath();
  ctx.moveTo(380, 360); ctx.lineTo(520, 260); ctx.lineTo(660, 360); ctx.closePath();
  ctx.fill();
  // Roof lines
  ctx.strokeStyle = '#8E281C';
  ctx.lineWidth = 2.5;
  for (let rx = 395; rx <= 645; rx += 16) {
    ctx.beginPath(); ctx.moveTo(rx, 360); ctx.lineTo(520, 260); ctx.stroke();
  }
  // Window & Door
  ctx.fillStyle = '#5A351D';
  ctx.fillRect(420, 400, 45, 45);
  ctx.fillRect(575, 400, 45, 45);
  ctx.fillStyle = '#8E281C';
  ctx.fillRect(495, 420, 50, 100);

  // 5. Village Ground (Clay soil)
  ctx.fillStyle = '#C89D6C';
  ctx.fillRect(0, 520, 720, 760);
  ctx.fillStyle = '#B88B5A';
  ctx.fillRect(0, 520, 720, 20);

  // Character & Element Shadows
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.beginPath();
  ctx.ellipse(220, 970, 140, 28, 0, 0, Math.PI * 2); // Bench shadow
  ctx.ellipse(400, 980, 40, 12, 0, 0, Math.PI * 2);  // Girl shadow
  ctx.ellipse(570, 990, 120, 26, 0, 0, Math.PI * 2); // Bull shadow
  ctx.fill();

  // 6. Long Wooden Village Bench on Left
  ctx.fillStyle = '#6E4528';
  // Bench Top plank
  ctx.beginPath();
  ctx.roundRect(60, 880, 320, 32, 6);
  ctx.fill();
  // Bench Legs
  ctx.fillStyle = '#4E2F18';
  ctx.fillRect(80, 912, 22, 60);
  ctx.fillRect(205, 912, 22, 60);
  ctx.fillRect(340, 912, 22, 60);

  // 7. Characters
  // Sirajul Huq Matbor sitting on left of bench
  const matborTalk = (mode === 'matbor_speaking' || mode === 'normal') ? Math.max(0, Math.sin(time * 8)) : 0;
  drawSirajulHuqMatbor(ctx, {
    x: 140,
    y: 720,
    scale: 1.25,
    talking: matborTalk,
    blink: (Math.sin(time * 2.8) > 0.94) ? 1 : 0
  });

  // Meat Distribution List held by Sirajul Huq Matbor
  const listFloat = Math.sin(time * 2) * 3;
  drawMeatList(ctx, 205, 755 + listFloat, 1.15);

  // Villager sitting on right of bench
  const villagerTalk = (mode === 'villager_speaking') ? Math.max(0, Math.sin(time * 9)) : 0;
  drawVillager(ctx, {
    x: 275,
    y: 725,
    scale: 1.22,
    talking: villagerTalk,
    blink: (Math.sin(time * 3.2) > 0.94) ? 1 : 0
  });

  // Little Village Girl in Pink standing in center
  const girlTalk = (mode === 'girl_speaking') ? Math.max(0, Math.sin(time * 8.5)) : 0;
  drawVillageGirl(ctx, {
    x: 400,
    y: 840,
    scale: 1.25,
    talking: girlTalk,
    blink: (Math.sin(time * 3.5) > 0.94) ? 1 : 0
  });

  // Black Qurbani Bull standing on the right
  drawQurbaniBull(ctx, 565, 870, 1.2, time);
}

function drawCloseUpDiscussionScene(ctx, time, progress, mode = 'matbor') {
  // Focused portrait view of Sirajul Huq Matbor & Villager
  // Soft blurred village backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, 1280);
  bg.addColorStop(0, '#75B6DE');
  bg.addColorStop(0.4, '#CBE1D0');
  bg.addColorStop(0.7, '#D4B892');
  bg.addColorStop(1, '#9C784C');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Soft bokeh circles
  for (let i = 0; i < 8; i++) {
    const bx = (i * 110 + 40) % 720;
    const by = (i * 160 + 100) % 1280;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.arc(bx, by, 50 + (i % 3) * 20, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sirajul Huq Matbor on Left
  const matborTalk = (mode === 'matbor') ? Math.max(0, Math.sin(time * 8.5)) : 0;
  drawSirajulHuqMatbor(ctx, {
    x: 230,
    y: 560,
    scale: 1.85,
    talking: matborTalk,
    blink: (Math.sin(time * 2.9) > 0.94) ? 1 : 0
  });

  // List held between them
  drawMeatList(ctx, 360, 620, 1.5);

  // Villager on Right listening / speaking
  const villagerTalk = (mode === 'villager') ? Math.max(0, Math.sin(time * 9)) : 0;
  drawVillager(ctx, {
    x: 490,
    y: 570,
    scale: 1.8,
    talking: villagerTalk,
    blink: (Math.sin(time * 3.3) > 0.94) ? 1 : 0
  });
}

function drawDuskShedScene(ctx, time, progress) {
  // Twilight / Dusk village scene with shed
  const dusk = ctx.createLinearGradient(0, 0, 0, 600);
  dusk.addColorStop(0, '#2B3A55');
  dusk.addColorStop(0.5, '#564259');
  dusk.addColorStop(1, '#8D5B4C');
  ctx.fillStyle = dusk;
  ctx.fillRect(0, 0, 720, 600);

  // Dim evening ground
  ctx.fillStyle = '#4A3B32';
  ctx.fillRect(0, 600, 720, 680);

  // Palm trees silhouettes
  ctx.fillStyle = '#1A1E24';
  for (let tx of [100, 320, 600]) {
    ctx.fillRect(tx, 140, 12, 460);
    ctx.beginPath();
    ctx.arc(tx + 6, 140, 45, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bamboo groves silhouettes
  for (let bx = 10; bx <= 60; bx += 18) {
    ctx.fillRect(bx, 80, 10, 520);
  }
  for (let bx = 650; bx <= 700; bx += 18) {
    ctx.fillRect(bx, 80, 10, 520);
  }

  // Village Open Shed / Chhayaneer
  ctx.fillStyle = '#2A2421';
  // Posts
  ctx.fillRect(160, 480, 16, 220);
  ctx.fillRect(540, 480, 16, 220);
  // Roof
  ctx.beginPath();
  ctx.moveTo(120, 480);
  ctx.lineTo(360, 380);
  ctx.lineTo(600, 480);
  ctx.closePath();
  ctx.fill();

  // Steaming pot on stand inside shed
  drawCookingPotStove(ctx, 360, 620, 0.9, time);

  // Wooden bench
  ctx.fillStyle = '#3E2F28';
  ctx.beginPath();
  ctx.roundRect(140, 780, 440, 28, 4);
  ctx.fill();

  // Sirajul Huq Matbor sitting under shed in twilight, speaking thoughtfully
  const matborTalk = Math.max(0, Math.sin(time * 7.5));
  drawSirajulHuqMatbor(ctx, {
    x: 360,
    y: 690,
    scale: 1.45,
    talking: matborTalk,
    blink: (Math.sin(time * 3) > 0.94) ? 1 : 0
  });
}

function drawMeatDistributionCommunityScene(ctx, time, progress) {
  // Joyous community distribution scene
  // 1. Festive bright morning sky
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, '#5BB5E8');
  sky.addColorStop(1, '#C7E4F2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 520);

  // Village greenery
  ctx.fillStyle = '#3B8B32';
  ctx.beginPath();
  ctx.arc(160, 520, 190, Math.PI, 0);
  ctx.arc(560, 520, 200, Math.PI, 0);
  ctx.fill();

  // Ground
  ctx.fillStyle = '#D4A76A';
  ctx.fillRect(0, 520, 720, 760);

  // Shadows
  ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
  ctx.beginPath();
  ctx.ellipse(200, 1020, 70, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(360, 1020, 75, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(520, 1020, 65, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Characters
  // Villager receiving meat pack
  drawVillager(ctx, {
    x: 200,
    y: 770,
    scale: 1.35,
    talking: Math.max(0, Math.sin(time * 6)),
    blink: (Math.sin(time * 3) > 0.94) ? 1 : 0,
    shirtColor: '#4A8505'
  });

  // Sirajul Huq Matbor distributing and giving blessings
  drawSirajulHuqMatbor(ctx, {
    x: 360,
    y: 760,
    scale: 1.4,
    talking: Math.max(0, Math.sin(time * 8)),
    blink: (Math.sin(time * 2.8) > 0.94) ? 1 : 0
  });

  // Meat package held between them
  ctx.fillStyle = '#E8E8E8'; // Clean white food grade bag
  ctx.strokeStyle = '#BBB';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(265, 780, 42, 50, 6);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C8382B'; // Red tie ribbon
  ctx.fillRect(276, 775, 20, 6);

  // Little Girl in Pink smiling with joy
  drawVillageGirl(ctx, {
    x: 520,
    y: 830,
    scale: 1.35,
    talking: Math.max(0, Math.sin(time * 6.5)),
    blink: (Math.sin(time * 3.4) > 0.94) ? 1 : 0
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawNightCookingScene,
    drawVillageDayScene,
    drawCloseUpDiscussionScene,
    drawDuskShedScene,
    drawMeatDistributionCommunityScene
  };
}