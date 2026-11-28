/**
 * Scene Renderers for Saimon & Father Quran Story (622.60s / 10m 22.6s)
 * Canvas Size: 720 x 1280 (9:16 Vertical format)
 */

import {
  drawSpeechBubble,
  drawHospitalBed,
  drawSaimonChild,
  drawSaimonAdult,
  drawHuzoor,
  drawMadrasaChildren,
  drawWardBoyRoni,
  drawQuranRehaal,
  drawQuranMini,
  drawComputerScreen,
  drawECGMonitor,
  drawWallClock
} from './characters.js';

/**
 * Main dispatcher called by the render loop for each frame.
 */
export function renderScene(ctx, time, width = 720, height = 1280) {
  ctx.clearRect(0, 0, width, height);

  if (time < 2.80) {
    // 0. Childhood Quran Khatam (0 - 2.80s)
    renderScene00_ChildhoodKhatam(ctx, time, width, height);
  } else if (time < 8.67) {
    // 1. 38 Years Later Hospital Bed (2.80 - 8.67s)
    renderScene01_Hospital38Years(ctx, time, width, height);
  } else if (time < 20.70) {
    // 2. Saimon Software Engineer: 11 Languages (8.67 - 20.70s)
    renderScene02_SoftwareEngineer(ctx, time, width, height);
  } else if (time < 48.83) {
    // 3. Childhood Madrasa Huzoor & Saimon (20.70 - 48.83s)
    renderScene03_MadrasaHuzoor(ctx, time, width, height);
  } else if (time < 56.93) {
    // 4. Father's Advice by Roadside Van (48.83 - 56.93s)
    renderScene04_FatherAdvice(ctx, time, width, height);
  } else if (time < 62.50) {
    // 5. Academic Rush: Coaching, HSC (56.93 - 62.50s)
    renderScene05_AcademicRush(ctx, time, width, height);
  } else if (time < 71.00) {
    // 6. Dusty Quran & Ticking Clock (62.50 - 71.00s)
    renderScene06_DustyQuranClock(ctx, time, width, height);
  } else if (time < 75.53) {
    // 7. Swimming Analogy (71.00 - 75.53s)
    renderScene07_SwimmingAnalogy(ctx, time, width, height);
  } else if (time < 81.27) {
    // 8. Stroke Heart Monitor (75.53 - 81.27s)
    renderScene08_StrokeMonitor(ctx, time, width, height);
  } else if (time < 111.70) {
    // 9. Hospital Paralysis (81.27 - 111.70s)
    renderScene09_ParalyzedFather(ctx, time, width, height);
  } else if (time < 126.13) {
    // 10. Fading Quran Verses (111.70 - 126.13s)
    renderScene10_FadingVerses(ctx, time, width, height);
  } else if (time < 155.47) {
    // 11. Ward Boy Roni Arrives (126.13 - 155.47s)
    renderScene11_WardBoyRoni(ctx, time, width, height);
  } else if (time < 176.37) {
    // 12. 3 AM Peaceful Recitation (155.47 - 176.37s)
    renderScene12_MidnightRecitation(ctx, time, width, height);
  } else if (time < 205.57) {
    // 13. Saimon Regret & Silence (176.37 - 205.57s)
    renderScene13_GuiltSilence(ctx, time, width, height);
  } else if (time < 281.57) {
    // 14. Surah Furqan Verse 30 Realization (205.57 - 281.57s)
    renderScene14_SurahFurqan30(ctx, time, width, height);
  } else if (time < 294.13) {
    // 15. Father's Keepsake Box Opens (281.57 - 294.13s)
    renderScene15_WoodenBox(ctx, time, width, height);
  } else if (time < 318.20) {
    // 16. Father's Diary Note: Saimon Khatam (294.13 - 318.20s)
    renderScene16_FatherDiary(ctx, time, width, height);
  } else if (time < 360.97) {
    // 17. Saimon Returns to Noorani Madrasa (318.20 - 360.97s)
    renderScene17_ReturnMadrasa(ctx, time, width, height);
  } else if (time < 380.13) {
    // 18. Arabic Qaeda Board & Pointer (360.97 - 380.13s)
    renderScene18_ArabicQaidaBoard(ctx, time, width, height);
  } else if (time < 401.93) {
    // 19. Calendar Habit Tracker: Month 1 (380.13 - 401.93s)
    renderScene19_FirstMonthCalendar(ctx, time, width, height);
  } else if (time < 417.90) {
    // 20. Saimon Hesitation: "Can I do it at this age?" (401.93 - 417.90s)
    renderScene20_HesitationAge(ctx, time, width, height);
  } else if (time < 427.67) {
    // 21. Hadith Cards: Double Reward (417.90 - 427.67s)
    renderScene21_HadithDoubleReward(ctx, time, width, height);
  } else if (time < 437.43) {
    // 22. "Stumbling is also worship" (427.67 - 437.43s)
    renderScene22_StumblingWorship(ctx, time, width, height);
  } else if (time < 464.33) {
    // 23. Saimon Practicing at Night (437.43 - 464.33s)
    renderScene23_NightPractice(ctx, time, width, height);
  } else if (time < 479.00) {
    // 24. Return to Father Bedside with Quran (464.33 - 479.00s)
    renderScene24_BedsideRecital(ctx, time, width, height);
  } else if (time < 503.07) {
    // 25. Surah Yasin Recited Fluently (479.00 - 503.07s)
    renderScene25_SurahYasinFluent(ctx, time, width, height);
  } else if (time < 535.70) {
    // 26. CLIMAX: Father places hand on Saimon's head after 28 years (503.07 - 535.70s)
    renderScene26_HandOnHeadClimax(ctx, time, width, height);
  } else if (time < 545.57) {
    // 27. Saimon Smiling in Madrasa (535.70 - 545.57s)
    renderScene27_SmilingMadrasa(ctx, time, width, height);
  } else if (time < 559.07) {
    // 28. High Shelf: Never out of reach again (545.57 - 559.07s)
    renderScene28_NeverOutOfReach(ctx, time, width, height);
  } else if (time < 595.27) {
    // 29. Hospital Room Glowing in Divine Noor (559.07 - 595.27s)
    renderScene29_GlowingNoorRoom(ctx, time, width, height);
  } else if (time < 598.37) {
    // 30. "So you don't have to call someone else's son" (595.27 - 598.37s)
    renderScene30_SomeoneElsesSon(ctx, time, width, height);
  } else if (time < 609.80) {
    // 31. Glowing Alif with x2 Badge (598.37 - 609.80s)
    renderScene31_GlowingAlif(ctx, time, width, height);
  } else {
    // 32. Closing: Father's Diary Prayer (609.80 - 622.60s)
    renderScene32_ClosingPrayer(ctx, time, width, height);
  }
}

