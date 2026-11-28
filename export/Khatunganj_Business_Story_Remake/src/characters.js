// Character vector drawing library for Khatunganj Business Story Remake
// Vertical 9:16 (720x1280) Canvas

/**
 * Draw Speech Bubble with Pointer pointing to the speaker (as requested by user)
 * Reference: media_1795864562366_add1b752.jpg
 */
export function drawSpeechBubble(ctx, text, targetX, targetY, options = {}) {
  ctx.save();

  const fontSize = options.fontSize || 26;
  ctx.font = `bold ${fontSize}px "Nirmala UI", "Hind Siliguri", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Split text into lines if newline or wrap if too wide
  const maxBubbleWidth = options.maxWidth || 460;
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const testWidth = ctx.measureText(testLine).width;
    if (testWidth > maxBubbleWidth - 40 && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  let maxLineWidth = 0;
  lines.forEach(l => {
    const w = ctx.measureText(l).width;
    if (w > maxLineWidth) maxLineWidth = w;
  });

  const padX = 24;
  const padY = 16;
  const lineHeight = fontSize + 8;
  const bubbleWidth = Math.max(160, Math.min(maxBubbleWidth, maxLineWidth + padX * 2));
  const bubbleHeight = lines.length * lineHeight + padY * 2;

  // Positioning: bubble rests comfortably above the target
  let bubbleX = options.bubbleX !== undefined ? options.bubbleX : targetX;
  // Keep bubble inside 720 canvas
  const halfW = bubbleWidth / 2;
  if (bubbleX - halfW < 20) bubbleX = 20 + halfW;
  if (bubbleX + halfW > 700) bubbleX = 700 - halfW;

  const bubbleBottom = (options.bubbleBottom !== undefined ? options.bubbleBottom : targetY - 45);
  const bubbleTop = bubbleBottom - bubbleHeight;
  const bubbleLeft = bubbleX - halfW;
  const bubbleRight = bubbleX + halfW;

  // Draw shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  // Draw Bubble Background & Pointer
  ctx.fillStyle = options.bgColor || '#ffffff';
  ctx.strokeStyle = options.borderColor || '#1f2937';
  ctx.lineWidth = options.borderWidth || 3.5;
  ctx.lineJoin = 'round';

  ctx.beginPath();
  const radius = 18;
  // Rounded rectangle
  ctx.moveTo(bubbleLeft + radius, bubbleTop);
  ctx.lineTo(bubbleRight - radius, bubbleTop);
  ctx.quadraticCurveTo(bubbleRight, bubbleTop, bubbleRight, bubbleTop + radius);
  ctx.lineTo(bubbleRight, bubbleBottom - radius);
  ctx.quadraticCurveTo(bubbleRight, bubbleBottom, bubbleRight - radius, bubbleBottom);

  // Pointer tail pointing to (targetX, targetY)
  // Clamp tail anchor base near targetX
  let tailBaseX = Math.max(bubbleLeft + 35, Math.min(bubbleRight - 35, targetX));
  const tailWidth = 24;

  ctx.lineTo(tailBaseX + tailWidth / 2, bubbleBottom);
  ctx.lineTo(targetX, Math.min(bubbleBottom + 35, targetY - 10)); // Pointer tip
  ctx.lineTo(tailBaseX - tailWidth / 2, bubbleBottom);

  ctx.lineTo(bubbleLeft + radius, bubbleBottom);
  ctx.quadraticCurveTo(bubbleLeft, bubbleBottom, bubbleLeft, bubbleBottom - radius);
  ctx.lineTo(bubbleLeft, bubbleTop + radius);
  ctx.quadraticCurveTo(bubbleLeft, bubbleTop, bubbleLeft + radius, bubbleTop);
  ctx.closePath();

  ctx.fill();
  ctx.shadowBlur = 0; // reset shadow for stroke & text
  ctx.stroke();

  // Speaker Tag Pill (if specified)
  if (options.speaker) {
    ctx.save();
    ctx.font = 'bold 16px "Nirmala UI", sans-serif';
    const tagText = options.speaker;
    const tagW = ctx.measureText(tagText).width + 16;
    const tagH = 24;
    const tagX = bubbleLeft + 20;
    const tagY = bubbleTop - 12;

    ctx.fillStyle = options.speakerColor || '#047857'; // emerald
    ctx.beginPath();
    ctx.roundRect(tagX, tagY, tagW, tagH, 6);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.fillText(tagText, tagX + tagW / 2, tagY + tagH / 2);
    ctx.restore();
  }

  // Draw dialogue text
  ctx.fillStyle = options.textColor || '#111827';
  const startTextY = bubbleTop + padY + fontSize / 2 + 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, bubbleX, startTextY + idx * lineHeight);
  });

  ctx.restore();
}

/**
 * Khatunganj Wholesale Merchant: Majid Chacha (~70 years)
 * White kurta, red shawl, white round cap, white beard
 */
export function drawKhatunganjChacha(ctx, x, y, scale = 1, pose = 'idle', options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#d29a73';
  const beardColor = '#f3f4f6';
  const kurtaColor = '#ffffff';
  const shawlColor = '#dc2626'; // Red shawl
  const capColor = '#f8fafc';

  // Pyjama / Trousers
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(-15, 60, 13, 85);
  ctx.fillRect(2, 60, 13, 85);

  // Brown leather sandals
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.ellipse(-9, 145, 9, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(8, 145, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Kurta (পাঞ্জাবি) Body
  ctx.fillStyle = kurtaColor;
  ctx.beginPath();
  ctx.moveTo(-28, -25);
  ctx.lineTo(28, -25);
  ctx.lineTo(34, 75);
  ctx.lineTo(-34, 75);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Red piping on collar & buttons
  ctx.strokeStyle = shawlColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, -25);
  ctx.lineTo(0, 15);
  ctx.stroke();
  for (let b = -18; b <= 10; b += 9) {
    ctx.fillStyle = shawlColor;
    ctx.beginPath();
    ctx.arc(0, b, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Red Shawl draped over left shoulder across chest
  ctx.fillStyle = shawlColor;
  ctx.beginPath();
  ctx.moveTo(12, -25);
  ctx.lineTo(28, -24);
  ctx.lineTo(24, 70);
  ctx.lineTo(8, 70);
  ctx.closePath();
  ctx.fill();
  // Shawl fringe / texture
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(8, 67, 16, 4);

  // Arms & Hands based on pose
  if (pose === 'raise_hand') {
    // Left arm down
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(26, -20, 14, 55, 6);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(33, 38, 7, 0, Math.PI * 2);
    ctx.fill();

    // Right arm raised in blessing/explaining
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(-42, -22, 16, 45, 6);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    // Hand raised up
    ctx.arc(-35, -28, 8, 0, Math.PI * 2);
    ctx.fill();
    // 4 fingers spread
    ctx.fillRect(-39, -38, 8, 10);
  } else if (pose === 'ledger') {
    // Holding red accounting diary (হিসাবের খাতা)
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(-36, -20, 14, 45, 6);
    ctx.roundRect(22, -20, 14, 45, 6);
    ctx.fill();

    // Red ledger diary in center
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.roundRect(-14, 0, 28, 38, 4);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('হিসাব', 0, 22);

    // Hands holding ledger
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-14, 20, 6, 0, Math.PI * 2);
    ctx.arc(14, 20, 6, 0, Math.PI * 2);
    ctx.fill();

    // Blue pen in right hand
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(10, 8, 4, 18);
  } else {
    // Idle / standing naturally
    ctx.fillStyle = kurtaColor;
    ctx.beginPath();
    ctx.roundRect(-38, -20, 14, 55, 6);
    ctx.roundRect(24, -20, 14, 55, 6);
    ctx.fill();

    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-31, 38, 7, 0, Math.PI * 2);
    ctx.arc(31, 38, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-8, -32, 16, 12);

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -50, 22, 0, Math.PI * 2);
  ctx.fill();

  // White Muslim Cap (টুপি)
  ctx.fillStyle = capColor;
  ctx.beginPath();
  ctx.arc(0, -56, 22, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Cap brim trim
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(-22, -58, 44, 4);

  // White Beard & Moustache (সাদা দাড়ি)
  ctx.fillStyle = beardColor;
  ctx.beginPath();
  ctx.moveTo(-18, -48);
  ctx.quadraticCurveTo(-22, -28, 0, -20);
  ctx.quadraticCurveTo(22, -28, 18, -48);
  ctx.quadraticCurveTo(0, -42, -18, -48);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Moustache
  ctx.beginPath();
  ctx.moveTo(-12, -44);
  ctx.quadraticCurveTo(0, -38, 12, -44);
  ctx.quadraticCurveTo(0, -42, -12, -44);
  ctx.fill();

  // Expressive Warm Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-8, -52, 5, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(8, -52, 5, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-8, -52, 2.8, 0, Math.PI * 2);
  ctx.arc(8, -52, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // White eyebrows
  ctx.strokeStyle = beardColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-8, -58, 6, Math.PI * 1.1, Math.PI * 1.9);
  ctx.arc(8, -58, 6, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  // Nose
  ctx.strokeStyle = '#b47b55';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -53);
  ctx.lineTo(2, -46);
  ctx.lineTo(-1, -45);
  ctx.stroke();

  ctx.restore();
}

/**
 * Experienced Elder Father (বাবা)
 * White kurta, grey beard, round spectacles
 */
export function drawElderFather(ctx, x, y, scale = 1, pose = 'idle', options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#c68b64';
  const beardColor = '#e2e8f0';
  const kurtaColor = '#ffffff';

  // Legs & pyjama
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-13, 50, 11, 75);
  ctx.fillRect(2, 50, 11, 75);

  // Shoes
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.ellipse(-8, 126, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 126, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Kurta
  ctx.fillStyle = kurtaColor;
  ctx.beginPath();
  ctx.moveTo(-24, -20);
  ctx.lineTo(24, -20);
  ctx.lineTo(28, 65);
  ctx.lineTo(-28, 65);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Arms
  ctx.fillStyle = kurtaColor;
  ctx.beginPath();
  ctx.roundRect(-34, -18, 12, 50, 5);
  ctx.roundRect(22, -18, 12, 50, 5);
  ctx.fill();

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(-28, 34, 6, 0, Math.PI * 2);
  ctx.arc(28, 34, 6, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-6, -26, 12, 10);

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -42, 20, 0, Math.PI * 2);
  ctx.fill();

  // Grey Hair on sides
  ctx.fillStyle = beardColor;
  ctx.beginPath();
  ctx.arc(-18, -42, 6, 0, Math.PI * 2);
  ctx.arc(18, -42, 6, 0, Math.PI * 2);
  ctx.arc(0, -56, 14, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  // Grey Beard
  ctx.fillStyle = beardColor;
  ctx.beginPath();
  ctx.moveTo(-16, -38);
  ctx.quadraticCurveTo(-18, -20, 0, -14);
  ctx.quadraticCurveTo(18, -20, 16, -38);
  ctx.closePath();
  ctx.fill();

  // Round Spectacles (গোল চশমা)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.2;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  // Left lens
  ctx.beginPath();
  ctx.arc(-7, -44, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Right lens
  ctx.beginPath();
  ctx.arc(7, -44, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Bridge
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(0, -44);
  ctx.stroke();

  // Eyes behind glasses
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-7, -44, 2.5, 0, Math.PI * 2);
  ctx.arc(7, -44, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Young Son / Shopkeeper / Narrator
 * Options: shirtColor ('green', 'brown', 'yellow'), pose ('curious', 'shocked', 'presenting', 'idle')
 */
export function drawYoungSon(ctx, x, y, scale = 1, pose = 'idle', options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#caa078';
  const hairColor = '#1e293b';
  const shirtColor = options.shirtColor || '#15803d'; // Default green kurta
  const pantColor = options.pantColor || '#334155';

  // Pants & shoes
  ctx.fillStyle = pantColor;
  ctx.fillRect(-12, 50, 10, 75);
  ctx.fillRect(2, 50, 10, 75);

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(-7, 126, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 126, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kurta / Shirt
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-22, -20, 44, 75, 6);
  ctx.fill();

  // Red sash if in presentation/narrator mode
  if (options.redSash) {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(-16, -20);
    ctx.lineTo(-8, -20);
    ctx.lineTo(16, 50);
    ctx.lineTo(8, 50);
    ctx.closePath();
    ctx.fill();
  }

  // Arms according to pose
  if (pose === 'shocked') {
    // Hand on forehead in distress
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-32, -18, 11, 45, 5); // left arm down
    ctx.roundRect(14, -20, 11, 35, 5); // right arm bent up
    ctx.fill();

    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-26, 28, 6, 0, Math.PI * 2);
    // Hand on forehead
    ctx.arc(8, -50, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === 'presenting') {
    // Left hand down, right hand pointing up
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-32, -18, 11, 45, 5);
    ctx.roundRect(14, -24, 11, 40, 5);
    ctx.fill();

    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-26, 28, 6, 0, Math.PI * 2);
    // Right finger pointing up
    ctx.arc(20, -32, 6, 0, Math.PI * 2);
    ctx.fillRect(18, -44, 4, 14);
    ctx.fill();
  } else if (pose === 'curious') {
    // One hand explaining/questioning
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-32, -18, 11, 45, 5);
    ctx.roundRect(16, -18, 11, 35, 5);
    ctx.fill();

    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-26, 28, 6, 0, Math.PI * 2);
    ctx.arc(24, 14, 6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Idle
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-32, -18, 11, 45, 5);
    ctx.roundRect(21, -18, 11, 45, 5);
    ctx.fill();

    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(-26, 28, 6, 0, Math.PI * 2);
    ctx.arc(26, 28, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck
  ctx.fillStyle = skinColor;
  ctx.fillRect(-6, -26, 12, 10);

  // Head
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0, -44, 18, 0, Math.PI * 2);
  ctx.fill();

  // Modern hair
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.arc(0, -48, 19, Math.PI * 0.8, Math.PI * 2.2);
  ctx.fill();

  // Eyes & Eyebrows
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-6, -45, 4.5, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(6, -45, 4.5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-6, -45, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -45, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = hairColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (pose === 'shocked') {
    // Angled worried eyebrows
    ctx.moveTo(-10, -53);
    ctx.lineTo(-3, -50);
    ctx.moveTo(10, -53);
    ctx.lineTo(3, -50);
  } else {
    ctx.arc(-6, -50, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.arc(6, -50, 5, Math.PI * 1.1, Math.PI * 1.9);
  }
  ctx.stroke();

  // Mouth
  ctx.strokeStyle = '#991b1b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  if (pose === 'shocked') {
    ctx.arc(0, -34, 4, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.arc(0, -36, 5, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Sakib: Modern Retail Supermarket Owner
 * Blue polo, khaki trousers
 */
export function drawSakib(ctx, x, y, scale = 1, pose = 'idle', options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#d4a373';
  const poloColor = '#1d4ed8'; // Blue
  const khakiColor = '#d4b996';

  // Khaki Pants
  ctx.fillStyle = khakiColor;
  ctx.fillRect(-12, 50, 10, 75);
  ctx.fillRect(2, 50, 10, 75);

  // Shoes
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.ellipse(-7, 126, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 126, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Blue Polo Shirt
  ctx.fillStyle = poloColor;
  ctx.beginPath();
  ctx.roundRect(-22, -20, 44, 72, 6);
  ctx.fill();

  // Collar
  ctx.fillStyle = '#1e40af';
  ctx.beginPath();
  ctx.moveTo(-12, -20);
  ctx.lineTo(0, -10);
  ctx.lineTo(12, -20);
  ctx.stroke();

  // Arms
  ctx.fillStyle = poloColor;
  ctx.beginPath();
  ctx.roundRect(-32, -18, 11, 45, 5);
  ctx.roundRect(21, -18, 11, 45, 5);
  ctx.fill();

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(-26, 28, 6, 0, Math.PI * 2);
  ctx.arc(26, 28, 6, 0, Math.PI * 2);
  ctx.fill();

  // Head & Face
  ctx.fillStyle = skinColor;
  ctx.fillRect(-6, -26, 12, 10);
  ctx.beginPath();
  ctx.arc(0, -44, 18, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.arc(0, -48, 19, Math.PI * 0.8, Math.PI * 2.2);
  ctx.fill();

  // Eyes & Smile
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-6, -45, 4.5, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(6, -45, 4.5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-6, -45, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -45, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#b91c1c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, -36, 5, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Hardworking Labourer / Porter (কুলি)
 * Green or red checkered lungi, vest, carrying heavy burlap sacks
 */
export function drawLabourer(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#a16207'; // tanned skin
  const lungiColor = options.lungiColor || '#15803d'; // green lungi

  // Checkered Lungi
  ctx.fillStyle = lungiColor;
  ctx.beginPath();
  ctx.roundRect(-16, 40, 32, 60, 4);
  ctx.fill();
  // Check pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1.5;
  for (let ly = 48; ly <= 95; ly += 12) {
    ctx.beginPath();
    ctx.moveTo(-16, ly);
    ctx.lineTo(16, ly);
    ctx.stroke();
  }
  for (let lx = -10; lx <= 10; lx += 10) {
    ctx.beginPath();
    ctx.moveTo(lx, 40);
    ctx.lineTo(lx, 100);
    ctx.stroke();
  }

  // Bare legs & feet
  ctx.fillStyle = skinColor;
  ctx.fillRect(-10, 100, 8, 30);
  ctx.fillRect(2, 100, 8, 30);
  ctx.beginPath();
  ctx.ellipse(-6, 130, 7, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(6, 130, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Cotton Undershirt / Vest (গেঞ্জি)
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(-18, -15, 36, 58, 4);
  ctx.fill();

  // Red towel / gamcha (গামছা) around neck or waist
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-8, 36, 16, 6);
  ctx.fillRect(4, 40, 6, 25);

  // Arms carrying sack
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.roundRect(-26, -12, 9, 45, 4);
  ctx.roundRect(17, -12, 9, 45, 4);
  ctx.fill();

  // Head
  ctx.fillRect(-5, -22, 10, 10);
  ctx.beginPath();
  ctx.arc(0, -36, 16, 0, Math.PI * 2);
  ctx.fill();

  // Short cropped hair
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(0, -40, 16, Math.PI * 0.8, Math.PI * 2.2);
  ctx.fill();

  // Eyes & determined face
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-5, -36, 3, 0, Math.PI * 2);
  ctx.arc(5, -36, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-5, -36, 1.8, 0, Math.PI * 2);
  ctx.arc(5, -36, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // If carrying sack on shoulder/back
  if (options.carryingSack) {
    drawSingleJuteSack(ctx, 10, -55, 0.7, 'চাল');
  }

  ctx.restore();
}

/**
 * Single Jute Burlap Sack (পাটের বস্তা)
 */
export function drawSingleJuteSack(ctx, x, y, scale = 1, label = 'চাল') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#d4b996';
  ctx.strokeStyle = '#a2845e';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.roundRect(-30, -22, 60, 44, 10);
  ctx.fill();
  ctx.stroke();

  // Stitched corners
  ctx.fillStyle = '#bfa07a';
  ctx.beginPath();
  ctx.arc(-26, -18, 5, 0, Math.PI * 2);
  ctx.arc(26, -18, 5, 0, Math.PI * 2);
  ctx.arc(-26, 18, 5, 0, Math.PI * 2);
  ctx.arc(26, 18, 5, 0, Math.PI * 2);
  ctx.fill();

  // Red stamped label
  if (label) {
    ctx.fillStyle = '#991b1b';
    ctx.font = 'bold 16px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 1);
  }

  ctx.restore();
}

/**
 * Heavy Cargo Truck (ট্রাক)
 */
export function drawCargoTruck(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const cabColor = options.cabColor || '#2563eb'; // blue cab
  const bedColor = options.bedColor || '#eab308'; // yellow cargo bed

  // Wheels
  ctx.fillStyle = '#1e293b';
  const wheelRadius = 14;
  [-70, -35, 45].forEach(wx => {
    ctx.beginPath();
    ctx.arc(wx, 35, wheelRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(wx, 35, wheelRadius * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
  });

  // Chassis frame
  ctx.fillStyle = '#334155';
  ctx.fillRect(-85, 20, 155, 12);

  // Cargo Bed (Yellow)
  ctx.fillStyle = bedColor;
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-85, -45, 105, 65, 4);
  ctx.fill();
  ctx.stroke();

  // Wooden slats lines on bed
  ctx.strokeStyle = '#a16207';
  ctx.lineWidth = 1.5;
  for (let by = -30; by <= 10; by += 14) {
    ctx.beginPath();
    ctx.moveTo(-85, by);
    ctx.lineTo(20, by);
    ctx.stroke();
  }

  // Driver Cab (Blue / Red)
  ctx.fillStyle = cabColor;
  ctx.beginPath();
  ctx.roundRect(22, -35, 50, 55, 6);
  ctx.fill();

  // Windshield & side window
  ctx.fillStyle = '#93c5fd';
  ctx.beginPath();
  ctx.roundRect(35, -30, 32, 22, 3);
  ctx.fill();

  // Headlight
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(70, 8, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Tea Vendor (চা ওয়ালা) selling hot tea from aluminium kettle
 */
export function drawTeaVendor(ctx, x, y, scale = 1, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skinColor = '#b47b55';
  const shirtColor = '#0284c7'; // Blue shirt/vest
  const lungiColor = '#ca8a04'; // Mustard/brown lungi

  // Lungi
  ctx.fillStyle = lungiColor;
  ctx.beginPath();
  ctx.roundRect(-14, 42, 28, 58, 4);
  ctx.fill();
  // Lungi pattern stripes
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1.5;
  for (let ly = 48; ly <= 95; ly += 10) {
    ctx.beginPath();
    ctx.moveTo(-14, ly);
    ctx.lineTo(14, ly);
    ctx.stroke();
  }

  // Bare legs & slippers
  ctx.fillStyle = skinColor;
  ctx.fillRect(-10, 100, 7, 26);
  ctx.fillRect(3, 100, 7, 26);
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.ellipse(-7, 126, 7, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(6, 126, 7, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso / Shirt
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-18, -15, 36, 58, 5);
  ctx.fill();

  // Gamcha over shoulder
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.roundRect(-16, -18, 8, 45, 2);
  ctx.fill();

  // Left arm holding tea glass
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(-26, -12, 9, 36, 4);
  ctx.fill();
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(-22, 26, 5, 0, Math.PI * 2);
  ctx.fill();

  // Glass of tea in left hand
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.beginPath();
  ctx.moveTo(-28, 16);
  ctx.lineTo(-16, 16);
  ctx.lineTo(-18, 30);
  ctx.lineTo(-26, 30);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1;
  ctx.stroke();
  // Amber hot tea inside
  ctx.fillStyle = '#b45309';
  ctx.fillRect(-26, 20, 9, 8);

  // Right arm holding kettle
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(17, -14, 9, 32, 4);
  ctx.fill();
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(22, 20, 5, 0, Math.PI * 2);
  ctx.fill();

  // Aluminium Tea Kettle (কেটলি)
  const kx = 30;
  const ky = 26;
  ctx.fillStyle = '#94a3b8'; // Aluminium silver
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;

  // Kettle body
  ctx.beginPath();
  ctx.ellipse(kx, ky, 18, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Kettle base
  ctx.fillStyle = '#64748b';
  ctx.fillRect(kx - 12, ky + 10, 24, 4);

  // Kettle lid & knob
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.arc(kx, ky - 12, 8, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(kx, ky - 13, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Handle
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(kx, ky - 4, 18, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  // Kettle curved spout
  ctx.fillStyle = '#94a3b8';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(kx + 14, ky - 4);
  ctx.quadraticCurveTo(kx + 28, ky - 12, kx + 32, ky - 20);
  ctx.lineTo(kx + 28, ky - 22);
  ctx.quadraticCurveTo(kx + 22, ky - 10, kx + 10, ky + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Steam (ধোঁয়া) rising from spout
  const animTime = options.time || 0;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 2;
  for (let s = 0; s < 3; s++) {
    const sOffset = (animTime * 30 + s * 15) % 45;
    const sx = kx + 30 + Math.sin(animTime * 3 + s) * 6;
    const sy = ky - 22 - sOffset;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + 8, sy - 8, sx, sy - 16);
    ctx.stroke();
  }

  // Head
  ctx.fillStyle = skinColor;
  ctx.fillRect(-5, -24, 10, 10);
  ctx.beginPath();
  ctx.arc(0, -38, 16, 0, Math.PI * 2);
  ctx.fill();

  // Hair
  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.arc(0, -42, 16, Math.PI * 0.8, Math.PI * 2.2);
  ctx.fill();

  // Eyes & Smile
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-5, -38, 3.5, 0, Math.PI * 2);
  ctx.arc(5, -38, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-5, -38, 2, 0, Math.PI * 2);
  ctx.arc(5, -38, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#991b1b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -31, 4, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Empty Cash Drawer (ফাঁকা ক্যাশ ড্রয়ার)
 */
export function drawCashDrawerEmpty(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Outer wooden drawer box
  ctx.fillStyle = '#78350f';
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-70, -35, 140, 70, 6);
  ctx.fill();
  ctx.stroke();

  // Drawer compartments (empty!)
  ctx.fillStyle = '#451a03';
  ctx.fillRect(-62, -27, 36, 54);
  ctx.fillRect(-20, -27, 36, 54);
  ctx.fillRect(22, -27, 40, 54);

  // Coin dividers
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.strokeRect(-62, -27, 36, 54);
  ctx.strokeRect(-20, -27, 36, 54);
  ctx.strokeRect(22, -27, 40, 54);

  // Red tag inside
  ctx.fillStyle = '#fee2e2';
  ctx.beginPath();
  ctx.roundRect(-45, -12, 90, 24, 4);
  ctx.fill();
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 13px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ড্রয়ার শূন্য • ক্যাশ নেই!', 0, 0);

  ctx.restore();
}

