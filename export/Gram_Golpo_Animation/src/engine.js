// Scene-by-Scene Beat-by-Beat Timeline Engine for Gram Golpo (141.27s @ 30 FPS)
// Canvas: 720 x 1280

function renderFrameGram(ctx, time) {
  ctx.clearRect(0, 0, 720, 1280);

  if (time < 10.0) {
    // 1. Living room argument: Uncle shouting with speech bubble
    drawIntroLivingRoomScene(ctx, time);
  } else if (time < 20.0) {
    // 2. Wedding dream: Bride & Groom under marigold curtain with buntings
    drawWeddingDreamScene(ctx, time);
  } else if (time < 30.0) {
    // 3. Time Rewind: Analog clock spinning backwards, <<, "চলুন, শুরু থেকে শুনি"
    drawRewindClockScene(ctx, time);
  } else if (time < 40.0) {
    // 4. Living room sweet box focus: Pulsing highlight ring on unopened box
    drawSweetBoxFocusScene(ctx, time);
  } else if (time < 50.0) {
    // 5. Hardworking hand: Factory chimney, spinning gears, grease-stained palm
    drawHardworkingHandScene(ctx, time);
  } else if (time < 62.0) {
    // 6. Grandpa comforting boy: Arm on shoulder, "একদিনও কামে কামাই দেয় নাই।"
    drawGrandpaComfortScene(ctx, time);
  } else if (time < 72.0) {
    // 7. Grandpa standing up & giving respectful Salam: "তিনি উঠে দাঁড়িয়ে সালাম দিলেন,"
    drawGrandpaSalamScene(ctx, time);
  } else if (time < 80.0) {
    // 8. Uncle alone beside empty sofa: "ওরা চলে যেতেই পর্দার আড়াল"
    drawUncleAloneScene(ctx, time);
  } else if (time < 90.0) {
    // 9. Mother confronts Uncle: "আমার আব্বা কিন্তু তোমারে দরজা থেকে ফিরায় দেয় নাই।"
    drawMotherLectureScene(ctx, time);
  } else if (time < 100.0) {
    // 10. Vintage flashback photo frame: Young thin Uncle & bride in garland
    drawVintagePhotoFrameScene(ctx, time);
  } else if (time < 118.0) {
    // 11. Uncle running out to yard in remorse: "দৌড়ে উঠানে নেমে গেলেন।"
    drawUncleRunYardScene(ctx, time);
  } else if (time < 130.0) {
    // 12. Emotional reconciliation: Uncle tears, gives sweet box, happy ending
    drawUncleReconciliationScene(ctx, time);
  } else {
    // 13. Moral lesson cards: Salary vs Hard work
    drawMoralLifeCardsScene(ctx, time);
  }
}

if (typeof module !== 'undefined') {
  module.exports = { renderFrameGram };
}