// ==================== SCENE IMPLEMENTATIONS ====================

function renderScene00_ChildhoodKhatam(ctx, time, width, height) {
  renderMadrasaBackground(ctx, width, height);
  drawQuranRehaal(ctx, 360, 720, 1.4, { glow: true, open: true });
  drawSaimonChild(ctx, 240, 700, 1.45, { reading: true });

  renderHeaderTag(ctx, '১০ বছর বয়স • কুরআন খতম', '#16a34a');
  renderNarrationSubtitle(ctx, 'মাত্র দশ বছর বয়সেই পুরো কুরআন খতম করেছিলাম...', width, height);
}

function renderScene01_Hospital38Years(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, '৩৮ বছর পর');
  drawHospitalBed(ctx, 420, 760, 1.35, { eyeClosed: true });
  drawSaimonAdult(ctx, 190, 750, 1.35, 'sitting_chair');

  renderHeaderTag(ctx, '৩৮ বছর পর • হাসপাতালের কেবিন', '#dc2626');
  renderNarrationSubtitle(ctx, 'আজ আটত্রিশ বছর পর, হাসপাতালের নিস্তব্ধ কেবিনে বাবার শিয়রে বসে আছি...', width, height);
}

function renderScene02_SoftwareEngineer(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);
  drawComputerScreen(ctx, 60, 240, 600, 420, { title: 'সাইমন • বুয়েট • ১১টা প্রোগ্রামিং ল্যাঙ্গুয়েজ' });
  drawSaimonAdult(ctx, 360, 850, 1.45, 'standing');

  renderStickyPill(ctx, 'বুয়েট গ্র্যাজুয়েট • ১১টি প্রোগ্রামিং ল্যাঙ্গুয়েজ', 360, 180, '#0284c7');
  renderNarrationSubtitle(ctx, 'বুয়েট থেকে পাস করে ১১টি প্রোগ্রামিং ল্যাঙ্গুয়েজে দক্ষ সফটওয়্যার ইঞ্জিনিয়ার হয়েছি...', width, height);
}

function renderScene03_MadrasaHuzoor(ctx, time, width, height) {
  renderMadrasaBackground(ctx, width, height);
  drawHuzoor(ctx, 460, 680, 1.4, 'welcoming');
  drawSaimonChild(ctx, 240, 700, 1.35, { reading: false });
  drawQuranRehaal(ctx, 350, 720, 1.1, { glow: true, open: true });

  drawSpeechBubble(ctx, '“মাশাআল্লাহ! খুব মিষ্টি সুর তোমার তিলাওয়াতে।”', 460, 580, {
    speaker: 'নূরানী হুজুর',
    speakerColor: '#059669',
    bubbleX: 420
  });

  renderNarrationSubtitle(ctx, 'ছোটবেলায় মাদরাসার হুজুর আদর করে বলতেন—তিলাওয়াত যেন কোনোদিন না থামে...', width, height);
}

function renderScene04_FatherAdvice(ctx, time, width, height) {
  // Roadside evening background
  renderWarmRoadsideBackground(ctx, width, height);
  drawElderFatherStanding(ctx, 380, 720, 1.45);
  drawSaimonChild(ctx, 230, 735, 1.3, { reading: false });

  drawSpeechBubble(ctx, '“বাপ, দুনিয়ার আর কিছু না পারলেও চলব। এইটা ভুলিস না।”', 380, 610, {
    speaker: 'বাবা',
    speakerColor: '#b45309',
    bubbleX: 370
  });

  renderNarrationSubtitle(ctx, 'বাড়ি ফেরার পথে বাবা মাথায় হাত রেখে বলেছিলেন—দুনিয়ার আর কিছু না পারলেও এটা ভুলিস না!', width, height);
}

function renderScene05_AcademicRush(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Stacked academic milestones
  const milestones = [
    { text: 'এইচএসসি ও বোর্ড পরীক্ষা', color: '#b45309' },
    { text: 'বিশ্ববিদ্যালয় ও ইঞ্জিনিয়ারিং কোচিং', color: '#0369a1' },
    { text: 'স্কুলের পড়ালেখা • ক্লাস সিক্স', color: '#991b1b' }
  ];

  milestones.forEach((m, idx) => {
    const by = 340 + idx * 105;
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.roundRect(120, by, 480, 75, 12);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m.text, 360, by + 47);
  });

  drawSaimonAdult(ctx, 360, 870, 1.35, 'standing');
  renderNarrationSubtitle(ctx, 'ক্লাস সিক্স, কোচিং, এইচএসসি—পড়ালেখার ব্যস্ততায় কখন যে কুরআন পড়া হারিয়ে গেল...', width, height);
}

