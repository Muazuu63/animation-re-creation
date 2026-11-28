// Highly Detailed Story-Accurate Scene Renderers for Gram Golpo (141.27s)
// Clean 2D Animation: With Dialogue Speech Bubbles & Bengali Captions, No Watermark, No Logo

function drawSpeechBubble(ctx, text, x, y, w, h, tailX, tailY) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 2.5;

  // Box
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Pointer Tail
  ctx.beginPath();
  ctx.moveTo(tailX - 12, y + h / 2 - 2);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(tailX + 12, y + h / 2 - 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dialogue Text
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#1A1818';
  ctx.font = "bold 23px 'Nirmala UI', Arial, sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);

  ctx.restore();
}

function drawNarrationPill(ctx, words, highlightIndex = -1, y = 1140) {
  ctx.save();
  ctx.font = "bold 23px 'Nirmala UI', Arial, sans-serif";
  const fullText = words.join(' ');
  const textWidth = ctx.measureText(fullText).width;
  const pillW = textWidth + 50;
  const pillH = 48;
  const pillX = 360 - pillW / 2;

  // Dark translucent pill
  ctx.fillStyle = 'rgba(25, 20, 32, 0.88)';
  ctx.beginPath();
  ctx.roundRect(pillX, y - pillH / 2, pillW, pillH, 24);
  ctx.fill();

  let curX = 360 - textWidth / 2;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  words.forEach((word, idx) => {
    ctx.fillStyle = (idx === highlightIndex) ? '#F5C542' : '#FFFFFF';
    ctx.fillText(word, curX, y);
    curX += ctx.measureText(word + ' ').width;
  });

  ctx.restore();
}

function drawSteam(ctx, x, y, time, offset = 0) {
  ctx.save();
  ctx.lineWidth = 2.5;
  const t = (time * 2 + offset) % 3;
  const alpha = 1 - (t / 3);
  ctx.strokeStyle = `rgba(230, 230, 230, ${alpha * 0.5})`;
  
  const yStart = y - t * 25;
  ctx.beginPath();
  ctx.moveTo(x, yStart);
  ctx.bezierCurveTo(x - 5, yStart - 10, x + 5, yStart - 20, x, yStart - 30);
  ctx.stroke();
  ctx.restore();
}

function drawTeaCup(ctx, x, y, time, offset = 0) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, 8, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-14, -10); ctx.lineTo(14, -10); ctx.lineTo(11, 7); ctx.lineTo(-11, 7);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#8B4513';
  ctx.beginPath();
  ctx.ellipse(0, -9, 12, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(-12, -2, 24, 3);

  drawSteam(ctx, 0, -12, time, offset);
  ctx.restore();
}

function drawLivingRoomBase(ctx) {
  // Wall Background
  ctx.fillStyle = '#F5EDE0';
  ctx.fillRect(0, 0, 720, 680);
  ctx.strokeStyle = '#EADECB';
  ctx.lineWidth = 3;
  for (let x = 30; x < 720; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 680); ctx.stroke();
  }

  // Picture frame
  ctx.fillStyle = '#D9A441';
  ctx.fillRect(70, 40, 150, 110);
  ctx.fillStyle = '#222';
  ctx.fillRect(76, 46, 138, 98);
  ctx.fillStyle = '#F5F5F0';
  ctx.fillRect(80, 50, 130, 90);
  ctx.fillStyle = '#888';
  ctx.beginPath();
  ctx.arc(125, 85, 14, 0, Math.PI * 2);
  ctx.arc(165, 85, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(112, 100, 26, 35);
  ctx.fillRect(152, 100, 26, 35);

  // Red door on the right
  ctx.fillStyle = '#3E2516';
  ctx.fillRect(490, 80, 210, 560);
  ctx.fillStyle = '#B83232';
  ctx.fillRect(500, 90, 190, 550);
  ctx.strokeStyle = '#8E2020';
  ctx.lineWidth = 3;
  for (let dx = 525; dx < 685; dx += 25) {
    ctx.beginPath(); ctx.moveTo(dx, 90); ctx.lineTo(dx, 640); ctx.stroke();
  }
  ctx.fillStyle = '#E5C052';
  ctx.beginPath(); ctx.arc(520, 360, 6, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#C89D6C';
  ctx.fillRect(0, 620, 720, 20);

  // Flooring
  ctx.fillStyle = '#C68E5A';
  ctx.fillRect(0, 640, 720, 640);
  ctx.strokeStyle = '#9E6735';
  ctx.lineWidth = 2.5;
  for (let y = 680; y <= 1280; y += 75) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke();
  }

  // Rug
  ctx.fillStyle = '#782835';
  ctx.fillRect(40, 840, 640, 400);
  ctx.strokeStyle = '#E5C052';
  ctx.lineWidth = 5;
  ctx.strokeRect(55, 855, 610, 370);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(63, 863, 594, 354);

  // Teal Sofa
  ctx.fillStyle = '#267375';
  ctx.beginPath();
  ctx.roundRect(40, 440, 370, 340, 16);
  ctx.fill();
  ctx.strokeStyle = '#1B5456';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(225, 440); ctx.lineTo(225, 780); ctx.stroke();

  ctx.fillStyle = '#1D5C5E';
  ctx.beginPath(); ctx.roundRect(30, 740, 390, 100, 12); ctx.fill();

  ctx.fillStyle = '#2F8587';
  ctx.beginPath();
  ctx.roundRect(20, 560, 48, 260, 14);
  ctx.roundRect(375, 560, 48, 260, 14);
  ctx.fill();
}

