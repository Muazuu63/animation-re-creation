// Scene Renderers for Story 2 (Clean: No watermark, No logo, No text overlays)
// Canvas: 720 x 1280

function drawSplitIntroScene(ctx, time, progress) {
  // Left half: Red
  ctx.fillStyle = '#C8382B';
  ctx.fillRect(0, 0, 360, 1280);

  // Right half: Green
  ctx.fillStyle = '#1D7846';
  ctx.fillRect(360, 0, 360, 1280);

  // White angled divider line
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(375, 0);
  ctx.lineTo(345, 1280);
  ctx.stroke();

  // Floating ambient bokeh circles
  for (let i = 0; i < 10; i++) {
    const rx = (i * 90 + 30) % 360;
    const ry = (i * 140 + 80) % 1280;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.arc(rx, ry, 35 + (i % 3) * 15, 0, Math.PI * 2);
    ctx.fill();

    const gx = 360 + rx;
    ctx.beginPath();
    ctx.arc(gx, ry, 35 + (i % 3) * 15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rakib on Left (Red side)
  drawRakib(ctx, {
    x: 180,
    y: 540,
    scale: 1.45,
    talking: Math.max(0, Math.sin(time * 10)),
    blink: (Math.sin(time * 3) > 0.95) ? 1 : 0
  });

  // Sojib on Right (Green side)
  drawSojib(ctx, {
    x: 540,
    y: 540,
    scale: 1.45,
    talking: (Math.sin(time * 8) > 0.3) ? 0.4 : 0,
    blink: (Math.sin(time * 2.8) > 0.95) ? 1 : 0
  });

  // Money Bundle in center floating between them
  const floatY = Math.sin(time * 2.5) * 8;
  drawTakaBundle(ctx, 360, 480 + floatY, 1.4);
}

function drawBikeShowroomScene(ctx, time, progress) {
  // Sky
  ctx.fillStyle = '#6BAFD8';
  ctx.fillRect(0, 0, 720, 400);

  // Sun
  ctx.fillStyle = '#FCE570';
  ctx.beginPath();
  ctx.arc(580, 160, 45, 0, Math.PI * 2);
  ctx.fill();

  // Shop Façade
  ctx.fillStyle = '#C8382B';
  ctx.fillRect(0, 240, 720, 120);

  // Shop Wall
  ctx.fillStyle = '#E8DEC8';
  ctx.fillRect(0, 360, 720, 920);

  // Big Showcase Glass Window
  ctx.fillStyle = '#C2E2F0';
  ctx.fillRect(40, 400, 420, 240);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 400, 420, 240);

  // Glass shine reflection
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.moveTo(80, 400); ctx.lineTo(140, 400);
  ctx.lineTo(60, 640); ctx.lineTo(0, 640);
  ctx.fill();

  // Motorcycle displayed in window
  drawMotorcycle(ctx, 250, 550, 1.3);

  // Door on right
  ctx.fillStyle = '#6E4528';
  ctx.fillRect(500, 400, 180, 360);
  ctx.fillStyle = '#E5C052';
  ctx.beginPath();
  ctx.arc(525, 540, 8, 0, Math.PI * 2);
  ctx.fill();

  // Counter
  ctx.fillStyle = '#7E5030';
  ctx.fillRect(400, 720, 300, 200);

  // Salesman behind counter
  drawSojib(ctx, {
    x: 550,
    y: 670,
    scale: 1.25,
    talking: Math.max(0, Math.sin(time * 9))
  });

  // Rakib in front
  drawRakib(ctx, {
    x: 200,
    y: 660,
    scale: 1.45,
    talking: (Math.sin(time * 11) > 0.2) ? 0.5 : 0,
    blink: (Math.sin(time * 3.2) > 0.95) ? 1 : 0
  });
}

function drawAutoRickshawScene(ctx, time, progress) {
  // Daytime countryside road
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#75B8E8');
  sky.addColorStop(1, '#D8EBF8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 1280);

  // Palm trees
  function drawPalm(px, py) {
    ctx.strokeStyle = '#5E422C';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + 10, py - 200, px - 15, py - 380);
    ctx.stroke();

    // Fronds
    ctx.fillStyle = '#26783E';
    for (let a = 0; a < 7; a++) {
      const ang = (a * Math.PI) / 6 - Math.PI / 1.5;
      ctx.save();
      ctx.translate(px - 15, py - 380);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(50, 0, 55, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawPalm(100, 750);
  drawPalm(640, 750);

  // Green bushes & landscape
  ctx.fillStyle = '#4B9E5A';
  ctx.beginPath();
  ctx.arc(180, 760, 150, 0, Math.PI * 2);
  ctx.arc(520, 770, 170, 0, Math.PI * 2);
  ctx.fill();

  // Road
  ctx.fillStyle = '#3E4249';
  ctx.fillRect(0, 750, 720, 530);

  // Animated road dashes
  ctx.fillStyle = '#8B8E96';
  const offset = (time * 120) % 200;
  for (let i = -1; i < 5; i++) {
    ctx.fillRect(40 + i * 200 - offset, 960, 100, 14);
  }

  // Sojib Driving Green Auto-rickshaw
  const bounce = Math.sin(time * 18) * 3;
  drawAutoRickshaw(ctx, 360, 680 + bounce, 2.2, '#2E8B57');

  // Sojib visible inside cabin
  drawSojib(ctx, {
    x: 340,
    y: 650 + bounce,
    scale: 0.95,
    talking: Math.max(0, Math.sin(time * 8))
  });
}

function drawFatherAccountsScene(ctx, time, progress) {
  // Dark cozy night room
  ctx.fillStyle = '#231F33';
  ctx.fillRect(0, 0, 720, 1280);

  // Window with moon
  ctx.fillStyle = '#111422';
  ctx.fillRect(60, 120, 180, 240);
  ctx.strokeStyle = '#443A52';
  ctx.lineWidth = 6;
  ctx.strokeRect(60, 120, 180, 240);
  ctx.beginPath();
  ctx.arc(150, 190, 35, 0, Math.PI * 2);
  ctx.fillStyle = '#FFF5CF';
  ctx.fill();

  // Warm hanging ceiling lamp
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(360, 0);
  ctx.lineTo(360, 140);
  ctx.stroke();

  // Lamp shade
  ctx.fillStyle = '#E5C052';
  ctx.beginPath();
  ctx.ellipse(360, 150, 50, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Light cone
  const lightCone = ctx.createRadialGradient(360, 160, 20, 360, 480, 380);
  lightCone.addColorStop(0, 'rgba(255, 235, 140, 0.45)');
  lightCone.addColorStop(1, 'rgba(255, 235, 140, 0)');
  ctx.fillStyle = lightCone;
  ctx.beginPath();
  ctx.moveTo(330, 160);
  ctx.lineTo(60, 900);
  ctx.lineTo(660, 900);
  ctx.lineTo(390, 160);
  ctx.closePath();
  ctx.fill();

  // Wooden Desk
  ctx.fillStyle = '#6E4226';
  ctx.beginPath();
  ctx.roundRect(100, 680, 520, 260, 12);
  ctx.fill();
  ctx.fillStyle = '#8B5634';
  ctx.fillRect(90, 670, 540, 24);

  // Account Ledger / Notebook on desk
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(300, 650, 120, 40, 4);
  ctx.fill();
  ctx.strokeStyle = '#C8382B';
  ctx.lineWidth = 2;
  ctx.strokeRect(300, 650, 120, 40);

  // Father sitting behind desk
  drawFather(ctx, {
    x: 360,
    y: 530,
    scale: 1.5,
    talking: Math.max(0, Math.sin(time * 9)),
    blink: (Math.sin(time * 3.4) > 0.95) ? 1 : 0
  });
}

function drawThreeAutosYardScene(ctx, time, progress) {
  // Morning rural sky
  const sky = ctx.createLinearGradient(0, 0, 0, 500);
  sky.addColorStop(0, '#E8B682');
  sky.addColorStop(1, '#F4DEBA');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 1280);

  // Palm trees in background
  function drawPalm(px, py) {
    ctx.strokeStyle = '#5E422C';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + 10, py - 180, px - 15, py - 340);
    ctx.stroke();

    ctx.fillStyle = '#26783E';
    for (let a = 0; a < 6; a++) {
      const ang = (a * Math.PI) / 5 - Math.PI / 1.5;
      ctx.save();
      ctx.translate(px - 15, py - 340);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(45, 0, 50, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawPalm(80, 650);
  drawPalm(620, 650);

  // Village tin roof house
  ctx.fillStyle = '#87949E';
  ctx.beginPath();
  ctx.moveTo(20, 550);
  ctx.lineTo(240, 440);
  ctx.lineTo(460, 550);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4B555E';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#CBB69E';
  ctx.fillRect(60, 550, 360, 180);

  // Ground yard
  ctx.fillStyle = '#BCA17A';
  ctx.fillRect(0, 720, 720, 560);

  // 3 Auto-rickshaws lined up in yard!
  // 1. Green Auto
  drawAutoRickshaw(ctx, 380, 680, 1.25, '#237B47');
  // 2. Blue Auto
  drawAutoRickshaw(ctx, 490, 710, 1.35, '#2565B8');
  // 3. Yellow Auto
  drawAutoRickshaw(ctx, 610, 750, 1.45, '#DDA823');

  // Sojib standing proudly in yard on left
  drawSojib(ctx, {
    x: 180,
    y: 630,
    scale: 1.5,
    talking: Math.max(0, Math.sin(time * 9)),
    blink: (Math.sin(time * 3) > 0.95) ? 1 : 0
  });
}

function drawVerandaNightReflectionScene(ctx, time, progress) {
  // Midnight sky
  const sky = ctx.createLinearGradient(0, 0, 0, 1280);
  sky.addColorStop(0, '#0F172A');
  sky.addColorStop(0.6, '#1E293B');
  sky.addColorStop(1, '#0F172A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 1280);

  // Full Moon
  ctx.fillStyle = '#F5F3CE';
  ctx.beginPath();
  ctx.arc(580, 150, 48, 0, Math.PI * 2);
  ctx.fill();
  const moonGlow = ctx.createRadialGradient(580, 150, 48, 580, 150, 130);
  moonGlow.addColorStop(0, 'rgba(245, 243, 206, 0.3)');
  moonGlow.addColorStop(1, 'rgba(245, 243, 206, 0)');
  ctx.fillStyle = moonGlow;
  ctx.fillRect(400, 0, 360, 360);

  // Stars
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 30; i++) {
    const sx = (i * 127 + 23) % 720;
    const sy = (i * 241 + 59) % 700;
    const pulse = Math.abs(Math.sin(time * 2 + i));
    ctx.globalAlpha = 0.2 + pulse * 0.8;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.8 + pulse * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Distant silhouette of trees and house
  ctx.fillStyle = '#080C14';
  ctx.fillRect(0, 600, 720, 160);

  // Veranda Wooden Railing
  ctx.fillStyle = '#5A3E26';
  ctx.fillRect(0, 760, 720, 520);
  ctx.fillStyle = '#785333';
  ctx.fillRect(0, 750, 720, 24);

  // Vertical balusters
  for (let b = 0; b < 10; b++) {
    ctx.fillRect(35 + b * 72, 774, 18, 500);
  }

  // Rakib (sad, looking down/talking)
  drawRakib(ctx, {
    x: 240,
    y: 570,
    scale: 1.45,
    sad: true,
    talking: Math.max(0, Math.sin(time * 9)),
    blink: (Math.sin(time * 3) > 0.95) ? 1 : 0
  });

  // Sojib (listening, comforting brother)
  drawSojib(ctx, {
    x: 480,
    y: 570,
    scale: 1.45,
    talking: (Math.sin(time * 7) > 0.4) ? 0.3 : 0,
    blink: (Math.sin(time * 2.8) > 0.95) ? 1 : 0
  });
}

function drawRichDadBookScene(ctx, time, progress) {
  // Deep dark cosmic background
  const bg = ctx.createLinearGradient(0, 0, 0, 1280);
  bg.addColorStop(0, '#0D1B2A');
  bg.addColorStop(0.5, '#1B263B');
  bg.addColorStop(1, '#0D1B2A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Sparkling golden stars
  for (let i = 0; i < 25; i++) {
    const sx = (i * 163 + 41) % 720;
    const sy = (i * 227 + 61) % 1280;
    const pulse = Math.abs(Math.sin(time * 3 + i));
    ctx.fillStyle = '#F4D06F';
    ctx.globalAlpha = 0.3 + pulse * 0.7;
    ctx.beginPath();
    ctx.arc(sx, sy, 2.5 + pulse * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Central radiant glow
  const bookGlow = ctx.createRadialGradient(360, 560, 40, 360, 560, 320);
  bookGlow.addColorStop(0, 'rgba(46, 139, 87, 0.4)');
  bookGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bookGlow;
  ctx.fillRect(0, 200, 720, 720);

  // Book floating with subtle gentle hover
  const hoverY = Math.sin(time * 2) * 10;
  const bx = 360;
  const by = 550 + hoverY;

  // Book shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath();
  ctx.ellipse(bx, 840, 180, 35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Book Spine & Cover (Emerald Green)
  ctx.fillStyle = '#1B5E3C';
  ctx.beginPath();
  ctx.roundRect(bx - 175, by - 240, 350, 480, 18);
  ctx.fill();

  // Golden Frame on Cover
  ctx.strokeStyle = '#F4D06F';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(bx - 145, by - 210, 290, 420, 10);
  ctx.stroke();

  // Inner decorative golden divider
  ctx.strokeStyle = '#F4D06F';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(bx - 90, by + 10);
  ctx.lineTo(bx + 90, by + 10);
  ctx.stroke();

  // Stacks of cash & auto icon floating around book
  drawTakaBundle(ctx, bx - 140, by + 160, 1.1);
  drawAutoRickshaw(ctx, bx + 130, by + 160, 0.85, '#2DAA65');
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawSplitIntroScene,
    drawBikeShowroomScene,
    drawAutoRickshawScene,
    drawFatherAccountsScene,
    drawThreeAutosYardScene,
    drawVerandaNightReflectionScene,
    drawRichDadBookScene
  };
}