function renderScene06_DustyQuranClock(ctx, time, width, height) {
  renderRoomWallBackground(ctx, width, height);

  // High wooden shelf with dusty Quran
  ctx.fillStyle = '#78350f';
  ctx.fillRect(80, 320, 560, 24);
  drawQuranMini(ctx, 360, 285, 2.0);

  // Big Clock
  drawWallClock(ctx, 360, 540, 75, 10, 20);

  // Zero Hours Tag
  renderStickyPill(ctx, 'কোরআনের জন্য: ০ ঘণ্টা', 360, 210, '#dc2626');

  drawSaimonAdult(ctx, 360, 870, 1.3, 'standing');
  renderNarrationSubtitle(ctx, 'ঘড়ির কাঁটা ঘুরেছে হাজার দিন, অথচ কুরআনের জন্য বরাদ্দ ছিল শূন্য ঘণ্টা...', width, height);
}

function renderScene07_SwimmingAnalogy(ctx, time, width, height) {
  // Swimming water background
  renderPoolBackground(ctx, width, height);

  // Floating swimmer
  drawSwimmer(ctx, 220, 540, 1.4);

  // Contrast Cards
  renderContrastBox(ctx, 360, 230, 'সাঁতার = একবার শিখলে মানুষ ভোলে না', '#0284c7');
  renderContrastBox(ctx, 360, 340, 'কিন্তু আল্লাহর কালাম কি ভোলা যায়?', '#eab308');

  renderNarrationSubtitle(ctx, 'ভাবতাম সাঁতারের মতো কুরআনও তো একবার শিখলে ভোলে না... কিন্তু হায়!', width, height);
}

function renderScene08_StrokeMonitor(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);
  drawECGMonitor(ctx, 60, 320, 600, 380, { flatline: true, pulseTime: time });

  renderHeaderTag(ctx, 'হঠাৎ স্ট্রোক • নীরব নিস্তব্ধতা', '#ef4444');
  renderNarrationSubtitle(ctx, 'হঠাৎ একদিন বাবার ম্যাসিভ স্ট্রোক... মুহূর্তেই সবকিছু থমকে গেল।', width, height);
}

function renderScene09_ParalyzedFather(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, 'আইসিইউ বেড');
  drawHospitalBed(ctx, 430, 760, 1.35, { eyeClosed: true });
  drawSaimonAdult(ctx, 180, 750, 1.35, 'sitting_chair');

  renderStickyPill(ctx, 'ডান পাশ সম্পূর্ণ অবশ • শুধু বাম হাত', 360, 220, '#0f172a');
  renderNarrationSubtitle(ctx, 'বাবার ডান পাশ সম্পূর্ণ অবশ, কথা বলার শক্তিও আর অবশিষ্ট নেই...', width, height);
}

function renderScene10_FadingVerses(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Large book page with fading blurred Arabic verses
  renderFadingArabicPage(ctx, 100, 240, 520, 480, time);

  drawSaimonAdult(ctx, 360, 880, 1.35, 'standing', { holdingQuran: true, crying: true });

  renderHeaderTag(ctx, 'একটি লাইনও পড়তে পারছি না!', '#dc2626');
  renderNarrationSubtitle(ctx, 'কুরআন হাতে নিয়ে স্তব্ধ হয়ে গেলাম—চোখের সামনে সব হরফ ঝাপসা, একটি লাইনও পড়তে পারছি না!', width, height);
}

function renderScene11_WardBoyRoni(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, 'রাত ৩টা');
  drawHospitalBed(ctx, 430, 760, 1.35, { eyeClosed: true });
  drawSaimonAdult(ctx, 160, 750, 1.35, 'standing');
  drawWardBoyRoni(ctx, 580, 750, 1.35, { reciting: false });

  renderStickyPill(ctx, 'রনি • হাসপাতালের ওয়ার্ড বয়', 580, 620, '#0284c7');
  renderNarrationSubtitle(ctx, 'কেবিনের দরজায় এসে দাঁড়াল রনি—হাসপাতালের সাধারণ একজন ওয়ার্ড বয়...', width, height);
}

function renderScene12_MidnightRecitation(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, 'রাত ৩টা');
  drawHospitalBed(ctx, 420, 760, 1.35, { eyeClosed: true });
  drawWardBoyRoni(ctx, 180, 750, 1.35, { reciting: true });

  // Clock at 3:00 AM
  drawWallClock(ctx, 600, 280, 50, 3, 0);

  // Soft glowing waves of Surah Yasin
  renderAudioGlowWaves(ctx, 180, 680, time);

  renderNarrationSubtitle(ctx, 'রাত ৩টায় রনি মধুর সুরে সূরা ইয়াসিন তিলাওয়াত করতে লাগল, বাবার চোখ দিয়ে পানি গড়িয়ে পড়ল...', width, height);
}

function renderScene13_GuiltSilence(ctx, time, width, height) {
  renderHospitalCorridorBackground(ctx, width, height);
  drawSaimonAdult(ctx, 300, 760, 1.4, 'standing', { crying: true });
  drawSaimonAdult(ctx, 460, 760, 1.35, 'standing'); // Brother

  renderHeaderTag(ctx, 'অসহায় অনুশোচনা ও লজ্জা', '#334155');
  renderNarrationSubtitle(ctx, 'আমরা দুই ইঞ্জিনিয়ার ভাই মাথা নিচু করে দাঁড়িয়ে রইলাম চরম লজ্জায় আর গ্লানিতে...', width, height);
}

