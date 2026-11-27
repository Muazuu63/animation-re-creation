// Main Animation Director & Subtitle Engine

const SCENE_TIMELINE = [
  { id: 'street', start: 0.0, end: 7.0, render: drawCityStreetScene },
  { id: 'tea_stall', start: 7.0, end: 15.0, render: drawTeaStallScene },
  { id: 'living_room_1', start: 15.0, end: 23.0, render: drawLivingRoomScene },
  { id: 'evening_gate', start: 23.0, end: 42.0, render: drawEveningGateScene },
  { id: 'conceptual_diagram', start: 42.0, end: 54.5, render: drawConceptualDiagramScene },
  { id: 'balance_scale', start: 54.5, end: 68.0, render: drawBalanceScaleScene },
  { id: 'islamic_quran', start: 68.0, end: 78.0, render: drawIslamicQuranScene },
  { id: 'dream_reflection', start: 78.0, end: 87.0, render: drawDreamReflectionScene },
  { id: 'climax_question', start: 87.0, end: 91.6, render: drawClimaxQuestionScene }
];

function drawSubtitles(ctx, time) {
  const sub = SUBTITLES.find(s => time >= s.start && time < s.end);
  if (!sub) return;

  const text = sub.text;
  const highlight = sub.highlight;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Subtitle positioning at bottom (Y = 1080)
  const subY = 1080;

  // Split text by highlight
  ctx.font = 'bold 36px "Segoe UI", "Noto Sans Bengali", "Kalpurush", sans-serif';

  if (highlight && text.includes(highlight)) {
    const parts = text.split(highlight);
    const beforeText = parts[0];
    const afterText = parts[1] || '';

    const beforeWidth = ctx.measureText(beforeText).width;
    const highlightWidth = ctx.measureText(highlight).width;
    const afterWidth = ctx.measureText(afterText).width;
    const totalWidth = beforeWidth + highlightWidth + afterWidth;

    let startX = 360 - totalWidth / 2;

    // Draw Before Text
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillText(beforeText, startX, subY);
    startX += beforeWidth;

    // Draw Highlighted Word with Glowing Gradient
    const grad = ctx.createLinearGradient(startX, subY - 20, startX + highlightWidth, subY + 20);
    grad.addColorStop(0, '#FFD166');
    grad.addColorStop(1, '#EF476F');
    ctx.fillStyle = grad;
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 15;
    ctx.fillText(highlight, startX, subY);
    startX += highlightWidth;

    // Draw After Text
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillText(afterText, startX, subY);
  } else {
    // Plain subtitle text
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillText(text, 360, subY);
  }

  ctx.restore();
}

function renderFrame(ctx, time, showText = false) {
  ctx.clearRect(0, 0, 720, 1280);

  // Find active scene
  let scene = SCENE_TIMELINE.find(s => time >= s.start && time < s.end);
  if (!scene) {
    scene = SCENE_TIMELINE[SCENE_TIMELINE.length - 1];
  }

  const duration = scene.end - scene.start;
  const progress = Math.max(0, Math.min(1, (time - scene.start) / duration));

  // Render Scene (clean graphics without text or watermark)
  scene.render(ctx, time, progress);

  // Subtitles / Text are completely removed as requested
  if (showText) {
    drawSubtitles(ctx, time);
  }
}

if (typeof module !== 'undefined') {
  module.exports = {
    SCENE_TIMELINE,
    drawSubtitles,
    renderFrame
  };
}