function drawCoffeeTable(ctx, time, withBox = true) {
  ctx.fillStyle = '#5A351D';
  ctx.beginPath(); ctx.roundRect(70, 910, 480, 42, 6); ctx.fill();
  ctx.fillStyle = '#422412';
  ctx.fillRect(95, 952, 22, 105);
  ctx.fillRect(495, 952, 22, 105);
  ctx.fillRect(95, 1010, 422, 16);

  drawTeaCup(ctx, 160, 902, time, 0);
  drawTeaCup(ctx, 240, 902, time, 1);
  drawTeaCup(ctx, 320, 902, time, 2);

  if (withBox) {
    drawGiftBox(ctx, 430, 895, 1.4);
  }
}

// Scene 1: Living room argument (0 - 10s)
function drawIntroLivingRoomScene(ctx, time) {
  drawLivingRoomBase(ctx);

  drawGrandpa(ctx, { x: 135, y: 620, scale: 1.25, talking: 0, blink: (Math.sin(time * 2.7) > 0.94) ? 1 : 0 });
  drawBoyGift(ctx, { x: 295, y: 615, scale: 1.28, talking: 0, blink: (Math.sin(time * 3.1) > 0.94) ? 1 : 0, sad: true });
  drawCoffeeTable(ctx, time, true);

  const uncleTalk = Math.max(0, Math.sin(time * 8.5));
  drawUncleGlasses(ctx, { x: 550, y: 620, scale: 1.35, talking: uncleTalk, blink: (Math.sin(time * 3.2) > 0.93) ? 1 : 0 });

  drawSpeechBubble(ctx, "এই বেতনে আমি আমার মেয়েরে বিয়া দিমু?", 380, 360, 440, 65, 520, 520);
}