function renderScene14_SurahFurqan30(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Quran Verse Card
  renderQuranVerseDisplay(ctx, 360, 380, 'সূরা ফুরকান • ৩০', 'وَقَالَ الرَّسُولُ يَا رَبِّ إِنَّ قَوْمِي اتَّخَذُوا هَٰذَا الْقُرْآنَ مَهْجُورًا', '“রাসূল বলবেন: হে আমার রব! আমার জাতি এই কুরআনকে পরিত্যক্ত করেছিল।”');

  drawSaimonAdult(ctx, 360, 870, 1.35, 'standing', { crying: true });
  renderNarrationSubtitle(ctx, 'মনে পড়ল সূরা ফুরকানের সেই আয়াত—রাসূল বলবেন, আমার জাতি এই কুরআনকে ছেড়ে দিয়েছিল...', width, height);
}

function renderScene15_WoodenBox(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Open wooden heirloom box
  renderWoodenMemoryBox(ctx, 360, 480, 340, 240);

  renderHeaderTag(ctx, 'বাবার পুরনো কাঠের বাক্স', '#78350f');
  renderNarrationSubtitle(ctx, 'বাবার পুরনো আলমারি থেকে বের করলাম বহু বছরের পুরনো কাঠের বাক্সটি...', width, height);
}

function renderScene16_FatherDiary(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Father's handwritten diary page
  renderDiaryCard(ctx, 360, 450, 'আইজ আমার পোলা সাইমন খতম দিল।\nআল্লাহ, ও যেন কোনোদিন না ভুলে।');

  drawSaimonAdult(ctx, 360, 870, 1.35, 'standing', { crying: true });
  renderNarrationSubtitle(ctx, 'বাবার কাঁপা হাতের ডায়রির লেখা দেখে বুকটা ভেঙে গেল—আল্লাহ, ও যেন কোনোদিন না ভুলে!', width, height);
}

function renderScene17_ReturnMadrasa(ctx, time, width, height) {
  renderMadrasaBackground(ctx, width, height);
  drawHuzoor(ctx, 470, 680, 1.4, 'welcoming');
  drawSaimonAdult(ctx, 230, 740, 1.35, 'standing');
  drawMadrasaChildren(ctx, 60, 760, 0.9, 3);

  drawSpeechBubble(ctx, '“স্বাগতম বাবা! কুরআনের দরজা কোনোদিন কারো জন্য বন্ধ হয় না।”', 470, 570, {
    speaker: 'হুজুর',
    speakerColor: '#059669',
    bubbleX: 430
  });

  renderNarrationSubtitle(ctx, '৩৮ বছর বয়সে ফিরে গেলাম নূরানী মাদরাসায়, হুজুর পরম স্নেহে জড়িয়ে ধরে বললেন...', width, height);
}

function renderScene18_ArabicQaidaBoard(ctx, time, width, height) {
  renderMadrasaClassroom(ctx, width, height);
  drawArabicQaidaWallBoard(ctx, 360, 380, time);
  drawHuzoor(ctx, 520, 700, 1.35, 'pointer');
  drawSaimonAdult(ctx, 220, 750, 1.35, 'sitting_chair');

  renderNarrationSubtitle(ctx, 'ছোট ছোট বাচ্চাদের পাশে কাঠের কায়েদা নিয়ে আবার নতুন করে আলিফ, বা, তা শেখা শুরু করলাম...', width, height);
}

function renderScene19_FirstMonthCalendar(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);
  renderMonthlyHabitCalendar(ctx, 360, 440, 'প্রথম মাস • প্রতিদিনের সংগ্রাম');
  drawSaimonAdult(ctx, 360, 870, 1.35, 'standing');

  renderNarrationSubtitle(ctx, 'প্রথম মাস ছিল চরম পরীক্ষা—অফিসের ক্লান্তি আর জিহ্বার জড়তার সাথে প্রতিদিনের লড়াই...', width, height);
}

function renderScene20_HesitationAge(ctx, time, width, height) {
  renderMadrasaBackground(ctx, width, height);
  drawHuzoor(ctx, 460, 680, 1.4, 'welcoming');
  drawSaimonAdult(ctx, 230, 730, 1.35, 'standing');

  drawSpeechBubble(ctx, '“হুজুর, এই বয়সে এসে মনে হয় আর হবে না... জিহ্বা তো জড় হয়ে গেছে।”', 230, 600, {
    speaker: 'সাইমন',
    speakerColor: '#1e3a8a',
    bubbleX: 260
  });

  renderNarrationSubtitle(ctx, 'একদিন হতাশ হয়ে হুজুরকে বলেছিলাম—এই বয়সে এসে কি আর কুরআন শেখা সম্ভব?', width, height);
}

function renderScene21_HadithDoubleReward(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Left Card: Expert
  renderModernCardBox(ctx, 190, 420, 240, 280, 'দক্ষ তিলাওয়াতকারী', 'সম্মানিত ফেরেশতাদের সাথে থাকবে', '#0f766e');
  // Right Card: Stumbling reciter (Double Reward!)
  renderModernCardBox(ctx, 530, 420, 240, 280, 'আটকায় আটকায় পড়ে', 'কষ্ট করে পড়ার জন্য\nদ্বিগুণ সওয়াব!', '#15803d', true);

  renderHeaderTag(ctx, 'রাসূলুল্লাহ (সা.)-এর সুসংবাদ', '#ca8a04');
  renderNarrationSubtitle(ctx, 'হুজুর হাদিস শোনালেন—যে ব্যক্তি আটকে আটকে কষ্ট করে কুরআন পড়ে, তার জন্য দ্বিগুণ সওয়াব!', width, height);
}

function renderScene22_StumblingWorship(ctx, time, width, height) {
  renderMadrasaBackground(ctx, width, height);
  renderArabicLettersGrid(ctx, 360, 360);
  drawHuzoor(ctx, 470, 700, 1.4, 'welcoming');

  drawSpeechBubble(ctx, '“আপনার প্রতিটা আটকে যাওয়া অক্ষরও আল্লাহর দরবারে পরম ইবাদত!”', 470, 580, {
    speaker: 'হুজুর',
    speakerColor: '#059669',
    bubbleX: 410
  });

  renderNarrationSubtitle(ctx, 'হুজুর বললেন—আপনার প্রতিটা তোতলানো অক্ষরও আল্লাহর কাছে গভীর ইবাদত!', width, height);
}

