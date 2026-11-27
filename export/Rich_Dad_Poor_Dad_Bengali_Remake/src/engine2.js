// Story 2 Animation Director (100% Clean: No Watermark, No Logo, No Text)

const SCENE_TIMELINE_2 = [
  { id: 'split_intro', start: 0.0, end: 18.0, render: drawSplitIntroScene },
  { id: 'bike_showroom', start: 18.0, end: 38.0, render: drawBikeShowroomScene },
  { id: 'auto_driving', start: 38.0, end: 58.0, render: drawAutoRickshawScene },
  { id: 'father_accounts', start: 58.0, end: 78.0, render: drawFatherAccountsScene },
  { id: 'three_autos_yard', start: 78.0, end: 98.0, render: drawThreeAutosYardScene },
  { id: 'night_veranda', start: 98.0, end: 118.0, render: drawVerandaNightReflectionScene },
  { id: 'rich_dad_book', start: 118.0, end: 133.12, render: drawRichDadBookScene }
];

function renderFrame2(ctx, time) {
  ctx.clearRect(0, 0, 720, 1280);

  let scene = SCENE_TIMELINE_2.find(s => time >= s.start && time < s.end);
  if (!scene) {
    scene = SCENE_TIMELINE_2[SCENE_TIMELINE_2.length - 1];
  }

  const duration = scene.end - scene.start;
  const progress = Math.max(0, Math.min(1, (time - scene.start) / duration));

  // Render clean vector graphics
  scene.render(ctx, time, progress);
}

if (typeof module !== 'undefined') {
  module.exports = {
    SCENE_TIMELINE_2,
    renderFrame2
  };
}
