// Engine & Timeline Orchestrator for Sirajul Huq Matbor (404.45 seconds @ 30 FPS)
// Canvas Resolution: 720 x 1280

function renderFrameSirajul(ctx, time) {
  ctx.clearRect(0, 0, 720, 1280);

  if (time < 35.0) {
    // Scene 1: Night cooking - Clay stove with simmered pot
    const progress = time / 35.0;
    drawNightCookingScene(ctx, time, progress);
  } else if (time < 125.0) {
    // Scene 2: Village day scene - Sirajul Huq Matbor & villager with list, girl, bull
    const progress = (time - 35.0) / 90.0;
    const mode = (time % 12 < 6) ? 'matbor_speaking' : 'villager_speaking';
    drawVillageDayScene(ctx, time, progress, mode);
  } else if (time < 210.0) {
    // Scene 3: Close up conversation & list review
    const progress = (time - 125.0) / 85.0;
    const mode = (time % 10 < 5) ? 'matbor' : 'villager';
    drawCloseUpDiscussionScene(ctx, time, progress, mode);
  } else if (time < 295.0) {
    // Scene 4: Evening / dusk under thatch awning
    const progress = (time - 210.0) / 85.0;
    drawDuskShedScene(ctx, time, progress);
  } else {
    // Scene 5: Meat distribution & community Eid joy
    const progress = (time - 295.0) / 109.45;
    drawMeatDistributionCommunityScene(ctx, time, progress);
  }
}

if (typeof module !== 'undefined') {
  module.exports = { renderFrameSirajul };
}