function renderScene23_NightPractice(ctx, time, width, height) {
  renderNightWindowBackground(ctx, width, height);
  drawSaimonAdult(ctx, 360, 760, 1.4, 'standing', { holdingQuran: true });

  renderHeaderTag(ctx, 'রাতের নিস্তব্ধতায় নিয়মিত অনুশীলন', '#38bdf8');
  renderNarrationSubtitle(ctx, 'এরপর আর পেছনে তাকাইনি... গভীর রাত পর্যন্ত এক একটি আয়াত মুখস্থ করেছি।', width, height);
}

function renderScene24_BedsideRecital(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, 'নতুন ভোর');
  drawHospitalBed(ctx, 420, 760, 1.35, { eyeClosed: true });
  drawSaimonAdult(ctx, 180, 750, 1.35, 'sitting_chair', { holdingQuran: true });

  renderHeaderTag(ctx, 'বাবার শিয়রে নিজের কণ্ঠে তিলাওয়াত', '#16a34a');
  renderNarrationSubtitle(ctx, 'আবার ফিরে গেলাম বাবার হাসপাতালের বিছানায়, এবার অন্য কারও সাহায্য ছাড়া নিজের কণ্ঠে...', width, height);
}

function renderScene25_SurahYasinFluent(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Large Surah Yasin recital card with only 3 stumbles
  renderSurahYasinCard(ctx, 360, 420, 'يس • وَالْقُرْآنِ الْحَكِيمِ • إِنَّكَ لَمِنَ الْمُرْسَلِينَ • عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ');
  renderStickyPill(ctx, 'আটকালাম: মাত্র ৩ বার • আলহামদুলিল্লাহ!', 360, 620, '#15803d');

  drawSaimonAdult(ctx, 360, 870, 1.35, 'standing', { holdingQuran: true });
  renderNarrationSubtitle(ctx, 'পুরো সূরা ইয়াসিন বাবার কানের কাছে পড়ে শেষ করলাম, আটকালাম মাত্র ৩ বার!', width, height);
}

function renderScene26_HandOnHeadClimax(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, 'পরম সান্ত্বনা');
  // Paralyzed father raises his left hand and rests on Saimon's head!
  drawHospitalBed(ctx, 420, 760, 1.35, { handRaised: true, glowingAura: true });
  drawSaimonAdult(ctx, 220, 755, 1.35, 'sitting_chair', { crying: true });

  renderHeaderTag(ctx, '২৮ বছর পর মাথায় বাবার হাতের স্পর্শ', '#eab308');
  renderNarrationSubtitle(ctx, 'আটাশ বছর পর, বাবা তার বাম হাতটা কাঁপতে কাঁপতে আবার আমার মাথায় রাখলেন...', width, height);
}

function renderScene27_SmilingMadrasa(ctx, time, width, height) {
  renderMadrasaBackground(ctx, width, height);
  drawSaimonAdult(ctx, 360, 740, 1.4, 'standing');
  drawMadrasaChildren(ctx, 120, 760, 0.9, 3);

  renderStickyPill(ctx, 'ছোট ছোট বাচ্চারা আমার চেয়েও সুন্দর পড়ে • মনে শান্তি লাগে', 360, 240, '#059669');
  renderNarrationSubtitle(ctx, 'মাদরাসার ছোট্ট বাচ্চারা যখন আমার চেয়েও সুন্দর তিলাওয়াত করে, মনে এক স্বর্গীয় শান্তি লাগে...', width, height);
}

function renderScene28_NeverOutOfReach(ctx, time, width, height) {
  renderRoomWallBackground(ctx, width, height);

  // Quran kept within easy daily reach on desk
  renderDeskQuran(ctx, 360, 720);
  drawSaimonAdult(ctx, 240, 730, 1.4, 'standing');

  renderHeaderTag(ctx, 'কুরআন আর কোনোদিন তাকের ওপর ফেলে রাখব না', '#0f766e');
  renderNarrationSubtitle(ctx, 'কুরআনকে আর কোনোদিন উঁচু তাকে বন্দি করে রাখব না, প্রতিদিনের প্রতিটি নিঃশ্বাসে জড়িয়ে রাখব।', width, height);
}

function renderScene29_GlowingNoorRoom(ctx, time, width, height) {
  renderHospitalRoomBackground(ctx, width, height, 'নূরের আলো');
  drawHospitalBed(ctx, 420, 760, 1.35, { glowingAura: true, eyeClosed: true });
  drawSaimonAdult(ctx, 190, 750, 1.35, 'sitting_chair', { holdingQuran: true });

  renderHeaderTag(ctx, 'যে আলো কবরে সঙ্গী হবে', '#ca8a04');
  renderNarrationSubtitle(ctx, 'বাবার মুখে এক অদ্ভুত স্বর্গীয় প্রশান্তির হাসি... এই কালামই তো আমাদের আসল সম্পদ।', width, height);
}

function renderScene30_SomeoneElsesSon(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);
  drawHospitalBed(ctx, 360, 680, 1.25, { eyeClosed: true });

  renderHeaderTag(ctx, 'সেই দিন যেন অন্য কাউকে ডাকতে না হয়...', '#ef4444');
  renderNarrationSubtitle(ctx, 'মৃত্যুর মুহূর্তে যেন নিজের বাবা-মায়ের শিয়রে অন্য কারো ছেলেকে ডাকতে না হয়...', width, height);
}