// Scene 2: Wedding Dream (10 - 20s)
function drawWeddingDreamScene(ctx, time) {
  // Sunny sky
  ctx.fillStyle = '#65BAE8';
  ctx.fillRect(0, 0, 720, 600);

  // Big bright sun
  ctx.fillStyle = '#FCE570';
  ctx.beginPath(); ctx.arc(620, 90, 48, 0, Math.PI * 2); ctx.fill();

  // Colorful bunting flags across top
  const flagColors = ['#E63946', '#F1FAEE', '#A8DADC', '#457B9D', '#1D3557', '#F4A261', '#E76F51'];
  for (let row = 0; row < 2; row++) {
    const yBase = 60 + row * 45;
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, yBase);
    ctx.quadraticCurveTo(360, yBase + 40, 720, yBase);
    ctx.stroke();

    for (let i = 0; i < 14; i++) {
      const fx = i * 52 + 10;
      const t = (fx / 720);
      const fy = yBase + (4 * t * (1 - t)) * 40;
      ctx.fillStyle = flagColors[i % flagColors.length];
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + 30, fy);
      ctx.lineTo(fx + 15, fy + 32);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Ground
  ctx.fillStyle = '#D6B485';
  ctx.fillRect(0, 600, 720, 680);

  // Red wedding carpet
  ctx.fillStyle = '#A31C2D';
  ctx.fillRect(60, 780, 600, 420);
  ctx.strokeStyle = '#E5C052';
  ctx.lineWidth = 4;
  ctx.strokeRect(70, 790, 580, 400);

  // Large floral backdrop with yellow marigold curtain
  ctx.fillStyle = '#FFF8EE';
  ctx.fillRect(100, 260, 520, 520);
  ctx.fillStyle = '#B82835';
  ctx.fillRect(95, 250, 530, 28);

  // Marigold dots
  ctx.fillStyle = '#F5A623';
  for (let mx = 120; mx < 600; mx += 26) {
    for (let my = 295; my < 760; my += 24) {
      ctx.beginPath(); ctx.arc(mx, my, 7, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Groom on left (Boy in white kurta & yellow topor)
  ctx.save();
  ctx.translate(260, 680);
  ctx.scale(1.3, 1.3);
  // White kurta
  ctx.fillStyle = '#FFF';
  ctx.fillRect(-28, -20, 56, 120);
  ctx.fillRect(-18, 100, 16, 60);
  ctx.fillRect(2, 100, 16, 60);
  // Topor Crown
  ctx.fillStyle = '#F5C542';
  ctx.beginPath();
  ctx.moveTo(-22, -65); ctx.lineTo(22, -65); ctx.lineTo(0, -115); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#C8382B';
  ctx.fillRect(-18, -68, 36, 5);
  // Head
  ctx.fillStyle = '#B8825E';
  ctx.beginPath(); ctx.arc(0, -45, 26, 0, Math.PI * 2); ctx.fill();
  // Eyes & Smile
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(-9, -45, 3.5, 0, Math.PI * 2); ctx.arc(9, -45, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -32, 7, 0, Math.PI); ctx.stroke();
  ctx.restore();

  // Bride Maisha on right (Red bridal saree & veil)
  ctx.save();
  ctx.translate(460, 680);
  ctx.scale(1.3, 1.3);
  // Red saree
  ctx.fillStyle = '#C82333';
  ctx.beginPath(); ctx.moveTo(-30, -20); ctx.lineTo(30, -20); ctx.lineTo(40, 150); ctx.lineTo(-40, 150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F5C542';
  ctx.fillRect(-38, 140, 76, 8); // Gold border
  // Veil
  ctx.fillStyle = '#A31826';
  ctx.beginPath(); ctx.arc(0, -45, 36, Math.PI * 0.9, Math.PI * 2.1); ctx.lineTo(32, 10); ctx.lineTo(-32, 10); ctx.closePath(); ctx.fill();
  // Face
  ctx.fillStyle = '#D9A07A';
  ctx.beginPath(); ctx.arc(0, -42, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#C82333';
  ctx.beginPath(); ctx.arc(0, -52, 3.5, 0, Math.PI * 2); ctx.fill(); // Bindi
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(-8, -42, 3, 0, Math.PI * 2); ctx.arc(8, -42, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -30, 6, 0, Math.PI); ctx.stroke();
  ctx.restore();

  // Proud Uncle in the middle
  drawUncleGlasses(ctx, { x: 360, y: 560, scale: 1.15, talking: 0, blink: 0 });

  drawNarrationPill(ctx, ["নানুকড়াই", "সেই", "উঠানে", "দাঁড়িয়ে"], 0);
}

// Scene 3: Time Rewind Clock (20 - 30s)
function drawRewindClockScene(ctx, time) {
  // Dark cosmic blue
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 720, 1280);

  // Speed streaks
  ctx.strokeStyle = 'rgba(100, 140, 200, 0.25)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 15; i++) {
    const sy = (i * 85 + 40) % 1280;
    const len = 150 + (i % 5) * 60;
    ctx.beginPath();
    ctx.moveTo(30, sy); ctx.lineTo(30 + len, sy);
    ctx.stroke();
  }

  // White Analog Clock Face
  ctx.save();
  ctx.translate(360, 520);
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
  ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.arc(0, 0, 140, 0, Math.PI * 2); ctx.fill();
  ctx.shadowColor = 'transparent';

  // Clock hour ticks
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 4;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 115, Math.sin(a) * 115);
    ctx.lineTo(Math.cos(a) * 130, Math.sin(a) * 130);
    ctx.stroke();
  }

  // Fast reverse spinning clock hands
  const spin = -time * 12;
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(spin) * 85, Math.sin(spin) * 85); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(spin * 0.2) * 55, Math.sin(spin * 0.2) * 55); ctx.stroke();
  ctx.fillStyle = '#222';
  ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();

  // Red Double Rewind Arrows <<
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.moveTo(-45, 175); ctx.lineTo(-10, 155); ctx.lineTo(-10, 195); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-10, 175); ctx.lineTo(25, 155); ctx.lineTo(25, 195); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Yellow Banner: চলুন, শুরু থেকে শুনি
  ctx.fillStyle = '#F5C542';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.roundRect(140, 780, 440, 75, 16);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  ctx.fillStyle = '#1E1B18';
  ctx.font = "bold 28px 'Nirmala UI', Arial, sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText("চলুন, শুরু থেকে শুনি", 360, 818);
}

