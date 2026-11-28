// Engine & Timeline Orchestrator for Gram Golpo (141.27 seconds @ 30 FPS)
// Canvas Resolution: 720 x 1280

function renderFrameGram(ctx, time) {
  ctx.clearRect(0, 0, 720, 1280);

  // Cross-fade scene transitions smoothly
  if (time < 38.0) {
    // Scene 1: Living room - Uncle angry, demanding about salary
    const progress = time / 38.0;
    drawLivingRoomScene(ctx, time, progress, 'uncle_angry');
  } else if (time < 76.0) {
    // Scene 2: Close-up on sofa - Grandpa speaks softly, giving wisdom
    const progress = (time - 38.0) / 38.0;
    drawCloseUpSofaScene(ctx, time, progress);
  } else if (time < 98.0) {
    // Scene 3: Living room - Mother enters in green saree, confronts uncle
    const progress = (time - 76.0) / 22.0;
    drawLivingRoomScene(ctx, time, progress, 'mother_enters');
  } else {
    // Scene 4: Village courtyard outside gate - Repentance, tear in uncle's eye, gives blessing & sweets
    const progress = (time - 98.0) / 43.27;
    drawCourtyardEndingScene(ctx, time, progress);
  }
}

if (typeof module !== 'undefined') {
  module.exports = { renderFrameGram };
}