function renderScene31_GlowingAlif(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Big Glowing Arabic Letter Alif
  renderBigGlowingAlif(ctx, 360, 480, time);

  renderHeaderTag(ctx, 'আজই শুরু করুন • আলিফ থেকে', '#22c55e');
  renderNarrationSubtitle(ctx, 'বয়স যতই হোক, আজই হাত বাড়ান... আলিফ থেকেই শুরু হোক আপনার নতুন যাত্রা!', width, height);
}

function renderScene32_ClosingPrayer(ctx, time, width, height) {
  renderDarkBackground(ctx, width, height);

  // Father's prayer card
  renderDiaryCard(ctx, 360, 480, '“আল্লাহ, ও যেন কোনোদিন না ভুলে।”\n\nআমীন।');

  renderNarrationSubtitle(ctx, 'বাবার দোয়া কবুল হয়েছিল... আল্লাহ যেন আমাদের কাউকেই তাঁর কালাম ভুলিয়ে না দেন।', width, height);
}

// ==================== BACKGROUND & PROP HELPERS ====================

/**
 * Subtitle positioned strictly in the safe zone: Y ≈ 1055-1120
 */
export function renderNarrationSubtitle(ctx, text, width, height) {
  ctx.save();

  const boxW = Math.min(width - 40, 650);
  const boxH = 68;
  const boxX = (width - boxW) / 2;
  const boxY = 1055; // Strictly in safe zone!

  // Semi-transparent dark pill background
  ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
  ctx.strokeStyle = '#ca8a04'; // Gold border
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 14);
  ctx.fill();
  ctx.stroke();

  // Subtitle text (Bold yellow)
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 20px "Nirmala UI", "Kalpurush", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // If text is long, wrap into 2 lines
  if (ctx.measureText(text).width > boxW - 30) {
    const words = text.split(' ');
    let line1 = '';
    let line2 = '';
    for (let w = 0; w < words.length; w++) {
      if (w < Math.ceil(words.length / 2)) {
        line1 += (line1 ? ' ' : '') + words[w];
      } else {
        line2 += (line2 ? ' ' : '') + words[w];
      }
    }
    ctx.font = 'bold 17px "Nirmala UI", sans-serif';
    ctx.fillText(line1, boxX + boxW / 2, boxY + 22);
    ctx.fillText(line2, boxX + boxW / 2, boxY + 46);
  } else {
    ctx.fillText(text, boxX + boxW / 2, boxY + boxH / 2);
  }

  ctx.restore();
}

function renderHeaderTag(ctx, title, color = '#1e3a8a') {
  ctx.save();
  ctx.font = 'bold 22px "Nirmala UI", sans-serif';
  const tw = ctx.measureText(title).width + 50;
  const x = (720 - tw) / 2;
  const y = 80;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, tw, 46, 10);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 360, y + 23);
  ctx.restore();
}

function renderStickyPill(ctx, text, cx, cy, bg = '#1e293b') {
  ctx.save();
  ctx.font = 'bold 18px "Nirmala UI", sans-serif';
  const tw = ctx.measureText(text).width + 36;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(cx - tw / 2, cy - 20, tw, 40, 8);
  ctx.fill();
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy);
  ctx.restore();
}

function renderDarkBackground(ctx, width, height) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#020617');
  grad.addColorStop(0.5, '#090d16');
  grad.addColorStop(1, '#020617');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient stars
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  for (let i = 0; i < 35; i++) {
    const sx = (i * 123.4) % width;
    const sy = (i * 87.6) % 500;
    ctx.fillRect(sx, sy, 2, 2);
  }
}

function renderHospitalRoomBackground(ctx, width, height, windowTag = '') {
  // Hospital Mint / Teal wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 850);
  wallGrad.addColorStop(0, '#334e4d');
  wallGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, width, 850);

  // Floor
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 850, width, height - 850);
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 850, width, 6);

  // Window showing dark starry night
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(480, 140, 180, 150);
  ctx.fillStyle = '#020617';
  ctx.fillRect(486, 146, 80, 138);
  ctx.fillRect(574, 146, 80, 138);

  // Stars in window
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(510, 170, 2, 2);
  ctx.fillRect(540, 220, 2, 2);
  ctx.fillRect(610, 180, 2, 2);
  ctx.fillRect(630, 230, 2, 2);

  if (windowTag) {
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(windowTag, 570, 175);
  }
}

function renderMadrasaBackground(ctx, width, height) {
  // Warm Beige Madrasa Wall
  ctx.fillStyle = '#d6cebe';
  ctx.fillRect(0, 0, width, 820);

  // Islamic Arch in center
  ctx.fillStyle = '#c7bca9';
  ctx.beginPath();
  ctx.arc(360, 380, 110, Math.PI, 0);
  ctx.lineTo(470, 820);
  ctx.lineTo(250, 820);
  ctx.closePath();
  ctx.fill();

  // Green prayer carpet floor
  ctx.fillStyle = '#1e392a';
  ctx.fillRect(0, 820, width, height - 820);
  ctx.fillStyle = '#2f5740';
  ctx.fillRect(0, 820, width, 12);
}

function renderMadrasaClassroom(ctx, width, height) {
  renderMadrasaBackground(ctx, width, height);
}

function renderWarmRoadsideBackground(ctx, width, height) {
  // Warm dusk sky
  const sky = ctx.createLinearGradient(0, 0, 0, 820);
  sky.addColorStop(0, '#c29b71');
  sky.addColorStop(1, '#8c6541');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, 820);

  // Ground
  ctx.fillStyle = '#452a16';
  ctx.fillRect(0, 820, width, height - 820);

  // Cycle Rickshaw van outline on right
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(520, 740, 120, 18);
  ctx.beginPath();
  ctx.arc(540, 785, 25, 0, Math.PI * 2);
  ctx.arc(620, 785, 25, 0, Math.PI * 2);
  ctx.fill();
}