// Scene 4: Sweet Box Focus (30 - 40s)
function drawSweetBoxFocusScene(ctx, time) {
  drawLivingRoomBase(ctx);

  drawGrandpa(ctx, { x: 135, y: 620, scale: 1.25, talking: 0, blink: 0 });
  drawBoyGift(ctx, { x: 295, y: 615, scale: 1.28, talking: 0, blink: 0, sad: true });
  drawCoffeeTable(ctx, time, true);

  drawUncleGlasses(ctx, { x: 550, y: 620, scale: 1.35, talking: 0, blink: 0 });

  // Glowing pulsating ring around sweet box
  const pulse = Math.sin(time * 6) * 6;
  ctx.save();
  ctx.strokeStyle = 'rgba(245, 197, 66, 0.85)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(430, 895, 65 + pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  drawNarrationPill(ctx, ["তখনও", "মিষ্টির", "বাক্স", "খোলা", "হয়নি।"], 3);
}

// Scene 5: Hardworking Hand with Grease/Coal Marks (40 - 50s)
function drawHardworkingHandScene(ctx, time) {
  // Industrial beige backdrop
  ctx.fillStyle = '#D9C8B4';
  ctx.fillRect(0, 0, 720, 1280);

  // Factory chimney silhouette in top left
  ctx.fillStyle = '#5A4E45';
  ctx.fillRect(90, 120, 110, 50);
  ctx.fillRect(170, 70, 22, 60);
  // Chimney smoke puffs
  ctx.fillStyle = 'rgba(90, 78, 70, 0.4)';
  ctx.beginPath();
  ctx.arc(181, 45, 15, 0, Math.PI * 2);
  ctx.arc(195, 25, 22, 0, Math.PI * 2);
  ctx.fill();

  // Rotating mechanical gears in top right
  const gRot = time * 2;
  ctx.save();
  ctx.translate(560, 140);
  ctx.rotate(gRot);
  ctx.fillStyle = '#6E7C85';
  ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const ga = (i * Math.PI) / 4;
    ctx.fillRect(Math.cos(ga) * 38 - 6, Math.sin(ga) * 38 - 6, 12, 12);
  }
  ctx.fillStyle = '#D9C8B4';
  ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Large Open Hand of young worker
  ctx.save();
  ctx.translate(360, 620);
  const skin = '#B8825E';

  // Blue shirt sleeve
  ctx.fillStyle = '#7EB8E2';
  ctx.fillRect(-120, 180, 240, 300);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 4;
  ctx.strokeRect(-120, 180, 240, 300);

  // Wrist
  ctx.fillStyle = skin;
  ctx.fillRect(-90, 100, 180, 85);
  ctx.strokeRect(-90, 100, 180, 85);

  // Palm
  ctx.beginPath();
  ctx.roundRect(-125, -90, 250, 200, 20);
  ctx.fill(); ctx.stroke();

  // 4 Fingers
  const fingerX = [-90, -32, 26, 84];
  const fingerH = [210, 250, 240, 190];
  for (let f = 0; f < 4; f++) {
    ctx.beginPath();
    ctx.roundRect(fingerX[f], -90 - fingerH[f], 52, fingerH[f], 26);
    ctx.fill(); ctx.stroke();
  }

  // Thumb
  ctx.beginPath();
  ctx.roundRect(110, -30, 60, 140, 28);
  ctx.fill(); ctx.stroke();

  // Dark coal / machine grease stains
  ctx.fillStyle = '#2B2625';
  ctx.beginPath();
  ctx.ellipse(-30, -20, 35, 25, 0.3, 0, Math.PI * 2);
  ctx.ellipse(35, 10, 42, 28, -0.2, 0, Math.PI * 2);
  ctx.ellipse(0, 50, 30, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(-65, 15, 24, 18, 0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  drawNarrationPill(ctx, ["কালো", "দাগ", "তখনও", "পুরোপুরি", "ওঠেনি।"], 0);
}

// Scene 6: Grandpa Comforting Boy (50 - 62s)
function drawGrandpaComfortScene(ctx, time) {
  drawLivingRoomBase(ctx);

  // Grandpa putting hand on boy's shoulder
  const grandpaTalk = Math.max(0, Math.sin(time * 8));
  drawGrandpa(ctx, { x: 135, y: 620, scale: 1.25, talking: grandpaTalk, blink: 0 });

  // Arm reaching over to boy
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(175, 620); ctx.lineTo(260, 640); ctx.stroke();

  drawBoyGift(ctx, { x: 295, y: 615, scale: 1.28, talking: 0, blink: 0, sad: true });
  drawCoffeeTable(ctx, time, true);

  // Spinning gear next to boy's head
  ctx.save();
  ctx.translate(330, 480);
  ctx.rotate(time * 2);
  ctx.fillStyle = '#718096';
  ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F5EDE0';
  ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  drawUncleGlasses(ctx, { x: 550, y: 620, scale: 1.35, talking: 0, blink: 0 });

  drawSpeechBubble(ctx, "একদিনও কামে কামাই দেয় নাই।", 340, 340, 360, 65, 220, 530);
}

// Scene 7: Grandpa Standing & Giving Salam (62 - 72s)
function drawGrandpaSalamScene(ctx, time) {
  drawLivingRoomBase(ctx);

  // Grandpa standing tall beside sofa, touching forehead in Salam
  ctx.save();
  ctx.translate(170, 560);
  ctx.scale(1.35, 1.35);
  // Body
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-35, -10, 70, 160);
  ctx.fillStyle = '#8B6A47';
  ctx.fillRect(-30, -10, 20, 160);
  // Head & Topi
  ctx.fillStyle = '#B8825E';
  ctx.beginPath(); ctx.arc(0, -55, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFF';
  ctx.beginPath(); ctx.arc(0, -68, 34, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#E8E5E2';
  ctx.beginPath(); ctx.arc(0, -35, 30, 0, Math.PI); ctx.fill();
  // Hand touching forehead in respectful Salam
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(35, 10); ctx.lineTo(48, -40); ctx.lineTo(25, -60); ctx.stroke();
  ctx.fillStyle = '#B8825E';
  ctx.beginPath(); ctx.arc(25, -60, 10, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  drawBoyGift(ctx, { x: 330, y: 620, scale: 1.3, talking: 0, blink: 0, sad: true });
  drawCoffeeTable(ctx, time, true);

  drawUncleGlasses(ctx, { x: 550, y: 620, scale: 1.35, talking: 0, blink: 0 });

  drawNarrationPill(ctx, ["তিনি", "উঠে", "দাঁড়িয়ে", "সালাম", "দিলেন,"], 3);
}

// Scene 8: Uncle Alone After They Leave (72 - 80s)
function drawUncleAloneScene(ctx, time) {
  drawLivingRoomBase(ctx);

  // Empty Sofa! Tea cups still steaming
  drawCoffeeTable(ctx, time, true);

  // Uncle alone with crossed arms looking troubled
  drawUncleGlasses(ctx, { x: 520, y: 620, scale: 1.4, talking: 0, blink: (Math.sin(time * 3) > 0.94) ? 1 : 0 });

  drawNarrationPill(ctx, ["ওরা", "চলে", "যেতেই", "পর্দার", "আড়াল"], 3);
}

// Scene 9: Mother Steps Out and Confronts Uncle (80 - 90s)
function drawMotherLectureScene(ctx, time) {
  drawLivingRoomBase(ctx);
  drawCoffeeTable(ctx, time, true);

  // Uncle listening sheepishly
  drawUncleGlasses(ctx, { x: 470, y: 630, scale: 1.32, talking: 0, blink: 0 });

  // Mother in green saree
  const mTalk = Math.max(0, Math.sin(time * 9));
  drawMotherSaree(ctx, { x: 615, y: 630, scale: 1.35, talking: mTalk, blink: (Math.sin(time * 2.8) > 0.93) ? 1 : 0 });

  if (time < 85.0) {
    drawSpeechBubble(ctx, "আমার আব্বা কিন্তু তোমারে দরজা থেকে ফিরায় দেয় নাই।", 340, 340, 520, 65, 590, 520);
  } else {
    drawSpeechBubble(ctx, "বিয়ার সময় তোমার বেতন আছিল সাড়ে তিন হাজার টাকা।", 350, 340, 520, 65, 590, 520);
  }
}

// Scene 10: Vintage Photo Frame Flashback (90 - 100s)
function drawVintagePhotoFrameScene(ctx, time) {
  // Vintage sepia tone room
  ctx.fillStyle = '#C8B8A0';
  ctx.fillRect(0, 0, 720, 1280);

  // Hanging beaded garland
  ctx.fillStyle = '#E5D5C0';
  for (let i = 0; i < 24; i++) {
    const gx = i * 30 + 15;
    const gy = 320 + Math.sin(i * 0.3) * 45;
    ctx.beginPath(); ctx.arc(gx, gy, 8, 0, Math.PI * 2); ctx.fill();
  }

  // Large hanging picture frame
  ctx.fillStyle = '#4A3525';
  ctx.fillRect(160, 220, 400, 600);
  ctx.fillStyle = '#EAE0D0';
  ctx.fillRect(175, 235, 370, 570);

  // Sepia Young Uncle & Young Mother
  ctx.save();
  ctx.translate(300, 540);
  ctx.scale(1.15, 1.15);
  // Young Uncle
  ctx.fillStyle = '#777';
  ctx.fillRect(-22, -20, 44, 110);
  ctx.fillRect(-15, 90, 12, 60); ctx.fillRect(3, 90, 12, 60);
  ctx.fillStyle = '#C2B09A';
  ctx.beginPath(); ctx.arc(0, -45, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath(); ctx.arc(-8, -45, 3, 0, Math.PI * 2); ctx.arc(8, -45, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -32, 5, 0, Math.PI); ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(430, 540);
  ctx.scale(1.15, 1.15);
  // Young Mother
  ctx.fillStyle = '#666';
  ctx.beginPath(); ctx.moveTo(-25, -20); ctx.lineTo(25, -20); ctx.lineTo(35, 140); ctx.lineTo(-35, 140); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#C2B09A';
  ctx.beginPath(); ctx.arc(0, -42, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath(); ctx.arc(-7, -42, 2.5, 0, Math.PI * 2); ctx.arc(7, -42, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  drawNarrationPill(ctx, ["ছবির", "ভেতরের", "রোগা", "ছেলেটার", "গায়েও"], 2);
}

// Scene 11: Uncle Running Out to Yard (100 - 118s)
function drawUncleRunYardScene(ctx, time) {
  // Outdoor Sky
  ctx.fillStyle = '#75C2F6';
  ctx.fillRect(0, 0, 720, 520);
  ctx.fillStyle = '#FCE570';
  ctx.beginPath(); ctx.arc(600, 80, 42, 0, Math.PI * 2); ctx.fill();

  // Tin house
  ctx.fillStyle = '#D6B87A';
  ctx.fillRect(0, 320, 240, 260);
  ctx.fillStyle = '#8B9BA5';
  ctx.beginPath(); ctx.moveTo(0, 240); ctx.lineTo(260, 320); ctx.lineTo(0, 320); ctx.closePath(); ctx.fill();

  // Banana tree & tree
  ctx.fillStyle = '#5A351D';
  ctx.fillRect(380, 280, 40, 240);
  ctx.fillStyle = '#3E8E41';
  ctx.beginPath(); ctx.arc(400, 200, 110, 0, Math.PI * 2); ctx.fill();

  // Ground
  ctx.fillStyle = '#E3C188';
  ctx.fillRect(0, 520, 720, 760);

  // Uncle running to center, panting/shocked
  drawUncleGlasses(ctx, { x: 360, y: 720, scale: 1.45, talking: 0, blink: 0 });

  // Boy & Grandpa walking away in distance
  ctx.save();
  ctx.translate(560, 580);
  ctx.scale(0.8, 0.8);
  drawGrandpa(ctx, { x: 70, y: 0, scale: 1, talking: 0, blink: 0 });
  drawBoyGift(ctx, { x: 0, y: 0, scale: 1, talking: 0, blink: 0, sad: true });
  ctx.restore();

  if (time < 108.0) {
    drawNarrationPill(ctx, ["দৌড়ে", "উঠানে", "নেমে", "গেলেন।"], 0);
  } else {
    drawNarrationPill(ctx, ["গেটের", "কাছে", "থমকে", "দাঁড়ানো"], 2);
  }
}

// Scene 12: Tears, Repentance & Reconciliation (118 - 130s)
function drawUncleReconciliationScene(ctx, time) {
  // Courtyard ending
  ctx.fillStyle = '#75C2F6';
  ctx.fillRect(0, 0, 720, 520);
  ctx.fillStyle = '#D6B87A';
  ctx.fillRect(0, 320, 240, 260);
  ctx.fillStyle = '#8B9BA5';
  ctx.beginPath(); ctx.moveTo(0, 240); ctx.lineTo(260, 320); ctx.lineTo(0, 320); ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#E3C188';
  ctx.fillRect(0, 520, 720, 760);

  // Uncle holding sweet box forward, tears falling
  const uTalk = Math.max(0, Math.sin(time * 6));
  drawUncleGlasses(ctx, { x: 330, y: 740, scale: 1.4, talking: uTalk, blink: 0 });
  // Tear
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath(); ctx.arc(362, 668, 4.5, 0, Math.PI * 2); ctx.fill();

  drawGiftBox(ctx, 420, 740, 1.35);

  // Delighted Boy
  drawBoyGift(ctx, { x: 520, y: 740, scale: 1.35, talking: Math.max(0, Math.sin(time * 5)), blink: 0, sad: false });

  // Smiling Grandpa
  drawGrandpa(ctx, { x: 640, y: 700, scale: 1.3, talking: 0, blink: 0 });

  drawNarrationPill(ctx, ["লাল", "শাড়ি", "পরা", "মাইশা", "চুপচাপ"], 1);
}

// Scene 13: Moral Life Cards (130 - 141.27s)
function drawMoralLifeCardsScene(ctx, time) {
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, 720, 1280);

  // Card 1: Salary Card
  ctx.fillStyle = '#E5E7EB';
  ctx.beginPath(); ctx.roundRect(80, 240, 560, 240, 24); ctx.fill();

  // Gold Coin
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath(); ctx.arc(180, 340, 45, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#D97706';
  ctx.beginPath(); ctx.arc(180, 340, 38, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = "bold 40px 'Nirmala UI', Arial";
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText("৳", 180, 340);

  ctx.fillStyle = '#1F2937';
  ctx.font = "bold 24px 'Nirmala UI', Arial";
  ctx.fillText("বেতন", 180, 410);

  // Arrow
  ctx.strokeStyle = '#4B5563';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(250, 340); ctx.lineTo(340, 340); ctx.lineTo(325, 330); ctx.moveTo(340, 340); ctx.lineTo(325, 350); ctx.stroke();

  // Text
  ctx.fillStyle = '#111827';
  ctx.font = "bold 28px 'Nirmala UI', Arial";
  ctx.fillText("শুধু", 440, 320);
  ctx.fillStyle = '#DC2626';
  ctx.fillText("আজকের অবস্থা", 440, 360);

  // Card 2: Hard Work Card
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath(); ctx.roundRect(80, 540, 560, 280, 24); ctx.fill();

  // Stained Hand Icon
  ctx.save();
  ctx.translate(200, 680);
  ctx.scale(0.7, 0.7);
  ctx.fillStyle = '#B8825E';
  ctx.beginPath(); ctx.roundRect(-40, -40, 80, 80, 10); ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.roundRect(-35 + i * 20, -110, 16, 75, 8); ctx.fill();
  }
  ctx.fillStyle = '#1F2937';
  ctx.beginPath(); ctx.arc(-10, -10, 10, 0, Math.PI * 2); ctx.arc(15, 10, 12, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#111827';
  ctx.font = "bold 32px 'Nirmala UI', Arial";
  ctx.fillText("কাজের দাগ", 440, 680);
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawSpeechBubble,
    drawNarrationPill,
    drawIntroLivingRoomScene,
    drawWeddingDreamScene,
    drawRewindClockScene,
    drawSweetBoxFocusScene,
    drawHardworkingHandScene,
    drawGrandpaComfortScene,
    drawGrandpaSalamScene,
    drawUncleAloneScene,
    drawMotherLectureScene,
    drawVintagePhotoFrameScene,
    drawUncleRunYardScene,
    drawUncleReconciliationScene,
    drawMoralLifeCardsScene
  };
}