// Scene-by-Scene Story-Accurate Renderers for Sirajul Huq Matbor (404.45s)
// Clean 2D Animation: With Dialogue Speech Bubbles & Story Captions, Zero Watermarks, Zero Logos

function drawSpeechBubble(ctx, text, x, y, w, h, tailX, tailY) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 14);
  ctx.fill(); ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(tailX - 12, y + h / 2 - 2);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(tailX + 12, y + h / 2 - 2);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#1A1818';
  ctx.font = "bold 23px 'Nirmala UI', Arial, sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);

  ctx.restore();
}

function drawTopStoryCaption(ctx, text, y = 100) {
  ctx.save();
  ctx.font = "bold 28px 'Nirmala UI', Arial, sans-serif";
  const textW = ctx.measureText(text).width;
  const pillW = textW + 60;
  const pillH = 54;

  ctx.fillStyle = 'rgba(25, 20, 28, 0.82)';
  ctx.beginPath();
  ctx.roundRect(360 - pillW / 2, y - pillH / 2, pillW, pillH, 27);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 360, y);
  ctx.restore();
}

function drawSickGrandfatherCot(ctx, x, y, scale = 1, tears = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Wooden Cot (খাটিয়া / চৌকি)
  ctx.fillStyle = '#6E4528';
  ctx.fillRect(-140, 45, 280, 16); // Bed plank
  // Legs
  ctx.fillRect(-120, 61, 16, 45);
  ctx.fillRect(104, 61, 16, 45);
  ctx.fillRect(-8, 61, 16, 45);

  // White mattress / sheet
  ctx.fillStyle = '#F4F4F0';
  ctx.fillRect(-135, 30, 270, 15);

  // Pillow
  ctx.fillStyle = '#E0E0D8';
  ctx.beginPath();
  ctx.ellipse(-105, 22, 22, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Grandfather Body lying horizontally
  ctx.fillStyle = '#E8E8E8'; // white kurta
  ctx.fillRect(-85, 5, 110, 30);
  ctx.fillStyle = '#2D6A4F'; // green lungi
  ctx.fillRect(25, 5, 80, 30);

  // Bandaged Leg
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#DDD';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(75, 12, 42, 22, 4);
  ctx.fill(); ctx.stroke();

  // Head on pillow
  ctx.fillStyle = '#D9A07A';
  ctx.beginPath(); ctx.arc(-95, 12, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; // Topi
  ctx.beginPath(); ctx.arc(-95, 4, 23, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillStyle = '#E8E5E2'; // White beard
  ctx.beginPath(); ctx.arc(-95, 22, 18, 0, Math.PI); ctx.fill();

  // Eyes
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-90, 10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(-90, 10, 3.5, 0, Math.PI * 2); ctx.fill();

  // Tears of joy / emotion if tears = true
  if (tears) {
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath(); ctx.arc(-82, 16, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-76, 22, 3, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

// Scene 1: Night Cooking Pot & Fire (0 - 35s)
function drawEidNightPotScene(ctx, time) {
  const bg = ctx.createRadialGradient(360, 640, 50, 360, 640, 650);
  bg.addColorStop(0, '#3A2016');
  bg.addColorStop(0.6, '#1C100B');
  bg.addColorStop(1, '#0C0604');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 1280);

  // Soft embers
  for (let i = 0; i < 16; i++) {
    const ex = (Math.sin(time * 1.5 + i * 2) * 120 + 360);
    const ey = 900 - ((time * 60 + i * 50) % 600);
    const eAlpha = Math.max(0, 1 - ((900 - ey) / 600));
    ctx.fillStyle = `rgba(255, 170, 50, ${eAlpha * 0.7})`;
    ctx.beginPath(); ctx.arc(ex, ey, 2.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
  }

  drawCookingPotStove(ctx, 360, 680, 2.1, time);
  drawTopStoryCaption(ctx, "ঈদের রাতে... একটা হাঁড়িতে");
}

// Scene 2: Dilapidated Broken Tin Hut & Bedridden Father (35 - 85s)
function drawSickFatherHutScene(ctx, time) {
  // Pale overcast sky
  ctx.fillStyle = '#A8C0D0';
  ctx.fillRect(0, 0, 720, 520);

  // Tall palm trees & bamboo
  for (let tx of [100, 300, 580]) {
    ctx.strokeStyle = '#5E412D'; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(tx, 520); ctx.lineTo(tx, 100); ctx.stroke();
  }

  // Broken dilapidated tin hut on right
  ctx.fillStyle = '#8C8C8C';
  ctx.fillRect(360, 340, 300, 200);
  // Broken tin roof
  ctx.fillStyle = '#6E6E6E';
  ctx.beginPath(); ctx.moveTo(340, 340); ctx.lineTo(510, 240); ctx.lineTo(680, 340); ctx.closePath(); ctx.fill();
  // Rusted red clay patches
  ctx.fillStyle = '#B84A39';
  ctx.fillRect(380, 300, 45, 20); ctx.fillRect(570, 310, 45, 20);
  // Open doorway
  ctx.fillStyle = '#2B2625';
  ctx.fillRect(450, 400, 60, 140);

  // Ground
  ctx.fillStyle = '#C29D70';
  ctx.fillRect(0, 520, 720, 760);

  // Sick Grandfather lying on Cot
  drawSickGrandfatherCot(ctx, 230, 820, 1.35, false);

  // Little girl standing lovingly beside him
  const girlTalk = Math.max(0, Math.sin(time * 6));
  drawVillageGirl(ctx, { x: 440, y: 840, scale: 1.35, talking: girlTalk, blink: (Math.sin(time * 3) > 0.94) ? 1 : 0 });

  drawTopStoryCaption(ctx, "রান্নাঘরের পিছনের ভাঙা টিনের ঘর");
}

// Scene 3: Village daylight - Matbor & Villager with Qurbani List (85 - 145s)
function drawVillageDayListScene(ctx, time) {
  // Blue sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 520);
  skyGrad.addColorStop(0, '#75C2F6');
  skyGrad.addColorStop(1, '#D8EBF5');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 720, 520);

  // Houses
  ctx.fillStyle = '#E8C547'; ctx.fillRect(80, 360, 240, 160);
  ctx.fillStyle = '#2B5B84'; ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(200, 260); ctx.lineTo(340, 360); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4BA8B8'; ctx.fillRect(400, 360, 240, 160);
  ctx.fillStyle = '#B83A2A'; ctx.beginPath(); ctx.moveTo(380, 360); ctx.lineTo(520, 260); ctx.lineTo(660, 360); ctx.closePath(); ctx.fill();

  // Ground
  ctx.fillStyle = '#C89D6C';
  ctx.fillRect(0, 520, 720, 760);

  // Bench
  ctx.fillStyle = '#6E4528';
  ctx.beginPath(); ctx.roundRect(60, 880, 320, 32, 6); ctx.fill();
  ctx.fillRect(80, 912, 22, 60); ctx.fillRect(205, 912, 22, 60); ctx.fillRect(340, 912, 22, 60);

  // Sirajul Huq Matbor & Villager
  const mTalk = Math.max(0, Math.sin(time * 8));
  drawSirajulHuqMatbor(ctx, { x: 140, y: 720, scale: 1.25, talking: mTalk, blink: 0 });
  drawMeatList(ctx, 205, 755, 1.15);
  drawVillager(ctx, { x: 275, y: 725, scale: 1.22, talking: 0, blink: 0 });

  // Little Girl
  drawVillageGirl(ctx, { x: 400, y: 840, scale: 1.25, talking: 0, blink: 0 });

  // Qurbani Bull with neck garland
  drawQurbaniBull(ctx, 565, 870, 1.2, time);

  drawTopStoryCaption(ctx, "মাতব্বর সাবের গোশতের লিস্ট");
}

// Scene 4: Inside Poor Family's Hut at Night - Boiling Water for Hunger (145 - 220s)
function drawInsideHutNightHunger(ctx, time) {
  // Dark wooden wall interior
  ctx.fillStyle = '#4A3B30';
  ctx.fillRect(0, 0, 720, 1280);

  // Night window with moon
  ctx.fillStyle = '#1D2536';
  ctx.fillRect(520, 160, 120, 120);
  ctx.fillStyle = '#F4EDE0';
  ctx.beginPath(); ctx.arc(590, 210, 22, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#332720'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(580, 160); ctx.lineTo(580, 280); ctx.moveTo(520, 220); ctx.lineTo(640, 220); ctx.stroke();

  // Floor
  ctx.fillStyle = '#382B22';
  ctx.fillRect(0, 680, 720, 600);

  // Steaming Pot on small clay stove
  drawCookingPotStove(ctx, 260, 800, 1.2, time);

  // Sick Grandfather on Cot
  drawSickGrandfatherCot(ctx, 530, 800, 1.2, false);

  // Poor Brother on left looking helpless
  drawVillager(ctx, { x: 120, y: 760, scale: 1.35, talking: 0, blink: 0, shirtColor: '#2F7BB8' });

  // Little Sister speaking to brother
  const sTalk = Math.max(0, Math.sin(time * 8));
  drawVillageGirl(ctx, { x: 380, y: 810, scale: 1.35, talking: sTalk, blink: 0 });

  drawSpeechBubble(ctx, "ভাইয়া, দাদারে কইয়েন না... দাদায় গোশতের আশায় জাইগা আছে।", 360, 420, 580, 75, 380, 700);
}

// Scene 5: Eid Morning - Rich Kids in New Clothes (220 - 280s)
function drawEidMorningNewClothes(ctx, time) {
  // Sunny sky
  ctx.fillStyle = '#75C2F6';
  ctx.fillRect(0, 0, 720, 520);
  ctx.fillStyle = '#E8C547'; ctx.fillRect(80, 360, 240, 160);
  ctx.fillStyle = '#4BA8B8'; ctx.fillRect(400, 360, 240, 160);
  ctx.fillStyle = '#C89D6C'; ctx.fillRect(0, 520, 720, 760);

  // Wealthy happy kids in colorful clothes walking
  ctx.save();
  ctx.translate(520, 760);
  ctx.scale(1.2, 1.2);
  drawVillageGirl(ctx, { x: 0, y: 0, scale: 1, talking: Math.max(0, Math.sin(time * 6)), blink: 0 });
  ctx.restore();

  // Poor brother & sister standing on left watching quietly
  drawVillager(ctx, { x: 130, y: 780, scale: 1.25, talking: 0, blink: 0 });
  drawVillageGirl(ctx, { x: 260, y: 830, scale: 1.2, talking: 0, blink: 0 });

  drawTopStoryCaption(ctx, "সবাই নতুন জামা পইরা বেড়াইতে গেল");
}

// Scene 6: Poor Brother in Grief Under Shed (280 - 330s)
function drawPoorBrotherDistress(ctx, time) {
  ctx.fillStyle = '#2B3A55';
  ctx.fillRect(0, 0, 720, 600);
  ctx.fillStyle = '#4A3B32';
  ctx.fillRect(0, 600, 720, 680);

  // Village shed
  ctx.fillStyle = '#2A2421';
  ctx.fillRect(160, 480, 16, 220); ctx.fillRect(540, 480, 16, 220);
  ctx.beginPath(); ctx.moveTo(120, 480); ctx.lineTo(360, 380); ctx.lineTo(600, 480); ctx.closePath(); ctx.fill();

  // Bench
  ctx.fillStyle = '#3E2F28';
  ctx.beginPath(); ctx.roundRect(140, 780, 440, 28, 4); ctx.fill();

  // Brother sitting sad
  drawVillager(ctx, { x: 360, y: 690, scale: 1.45, talking: 0, blink: 0 });

  drawTopStoryCaption(ctx, "আব্বা কিছু কইতে পারলো না...");
}

// Scene 7: Sirajul Huq Matbor Arrives with Meat & Weeps (330 - 380s)
function drawMatborArrivalAndRepentance(ctx, time) {
  // Inside the poor hut at night
  ctx.fillStyle = '#4A3B30';
  ctx.fillRect(0, 0, 720, 1280);

  // Night window with moon
  ctx.fillStyle = '#1D2536';
  ctx.fillRect(520, 160, 120, 120);
  ctx.fillStyle = '#F4EDE0';
  ctx.beginPath(); ctx.arc(590, 210, 22, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#382B22';
  ctx.fillRect(0, 680, 720, 600);

  // Sick Grandfather weeping tears of joy
  drawSickGrandfatherCot(ctx, 520, 800, 1.25, true);

  // Little Sister smiling
  drawVillageGirl(ctx, { x: 340, y: 810, scale: 1.3, talking: Math.max(0, Math.sin(time * 6)), blink: 0 });

  // Sirajul Huq Matbor standing with raised hand, tears streaming, holding meat package
  const mTalk = Math.max(0, Math.sin(time * 7));
  drawSirajulHuqMatbor(ctx, { x: 170, y: 740, scale: 1.4, talking: mTalk, blink: 0 });

  // Tears under Matbor's eyes
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath(); ctx.arc(155, 680, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(185, 680, 4, 0, Math.PI * 2); ctx.fill();

  // Meat package
  ctx.fillStyle = '#E8E8E8';
  ctx.beginPath(); ctx.roundRect(220, 760, 45, 52, 6); ctx.fill();
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(232, 755, 22, 6);

  drawTopStoryCaption(ctx, "মাতব্বর সাবের চোখের পানি ও দোয়া");
}

// Scene 8: Community Eid Joy & True Spirit of Qurbani (380 - 404.45s)
function drawCommunityCompassionResolution(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, '#5BB5E8');
  sky.addColorStop(1, '#C7E4F2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 720, 520);

  ctx.fillStyle = '#D4A76A';
  ctx.fillRect(0, 520, 720, 760);

  // Happy community gathering
  drawVillager(ctx, { x: 180, y: 770, scale: 1.35, talking: Math.max(0, Math.sin(time * 6)), blink: 0, shirtColor: '#4A8505' });
  drawSirajulHuqMatbor(ctx, { x: 360, y: 760, scale: 1.4, talking: Math.max(0, Math.sin(time * 8)), blink: 0 });
  drawVillageGirl(ctx, { x: 540, y: 830, scale: 1.35, talking: Math.max(0, Math.sin(time * 6.5)), blink: 0 });

  drawTopStoryCaption(ctx, "কোরবানির আসল আনন্দ ও শিক্ষা");
}

if (typeof module !== 'undefined') {
  module.exports = {
    drawSpeechBubble,
    drawTopStoryCaption,
    drawSickGrandfatherCot,
    drawEidNightPotScene,
    drawSickFatherHutScene,
    drawVillageDayListScene,
    drawInsideHutNightHunger,
    drawEidMorningNewClothes,
    drawPoorBrotherDistress,
    drawMatborArrivalAndRepentance,
    drawCommunityCompassionResolution
  };
}