function renderRoomWallBackground(ctx, width, height) {
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, width, 840);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 840, width, height - 840);
}

function renderPoolBackground(ctx, width, height) {
  // Deep Night Sky top
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, width, 520);

  // Pool Water blue
  const water = ctx.createLinearGradient(0, 520, 0, height);
  water.addColorStop(0, '#0284c7');
  water.addColorStop(1, '#0369a1');
  ctx.fillStyle = water;
  ctx.fillRect(0, 520, width, height - 520);

  // Pool lane buoys
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let bx = 40; bx < width; bx += 60) {
    ctx.arc(bx, 520, 12, 0, Math.PI);
  }
  ctx.stroke();
}

function renderHospitalCorridorBackground(ctx, width, height) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, width, 840);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 840, width, height - 840);
}

function renderNightWindowBackground(ctx, width, height) {
  renderDarkBackground(ctx, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(240, 180, 240, 200);
  ctx.fillStyle = '#020617';
  ctx.fillRect(246, 186, 110, 188);
  ctx.fillRect(364, 186, 110, 188);

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(300, 240, 22, 0, Math.PI * 2);
  ctx.fill();
}

function drawElderFatherStanding(ctx, x, y, scale = 1.0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Light green Panjabi
  ctx.fillStyle = '#4d7c5f';
  ctx.beginPath();
  ctx.moveTo(-22, -45);
  ctx.lineTo(22, -45);
  ctx.lineTo(28, 65);
  ctx.lineTo(-28, 65);
  ctx.closePath();
  ctx.fill();

  // White Pyjama & shoes
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(-14, 65, 11, 40);
  ctx.fillRect(3, 65, 11, 40);
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(-16, 102, 14, 8, 3);
  ctx.roundRect(1, 102, 14, 8, 3);
  ctx.fill();

  // Head & Grey Beard
  ctx.fillStyle = '#c58a60';
  ctx.beginPath();
  ctx.arc(0, -68, 22, 0, Math.PI * 2);
  ctx.fill();

  // Grey Hair
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.arc(0, -74, 22, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();
  // Beard
  ctx.beginPath();
  ctx.moveTo(-16, -65);
  ctx.quadraticCurveTo(0, -35, 16, -65);
  ctx.fill();

  // Arm extending hand to touch boy's head
  ctx.strokeStyle = '#4d7c5f';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, -35);
  ctx.lineTo(-90, -15);
  ctx.stroke();

  // Hand touching boy
  ctx.fillStyle = '#b4774e';
  ctx.beginPath();
  ctx.arc(-95, -15, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSwimmer(ctx, x, y, scale = 1.0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Floating body
  ctx.fillStyle = '#ffffff'; // shirt
  ctx.beginPath();
  ctx.roundRect(-40, -15, 80, 30, 8);
  ctx.fill();

  // Head
  ctx.fillStyle = '#c58a60';
  ctx.beginPath();
  ctx.arc(-55, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-55, -4, 18, Math.PI, Math.PI * 2);
  ctx.fill();

  // Arms swimming forward
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(30, -5);
  ctx.lineTo(80, -25);
  ctx.stroke();

  ctx.restore();
}

function renderContrastBox(ctx, cx, cy, text, color) {
  ctx.save();
  ctx.font = 'bold 22px "Nirmala UI", sans-serif';
  const tw = ctx.measureText(text).width + 40;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(cx - tw / 2, cy - 26, tw, 52, 10);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy);
  ctx.restore();
}

function renderFadingArabicPage(ctx, x, y, w, h, time) {
  ctx.save();
  // Parchment Page
  ctx.fillStyle = '#fefce8';
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Gold Islamic Border
  ctx.strokeStyle = 'rgba(202, 138, 4, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 15, y + 15, w - 30, h - 30);

  // Fading Arabic Lines
  const verses = [
    'يس ۚ وَالْقُرْآنِ الْحَكِيمِ',
    'إِنَّكَ لَمِنَ الْمُرْسَلِينَ',
    'عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ',
    'تَنزِيلَ الْعَزِيزِ الرَّحِيمِ'
  ];

  verses.forEach((verse, idx) => {
    const vy = y + 70 + idx * 90;
    // Animated blur alpha fading out
    const alpha = 0.2 + 0.3 * Math.sin(time * 2 + idx);
    ctx.fillStyle = `rgba(30, 41, 59, ${alpha})`;
    ctx.font = 'bold 36px "Traditional Arabic", "Scheherazade", serif';
    ctx.textAlign = 'center';
    ctx.fillText(verse, x + w / 2, vy);
  });

  // Big Red Question Mark
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('?', x + w / 2, y + h / 2 + 30);

  ctx.restore();
}

function renderAudioGlowWaves(ctx, cx, cy, time) {
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
  ctx.lineWidth = 2.5;
  for (let r = 1; r <= 4; r++) {
    const rad = 40 + r * 30 + ((time * 40) % 30);
    ctx.beginPath();
    ctx.arc(cx, cy, rad, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();
  }
  ctx.restore();
}

function renderQuranVerseDisplay(ctx, cx, cy, surahName, arabic, bangla) {
  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - 280, cy - 140, 560, 280, 16);
  ctx.fill();
  ctx.stroke();

  // Surah Name Tag
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 20px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(surahName, cx, cy - 90);

  // Arabic
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 28px "Traditional Arabic", serif';
  ctx.fillText(arabic, cx, cy - 30);

  // Bengali Translation
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 18px "Nirmala UI", sans-serif';
  ctx.fillText(bangla, cx, cy + 45);

  ctx.restore();
}

function renderWoodenMemoryBox(ctx, cx, cy, w, h) {
  ctx.save();
  ctx.fillStyle = '#78350f';
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 12);
  ctx.fill();
  ctx.stroke();

  // Gold lock clasp
  ctx.fillStyle = '#eab308';
  ctx.fillRect(cx - 16, cy - h / 2 + 10, 32, 28);

  // Inside diary book visible
  ctx.fillStyle = '#fefce8';
  ctx.fillRect(cx - w / 2 + 30, cy - h / 2 + 40, w - 60, h - 60);
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - w / 2 + 30, cy - h / 2 + 40, w - 60, h - 60);

  ctx.restore();
}

