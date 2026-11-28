// Complete Scene Renderer for Nosto Speaker Animation
// Renders each frame (0 to 114.97s) at 720 x 1280

function renderFrameNosto(ctx, time) {
  const t = time;
  const w = 720;
  const h = 1280;

  // Clear background
  ctx.clearRect(0, 0, w, h);

  // SCENE 1: 0.0 - 3.5s -> Naim shocked looking at phone
  if (t < 3.5) {
    drawBedroomBackground(ctx, w, h, false);
    drawTopHeaderBox(ctx, 'কেউ জানে না...', 'তবু সবাই জানল!');
    drawNaim(ctx, 360, 680, 1.35, { time: t, expr: 'shocked', holdingPhone: true });
    drawSubtitlePill(ctx, 'নাঈম কাউকে বলেনি,');
  }

  // SCENE 2: 3.5 - 6.0s -> Babu raises visa paper, Chachi and Chacha alongside
  else if (t < 6.0) {
    drawBedroomBackground(ctx, w, h, false);
    drawTopHeaderBox(ctx, 'কেউ জানে না...', 'তবু সবাই জানল!');

    // Chachi left
    drawChachi(ctx, 160, 720, 1.15, { time: t });
    // Uncle right
    drawUncle(ctx, 560, 720, 1.15, { time: t });
    // Babu center holding visa paper
    drawBabu(ctx, 360, 700, 1.3, { time: t, raisedVisa: true });
    // Naim shocked in background
    drawNaim(ctx, 360, 520, 0.75, { time: t, expr: 'shocked' });

    drawSubtitlePill(ctx, '“আর ভাইয়ের ভিসা”');
  }

  // SCENE 3: 6.0 - 10.2s -> Relatives thinking "৮২ লাখ!", "সবাই জেনে গেল"
  else if (t < 10.2) {
    drawBedroomBackground(ctx, w, h, false);
    drawTopHeaderBox(ctx, 'কেউ জানে না...', 'তবু সবাই জানল!');

    // Chachi
    drawChachi(ctx, 150, 710, 1.25, { time: t });
    drawThoughtBubble(ctx, 150, 390, '৮২ লাখ!');

    // Babu
    drawBabu(ctx, 360, 700, 1.25, { time: t });
    drawThoughtBubble(ctx, 360, 380, '৮২ লাখ!');

    // Uncle
    drawUncle(ctx, 570, 710, 1.25, { time: t });
    drawThoughtBubble(ctx, 570, 390, '৮২ লাখ!');

    drawSubtitlePill(ctx, 'সবাই জেনে গেল');
  }

  // SCENE 4: 10.2 - 12.8s -> Naim bewildered: "কে বলল?" with ?
  else if (t < 12.8) {
    drawBedroomBackground(ctx, w, h, false);
    drawTopHeaderBox(ctx, 'কেউ জানে না...', 'তবু সবাই জানল!');
    drawNaim(ctx, 360, 680, 1.35, { time: t, expr: 'confused_angry', holdingPhone: true });

    // Question mark
    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(500, 480, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', 500, 496);
    ctx.restore();

    drawSubtitlePill(ctx, 'কে বলল?');
  }

  // SCENE 5: 12.8 - 15.6s -> Rewind Flashback: << এক সপ্তাহ আগে
  else if (t < 15.6) {
    // Dark dramatic rewind background
    ctx.fillStyle = '#131922';
    ctx.fillRect(0, 0, w, h);

    // Fast horizontal scanlines effect
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    for (let sy = 0; sy < h; sy += 18) {
      ctx.beginPath();
      ctx.moveTo(0, sy + Math.sin(t * 40 + sy) * 4);
      ctx.lineTo(w, sy);
      ctx.stroke();
    }

    // Huge Rewind Icon <<
    const rewPulse = 1 + Math.sin(t * 12) * 0.08;
    ctx.save();
    ctx.translate(360, 500);
    ctx.scale(rewPulse, rewPulse);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    // first triangle
    ctx.moveTo(30, -50);
    ctx.lineTo(-40, 0);
    ctx.lineTo(30, 50);
    ctx.closePath();
    ctx.fill();
    // second triangle
    ctx.moveTo(-10, -50);
    ctx.lineTo(-80, 0);
    ctx.lineTo(-10, 50);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Silhouettes of relatives at bottom
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fillRect(100, 750, 45, 120);
    ctx.fillRect(260, 770, 40, 100);
    ctx.fillRect(420, 765, 42, 105);
    ctx.fillRect(570, 755, 46, 115);

    drawTagBadge(ctx, '<< এক সপ্তাহ আগে', 360, 680, '#16382a');
  }

  // SCENE 6: 15.6 - 18.6s -> "আগের বার", "খুলে নাঈম সব হারিয়েছিল,", money flying away
  else if (t < 18.6) {
    drawBedroomBackground(ctx, w, h, false);
    drawTagBadge(ctx, 'আগের বার', 360, 160, '#78350f');

    drawNaim(ctx, 360, 680, 1.35, { time: t, expr: 'regret', holdingPhone: true });

    // Money flying away with wings
    const flyProgress = ((t - 15.6) * 1.5) % 1;
    for (let m = 0; m < 4; m++) {
      const mx = 460 + m * 45 + flyProgress * 60;
      const my = 520 - m * 55 - flyProgress * 70;
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(-0.4);
      // money note
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.roundRect(-24, -14, 48, 28, 4);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('৳', 0, 4);
      // wings
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-18, -14, 10, 0.8 * Math.PI, 1.8 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(18, -14, 10, 1.2 * Math.PI, 0.2 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    drawSubtitlePill(ctx, 'খুলে নাঈম সব হারিয়েছিল,');
  }

  // SCENE 7: 18.6 - 21.8s -> "২ বছর, চুপচাপ", "বছর ধরে চুপচাপ জমানো।", holding money bundle
  else if (t < 21.8) {
    drawBedroomBackground(ctx, w, h, false);
    drawTagBadge(ctx, '২ বছর, চুপচাপ', 360, 160, '#16382a');

    drawNaim(ctx, 360, 680, 1.35, { time: t, expr: 'happy' });

    // Holding money bundle in hands
    ctx.save();
    ctx.translate(360, 620);
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(-55, -20, 110, 40, 6);
    ctx.fill();
    ctx.strokeStyle = '#dcfce7';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('৳ ৮০,০০০', 0, 7);
    ctx.restore();

    drawSubtitlePill(ctx, 'বছর ধরে চুপচাপ জমানো।');
  }

  // SCENE 8: 21.8 - 24.6s -> Gold padlock, Azad & Rafik Bhai, "বন্ধু আজাদও জানে না,"
  else if (t < 24.6) {
    // Dark moody emerald backdrop
    ctx.fillStyle = '#10281e';
    ctx.fillRect(0, 0, w, h);

    // Floating gold padlock
    ctx.save();
    ctx.translate(360, 360);
    const lockPulse = 1 + Math.sin(t * 4) * 0.05;
    ctx.scale(lockPulse, lockPulse);

    // Shackle
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(0, -50, 42, Math.PI, 0);
    ctx.stroke();

    // Lock body
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(-60, -45, 120, 100, 16);
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Keyhole
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(0, -5, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-6, -5);
    ctx.lineTo(6, -5);
    ctx.lineTo(10, 25);
    ctx.lineTo(-10, 25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Tag badge "আজাদ"
    drawTagBadge(ctx, 'আজাদ', 240, 560, '#16382a');

    // Azad colleague / friend
    drawRafikBhai(ctx, 480, 780, 1.15, { time: t });
    // Friend silhouette
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.roundRect(200, 680, 65, 160, 20);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(232, 650, 26, 0, Math.PI * 2);
    ctx.fill();

    drawSubtitlePill(ctx, 'বন্ধু আজাদও জানে না,');
  }

  // SCENE 9: 24.6 - 29.2s -> Mother's almirah & passbook, then cracked button phone
  else if (t < 27.0) {
    drawBedroomBackground(ctx, w, h, false);

    // Zoom into Almirah
    ctx.save();
    ctx.translate(360, 540);
    // Big Almirah doors
    ctx.fillStyle = '#64748b';
    ctx.fillRect(-180, -260, 360, 520);
    ctx.fillStyle = '#475569';
    ctx.fillRect(-2, -260, 4, 520);
    // Blue bank passbook
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.roundRect(-65, -80, 130, 160, 8);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ব্যাংক', 0, 12);
    ctx.restore();

    drawSubtitlePill(ctx, 'থাকে মায়ের আলমারিতে,', 'ব্যাংকের বই • মায়ের আলমারি');
  } else if (t < 29.2) {
    drawBedroomBackground(ctx, w, h, false);
    drawTagBadge(ctx, 'ফাটা স্পিকার!', 360, 160, '#991b1b');
    drawButtonPhoneDetailed(ctx, 360, 600, 1.25, { time: t, radiatingWaves: true });
    drawSubtitlePill(ctx, 'আর মায়ের পুরোনো\nকথা বললে পুরো');
  }

  // SCENE 10: 29.2 - 35.6s -> Monday: Babu calls for Saudi Visa money
  else if (t < 35.6) {
    drawBedroomBackground(ctx, w, h, false);
    drawDaySelector(ctx, 'som');

    if (t < 32.5) {
      // Incoming call screen
      drawSmartPhoneDetailed(ctx, 360, 560, 1.15, {
        time: t,
        caller: 'babu',
        callerName: 'বাবু',
        callStatus: 'ইনকামিং কল...'
      });
      drawSubtitlePill(ctx, 'তারপর সোমবার,');
    } else {
      // Babu speaking
      drawTagBadge(ctx, 'বাবু / খালাতো ভাই', 180, 240, '#16382a');
      drawBabu(ctx, 360, 710, 1.35, { time: t, raisedVisa: true });
      drawSubtitlePill(ctx, 'খালাতো ভাই বাবুর ফোন।\n“ভাই, সৌদির ভিসার”');
    }
  }

  // SCENE 11: 35.6 - 41.4s -> Wednesday: Chachi at door asking for daughter admission fee
  else if (t < 41.4) {
    drawBedroomBackground(ctx, w, h, false);
    drawDaySelector(ctx, 'budh');
    drawTagBadge(ctx, 'চাচি', 150, 240, '#16382a');

    drawChachi(ctx, 360, 710, 1.35, { time: t });

    if (t < 38.5) {
      drawSubtitlePill(ctx, 'বুধবার, চাচি।');
    } else {
      drawSubtitlePill(ctx, '“মেয়ের ভর্তি, বাবা,\nলাখ জমাইছিস শুনলাম।”');
    }
  }

  // SCENE 12: 41.4 - 48.5s -> Friday: Uncle at door asking for 30k loan for tin roof
  else if (t < 48.5) {
    drawBedroomBackground(ctx, w, h, false);
    drawDaySelector(ctx, 'shukro');
    drawTagBadge(ctx, 'পাশের বাসার চাচা', 200, 240, '#16382a');

    drawUncle(ctx, 360, 710, 1.35, { time: t });

    if (t < 45.0) {
      drawSubtitlePill(ctx, 'শুক্রবার, পাশের বাসার চাচা।');
    } else {
      // Money deduction floating graphic
      ctx.save();
      ctx.translate(560, 360);
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.roundRect(-60, -22, 120, 44, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px "Nirmala UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('৳ ৮০,০০০', 0, 7);

      ctx.fillStyle = '#dc2626';
      ctx.font = 'bold 24px "Nirmala UI", sans-serif';
      ctx.fillText('- ৩০ হাজার', 0, 52);
      ctx.restore();

      drawSubtitlePill(ctx, '“ঘরের টিনের চাল বদলামু,\n৩০ হাজার ধার”');
    }
  }

  // SCENE 13: 48.5 - 53.6s -> Naim furious, steam pouring from head!
  else if (t < 53.6) {
    drawBedroomBackground(ctx, w, h, false);
    drawNaim(ctx, 360, 680, 1.45, { time: t, expr: 'angry', steam: true, holdingPhone: true });
    drawSubtitlePill(ctx, 'নাঈমের মাথা গরম।');
  }

  // SCENE 14: 53.6 - 64.8s -> Office confrontation with Rafik Bhai
  else if (t < 64.8) {
    drawOfficeBackground(ctx, w, h);
    drawTagBadge(ctx, 'রফিক ভাই / অফিসের সিনিয়র', 440, 200, '#16382a');

    // Rafik Bhai behind desk
    drawRafikBhai(ctx, 480, 650, 1.25, { time: t });

    // Naim confronting
    drawNaim(ctx, 200, 680, 1.2, { time: t, expr: 'angry', holdingPhone: true });

    // Ear icon listening on right if Rafik advising
    if (t >= 60.5) {
      ctx.save();
      ctx.translate(570, 340);
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(-4, -4, 15, 0.4 * Math.PI, 1.7 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    if (t < 57.0) {
      drawSubtitlePill(ctx, '“আপনি কাউকে কিছু বলছেন?”');
    } else if (t < 60.5) {
      drawSubtitlePill(ctx, '“না নাঈম, রাগ কইরা দোষ”');
    } else {
      drawSubtitlePill(ctx, '“খুঁজিস না। কান খোলা রাখ,”');
    }
  }

  // SCENE 15: 64.8 - 78.2s -> That Night: button phone rings, Khala on speaker
  else if (t < 78.2) {
    drawBedroomBackground(ctx, w, h, true); // Night mode with moon!
    drawTagBadge(ctx, 'সেই রাতে', 360, 160, '#16382a');

    if (t < 71.0) {
      // Mother holding ringing cracked button phone
      drawMother(ctx, 260, 710, 1.25, { time: t, holdingButtonPhone: true, expr: 'normal' });
      drawNaim(ctx, 500, 680, 1.25, { time: t, expr: 'shocked', holdingPhone: true });

      // Radiating waves from phone
      ctx.save();
      ctx.translate(340, 660);
      for (let w = 1; w <= 3; w++) {
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 20 + w * 25 + (t * 40) % 30, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      drawSubtitlePill(ctx, 'ফোন বাজল,\nনষ্ট স্পিকারে পুরো ঘর শুনল।');
    } else {
      // Khala call on screen
      drawTagBadge(ctx, 'খালা ফোনে', 180, 240, '#16382a');
      drawSmartPhoneDetailed(ctx, 360, 560, 1.15, {
        time: t,
        caller: 'khala',
        callerName: 'খালা',
        callStatus: 'কথা চলছে... স্পিকার অন',
        speakerWaves: true
      });

      if (t < 74.5) {
        drawSubtitlePill(ctx, '“কাউরে কই নাই,”');
      } else {
        drawSubtitlePill(ctx, '“শুধু ভাবিরে কইছি।”');
      }
    }
  }

  // SCENE 16: 78.2 - 87.0s -> Mother's confession: ashamed, bragged out of pride
  else if (t < 87.0) {
    drawBedroomBackground(ctx, w, h, true);

    if (t < 82.0) {
      // Mother ashamed with downcast eyes
      drawMother(ctx, 360, 710, 1.4, { time: t, expr: 'guilty', holdingButtonPhone: true });
      drawSubtitlePill(ctx, 'মা চোখ নামালেন।');
    } else {
      // Mother explaining with thought bubble of relatives
      drawMother(ctx, 360, 710, 1.4, { time: t, expr: 'talking', holdingButtonPhone: true });

      // Thought bubble showing 4 relatives
      ctx.save();
      ctx.translate(520, 360);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 75, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.stroke();

      // 4 tiny relative silhouettes
      const figColors = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981'];
      for (let f = 0; f < 4; f++) {
        ctx.fillStyle = figColors[f];
        ctx.fillRect(-45 + f * 24, -10, 14, 45);
        ctx.beginPath();
        ctx.arc(-38 + f * 24, -22, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (t < 84.5) {
        drawSubtitlePill(ctx, '“গল্প করতেছিল বাবা,\nআমার ছেলে কম কিসে,”');
      } else {
        drawSubtitlePill(ctx, '“মুখ ফসকে বইলা\nফেলছি রে।”');
      }
    }
  }

  // SCENE 17: 87.0 - 93.5s -> Naim forgives mother warmly, loving hug
  else if (t < 93.5) {
    drawBedroomBackground(ctx, w, h, true);

    // Warm hug: Mother and Naim together
    drawMother(ctx, 420, 710, 1.35, { time: t, expr: 'smile' });
    drawNaim(ctx, 300, 680, 1.35, { time: t, expr: 'happy', huggingMother: true });

    // Floating love heart above
    ctx.save();
    ctx.translate(360, 310 + Math.sin(t * 3) * 6);
    const heartScale = 1 + Math.sin(t * 5) * 0.08;
    ctx.scale(heartScale, heartScale);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.bezierCurveTo(-35, -25, -55, 30, 0, 65);
    ctx.bezierCurveTo(55, 30, 35, -25, 0, 15);
    ctx.fill();
    ctx.restore();

    if (t < 90.5) {
      drawSubtitlePill(ctx, 'নাঈম রাগ করল না,');
    } else {
      drawSubtitlePill(ctx, '“এরপর কেউ জিজ্ঞেস\nকরলে শুধু বলবা,”');
    }
  }

  // SCENE 18: 93.5 - 99.0s -> 48 Laws of Power book
  else if (t < 99.0) {
    // Rich emerald gradient background
    const grad = ctx.createRadialGradient(360, 640, 50, 360, 640, 500);
    grad.addColorStop(0, '#1a4331');
    grad.addColorStop(1, '#0c2218');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Draw book
    drawBook48Laws(ctx, 360, 480, 1.25);

    // Badge
    drawTagBadge(ctx, 'সূত্র ৪: প্রয়োজনের চেয়ে কম বলো', 360, 720, '#16382a');

    drawSubtitlePill(ctx, 'রবার্ট গ্রিন \'দ্য অব পাওয়ার\' বইয়ের\nসূত্র ৪: প্রয়োজনের চেয়ে কম বলো');
  }

  // SCENE 19: 99.0 - 104.0s -> Moral Rule 1: "১. প্রয়োজনের চেয়ে সবসময় কম বলুন।"
  else if (t < 104.0) {
    const grad = ctx.createRadialGradient(360, 640, 50, 360, 640, 500);
    grad.addColorStop(0, '#1a4331');
    grad.addColorStop(1, '#0c2218');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Rule 1 Box
    ctx.save();
    ctx.fillStyle = '#16382a';
    ctx.beginPath();
    ctx.roundRect(70, 220, 580, 140, 20);
    ctx.fill();
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Badge circle '১'
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(130, 290, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 36px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('১', 130, 303);

    // Rule 1 Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px "Nirmala UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('প্রয়োজনের চেয়ে', 190, 275);
    ctx.fillText('সবসময় কম বলুন।', 190, 318);
    ctx.restore();

    // Shh circle face avatar
    ctx.save();
    ctx.translate(360, 660);
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.arc(0, 0, 85, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(-28, -25, 9, 0, Math.PI * 2);
    ctx.arc(28, -25, 9, 0, Math.PI * 2);
    ctx.fill();

    // Mouth 'O'
    ctx.beginPath();
    ctx.ellipse(0, 22, 10, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Finger on lips (Shh gesture)
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.roundRect(-8, 5, 16, 65, 8);
    ctx.fill();
    ctx.restore();
  }

  // SCENE 20: 104.0 - 108.0s -> Moral Rule 2: "২. টাকা জমান চুপচাপ... বলুন শুধু, দোয়া করো।"
  else if (t < 108.0) {
    const grad = ctx.createRadialGradient(360, 640, 50, 360, 640, 500);
    grad.addColorStop(0, '#1a4331');
    grad.addColorStop(1, '#0c2218');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Rule 1 Box
    ctx.save();
    ctx.fillStyle = '#16382a';
    ctx.beginPath();
    ctx.roundRect(70, 180, 580, 130, 18);
    ctx.fill();
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(130, 245, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 32px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('১', 130, 256);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px "Nirmala UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('প্রয়োজনের চেয়ে সবসময় কম বলুন।', 185, 256);
    ctx.restore();

    // Rule 2 Box
    ctx.save();
    ctx.fillStyle = '#16382a';
    ctx.beginPath();
    ctx.roundRect(70, 350, 580, 150, 18);
    ctx.fill();
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(130, 425, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 32px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('২', 130, 436);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px "Nirmala UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('টাকা জমান চুপচাপ...', 185, 410);
    ctx.fillStyle = '#ffd700';
    ctx.fillText('বলুন শুধু, দোয়া করো।', 185, 455);
    ctx.restore();

    // Red Heart below
    ctx.save();
    ctx.translate(360, 680);
    const heartPulse = 1 + Math.sin(t * 6) * 0.1;
    ctx.scale(heartPulse, heartPulse);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.bezierCurveTo(-45, -35, -75, 40, 0, 85);
    ctx.bezierCurveTo(75, 40, 45, -35, 0, 15);
    ctx.fill();
    ctx.restore();
  }

  // SCENE 21: 108.0 - 114.97s -> Final Conclusion:
  // "যে নষ্ট স্পিকারটা সবাইকে শোনাত... আজ সেটাই নাঈমকে সত্যিটা শোনাল।"
  else {
    drawBedroomBackground(ctx, w, h, true);

    // Top conclusion card
    drawTopHeaderBox(ctx, 'যে নষ্ট স্পিকারটা সবাইকে শোনাত...', 'আজ সেটাই নাঈমকে সত্যিটা শোনাল।');

    // Central retro phone with vibrating golden soundwaves
    drawButtonPhoneDetailed(ctx, 360, 640, 1.35, { time: t, radiatingWaves: true });

    // Both mother and Naim standing in warmth
    drawMother(ctx, 160, 800, 1.05, { time: t, expr: 'smile' });
    drawNaim(ctx, 560, 780, 1.05, { time: t, expr: 'happy' });
  }
}

// Export for node/browser
if (typeof module !== 'undefined') {
  module.exports = { renderFrameNosto };
}
