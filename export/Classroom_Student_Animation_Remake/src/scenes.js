// Scenes for Classroom Student Animation Remake
// Total duration: 353.152s @ 720 x 1280

function renderFrameClassroom(ctx, time) {
  const t = time;
  const w = 720;
  const h = 1280;

  ctx.clearRect(0, 0, w, h);

  // ACT 1: 0.0 - 31.0s -> Classroom Roll Call (Roll 28 on last bench)
  if (t < 31.0) {
    drawClassroomBackground(ctx, w, h);

    // Teacher on left
    drawTeacher(ctx, 110, 680, 1.25, { time: t });

    // Classmate front bench
    drawSourav(ctx, 240, 660, 1.05, { time: t, expr: 'normal' });
    drawSourav(ctx, 450, 660, 1.05, { time: t, expr: 'normal' });

    // Sourav on the last bench (right side) with red backpack
    drawSourav(ctx, 590, 670, 1.15, {
      time: t,
      expr: 'sad',
      backpack: true,
      lookWindow: (t >= 18.0)
    });

    // Roll Card "২৮" above Sourav
    drawRollCard(ctx, 590, 430, '২৮');

    if (t < 12.0) {
      drawSubtitlePill(ctx, 'ক্লাসের শেষ বেঞ্চের রোল ২৮, সৌরভ।');
    } else if (t < 21.0) {
      drawSubtitlePill(ctx, 'পাশের সারি থেকে রিফাত');
    } else {
      drawSubtitlePill(ctx, 'শুধু জানালার দিকে মুখ ঘুরিয়ে বাইরের\nগাছপালার দিকে তাকিয়ে থাকত।');
    }
  }

  // ACT 2: 31.0 - 69.5s -> Night Dinner table at Home (Father's injured arm)
  else if (t < 69.5) {
    drawDinnerBackground(ctx, w, h);

    // Mother on left
    drawMother(ctx, 180, 660, 1.2, { time: t });

    // Sourav in center
    drawSourav(ctx, 360, 660, 1.2, { time: t, expr: 'sad' });

    // Father on right with white bandage arm
    drawFather(ctx, 540, 660, 1.2, { time: t });

    // Meager dinner plates on table
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(180, 640, 32, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(360, 640, 32, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(540, 640, 32, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Small single egg on Sourav's plate
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(360, 640, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (t < 50.0) {
      drawSubtitlePill(ctx, 'ঘরের সেই ছোট্ট টেবিলে নীরবতা,\nবাবার কপালে চিন্তার রেখা।');
    } else {
      drawSubtitlePill(ctx, 'বাবার ব্যান্ডেজ বাঁধা হাত দেখে\nসৌরভের মন ভারী হয়ে উঠল।');
    }
  }

  // ACT 3: 69.5 - 117.0s -> Night Study Room (Determined hard work, "মুখস্থ")
  else if (t < 117.0) {
    // Night study bedroom
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);

    // Wall Clock showing 9:15 PM
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(490, 180, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(490, 180);
    ctx.lineTo(465, 180); // hour hand to 9
    ctx.moveTo(490, 180);
    ctx.lineTo(490, 160); // min hand to 12
    ctx.stroke();

    // Night Window
    ctx.fillStyle = '#334155';
    ctx.fillRect(560, 120, 140, 180);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(568, 128, 124, 164);
    // Moon
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(630, 180, 20, 0, Math.PI * 2);
    ctx.fill();

    // Bookshelf
    ctx.fillStyle = '#78350f';
    ctx.fillRect(50, 160, 240, 14);
    ctx.fillRect(50, 280, 240, 14);
    const bCols = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#9333ea'];
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = bCols[i % bCols.length];
      ctx.fillRect(65 + i * 28, 190, 20, 90);
    }

    // Study desk
    ctx.fillStyle = '#b45309';
    ctx.fillRect(160, 680, 400, 200);

    // Lamp
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(480, 680);
    ctx.lineTo(520, 680);
    ctx.lineTo(505, 590);
    ctx.lineTo(495, 590);
    ctx.closePath();
    ctx.fill();
    // Warm glow circle
    ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
    ctx.beginPath();
    ctx.arc(500, 560, 80, 0, Math.PI * 2);
    ctx.fill();

    // Sourav studying at desk
    drawSourav(ctx, 360, 660, 1.35, { time: t, expr: 'thinking' });

    // Card "মুখস্থ" or "একাগ্রতা"
    drawRollCard(ctx, 360, 420, 'মুখস্থ');

    if (t < 92.0) {
      drawSubtitlePill(ctx, 'সে ফোন হাতে নিল।');
    } else {
      drawSubtitlePill(ctx, 'আর কোনো অবহেলা নয়,\nএবার নিজেকে প্রমাণ করতে হবে।');
    }
  }

  // ACT 4: 117.0 - 163.0s -> Classroom Result: Roll progresses to "১৯"!
  else if (t < 163.0) {
    drawClassroomBackground(ctx, w, h);

    // Teacher proudly watching
    drawTeacher(ctx, 110, 680, 1.25, { time: t });

    // Front row students
    drawSourav(ctx, 240, 660, 1.05, { time: t, expr: 'normal' });
    drawSourav(ctx, 450, 660, 1.05, { time: t, expr: 'normal' });

    // Sourav with confident happy smile
    drawSourav(ctx, 590, 670, 1.15, { time: t, expr: 'happy', backpack: true });

    // New Roll Card "১৯"
    drawRollCard(ctx, 590, 430, '১৯');

    if (t < 142.0) {
      drawSubtitlePill(ctx, 'পরের পরীক্ষায় তার রোল এগিয়ে ১৯ হলো।');
    } else {
      drawSubtitlePill(ctx, 'কিন্তু লড়াই তখনও শেষ হয়নি।');
    }
  }

  // ACT 5: 163.0 - 243.0s -> Teacher's Desk: Math division problem guidance
  else if (t < 243.0) {
    // Teacher office room
    ctx.fillStyle = '#ecfccb';
    ctx.fillRect(0, 0, w, h);

    // Office almirah / bookcase on left
    ctx.fillStyle = '#854d0e';
    ctx.fillRect(40, 180, 160, 440);
    ctx.fillStyle = '#60a5fa';
    ctx.fillRect(52, 220, 136, 160);

    // Teacher desk
    ctx.fillStyle = '#a16207';
    ctx.fillRect(160, 640, 480, 180);

    // Sourav standing with notebook
    drawSourav(ctx, 280, 630, 1.25, { time: t, expr: 'thinking', holdingNotebook: true });

    // Teacher seated explaining
    drawTeacher(ctx, 520, 620, 1.25, { time: t });

    if (t < 203.0) {
      drawSubtitlePill(ctx, 'ভাগের অঙ্ক নিয়ে বসে থাকল।');
    } else {
      drawSubtitlePill(ctx, 'করে সৌরভের সামনে রাখলেন।\nশিক্ষক স্নেহ নিয়ে বুঝিয়ে দিলেন।');
    }
  }

  // ACT 6: 243.0 - 276.5s -> School Field in Afternoon: Friends solving math
  else if (t < 276.5) {
    // Afternoon sky
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(0, 0, w, h);

    // School building in background
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(160, 220, 400, 160);
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 3;
    ctx.strokeRect(160, 220, 400, 160);

    // Bangladesh Flag
    ctx.save();
    ctx.translate(590, 140);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 220);
    ctx.stroke();
    ctx.fillStyle = '#047857';
    ctx.fillRect(0, 0, 75, 45);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(34, 22, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Green grass
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, h * 0.45, w, h * 0.55);

    // Wooden study bench
    ctx.fillStyle = '#92400e';
    ctx.fillRect(180, 720, 360, 24);
    ctx.fillRect(200, 744, 18, 90);
    ctx.fillRect(500, 744, 18, 90);

    // Two student friends studying together
    drawSourav(ctx, 300, 680, 1.25, { time: t, expr: 'happy' });
    drawSourav(ctx, 430, 680, 1.25, { time: t, expr: 'happy' });

    drawSubtitlePill(ctx, 'সেই বিকেলে দুজন মাঠের ধারে\nএকসাথে অঙ্কের সমাধান করল।');
  }

  // ACT 7: 276.5 - 335.5s -> Prize Giving Ceremony: Stage speech!
  else if (t < 335.5) {
    drawAssemblyBackground(ctx, w, h);

    // Teacher on stage
    drawTeacher(ctx, 200, 520, 1.2, { time: t });

    // Sourav on stage holding microphone
    drawSourav(ctx, 500, 520, 1.35, { time: t, expr: 'speaking', speakingMic: true });

    // Audience below: Mother crying tears of joy, Father smiling!
    drawMother(ctx, 230, 840, 1.15, { time: t, tearsOfJoy: true });
    drawFather(ctx, 330, 840, 1.15, { time: t });
    drawSourav(ctx, 110, 850, 0.95, { time: t });
    drawSourav(ctx, 450, 850, 0.95, { time: t });
    drawSourav(ctx, 560, 850, 0.95, { time: t });

    if (t < 300.0) {
      drawSubtitlePill(ctx, 'সৌরভ ধীরে ধীরে মঞ্চে উঠল।');
    } else {
      // Big speech bubble from Sourav
      drawSpeechBubble(ctx, 360, 180, 'আমি একসময় শেষ বেঞ্চে বসতাম\nআর অনেকে সেটা নিয়ে হাসত।');
      drawSubtitlePill(ctx, '“আমি একসময় শেষ বেঞ্চে বসতাম আর অনেকে সেটা নিয়ে হাসত।”');
    }
  }

  // ACT 8: 335.5 - 353.15s -> Final Moral Conclusion
  else {
    drawMoralCard(ctx, w, h, 'শেষ বেঞ্চে বসে থাকা মানে হেরে যাওয়া নয়।');
  }
}

if (typeof module !== 'undefined') {
  module.exports = { renderFrameClassroom };
}