function renderDiaryCard(ctx, cx, cy, text) {
  ctx.save();
  const w = 540;
  const h = 260;

  // Aged diary parchment
  ctx.fillStyle = '#fefce8';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Faint ruled lines
  ctx.strokeStyle = 'rgba(180, 83, 9, 0.2)';
  ctx.lineWidth = 1.5;
  for (let ly = cy - h / 2 + 45; ly < cy + h / 2 - 20; ly += 32) {
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 + 20, ly);
    ctx.lineTo(cx + w / 2 - 20, ly);
    ctx.stroke();
  }

  // Handwritten blue ink text
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 24px "Kalpurush", "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';

  const lines = text.split('\n');
  lines.forEach((l, i) => {
    ctx.fillText(l, cx, cy - 20 + i * 42);
  });

  ctx.restore();
}

function drawArabicQaidaWallBoard(ctx, cx, cy, time) {
  ctx.save();
  const w = 480;
  const h = 300;

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 12);
  ctx.fill();
  ctx.stroke();

  // 6 Arabic Letters in large font
  const letters = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح'];
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 50px "Traditional Arabic", serif';
  ctx.textAlign = 'center';

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const lx = cx + 140 - c * 140;
      const ly = cy - 40 + r * 110;
      const idx = r * 3 + c;

      // Pointer highlight on current letter
      if (idx === Math.floor(time) % 6) {
        ctx.fillStyle = '#dcfce7';
        ctx.fillRect(lx - 45, ly - 50, 90, 80);
        ctx.fillStyle = '#15803d';
      } else {
        ctx.fillStyle = '#0f172a';
      }
      ctx.fillText(letters[idx], lx, ly);
    }
  }

  ctx.restore();
}

function renderMonthlyHabitCalendar(ctx, cx, cy, title) {
  ctx.save();
  const w = 520;
  const h = 320;

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 22px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, cx, cy - h / 2 + 40);

  // 30 days grid
  for (let day = 0; day < 30; day++) {
    const col = day % 7;
    const row = Math.floor(day / 7);
    const gx = cx - 210 + col * 65;
    const gy = cy - 70 + row * 55;

    // Green checked habit box
    ctx.fillStyle = day < 26 ? '#22c55e' : '#ef4444';
    ctx.beginPath();
    ctx.roundRect(gx, gy, 48, 42, 6);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(day + 1, gx + 24, gy + 26);
  }

  ctx.restore();
}

function renderModernCardBox(ctx, cx, cy, w, h, title, desc, bg, isDouble = false) {
  ctx.save();
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (isDouble) {
    // x2 Badge
    ctx.fillStyle = '#a3e635';
    ctx.beginPath();
    ctx.arc(cx + w / 2 - 20, cy - h / 2 + 20, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('×২', cx + w / 2 - 20, cy - h / 2 + 26);
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px "Nirmala UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, cx, cy - 30);

  ctx.font = '16px "Nirmala UI", sans-serif';
  const lines = desc.split('\n');
  lines.forEach((l, i) => {
    ctx.fillText(l, cx, cy + 20 + i * 26);
  });

  ctx.restore();
}

function renderArabicLettersGrid(ctx, cx, cy) {
  ctx.save();
  const w = 480;
  const h = 240;

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 12);
  ctx.fill();
  ctx.stroke();

  const letters = ['ع', 'ك', 'ق', 'ب', 'ا'];
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 50px "Traditional Arabic", serif';
  ctx.textAlign = 'center';

  letters.forEach((l, i) => {
    const lx = cx - 160 + i * 80;
    ctx.fillText(l, lx, cy + 18);
  });

  ctx.restore();
}

function renderSurahYasinCard(ctx, cx, cy, text) {
  ctx.save();
  const w = 600;
  const h = 260;

  ctx.fillStyle = '#fefce8';
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#047857';
  ctx.font = 'bold 28px "Traditional Arabic", "Scheherazade", serif';
  ctx.textAlign = 'center';

  const parts = text.split('•');
  parts.forEach((p, i) => {
    ctx.fillText(p.trim(), cx, cy - 60 + i * 48);
  });

  ctx.restore();
}

function renderDeskQuran(ctx, cx, cy) {
  ctx.save();
  // Desk
  ctx.fillStyle = '#78350f';
  ctx.fillRect(cx - 200, cy, 400, 20);
  // Quran rehaal on desk
  drawQuranRehaal(ctx, cx, cy - 10, 1.1, { glow: true, open: true });
  ctx.restore();
}

function renderBigGlowingAlif(ctx, cx, cy, time) {
  ctx.save();
  // Aura
  const aura = ctx.createRadialGradient(cx, cy, 20, cx, cy, 180);
  aura.addColorStop(0, 'rgba(34, 197, 94, 0.6)');
  aura.addColorStop(1, 'rgba(34, 197, 94, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, 180, 0, Math.PI * 2);
  ctx.fill();

  // Big Arabic Alif (ا)
  ctx.fillStyle = '#22c55e';
  ctx.font = 'bold 180px "Traditional Arabic", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ا', cx, cy - 10);

  // x2 Badge
  ctx.fillStyle = '#a3e635';
  ctx.beginPath();
  ctx.arc(cx + 80, cy - 80, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('×২', cx + 80, cy - 80);

  ctx.restore();
}
