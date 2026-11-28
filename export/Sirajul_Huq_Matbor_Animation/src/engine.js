// Scene-by-Scene Beat-by-Beat Timeline Engine for Sirajul Huq Matbor (404.45s @ 30 FPS)
// Canvas: 720 x 1280

function renderFrameSirajul(ctx, time) {
  ctx.clearRect(0, 0, 720, 1280);

  if (time < 35.0) {
    // 1. Eid night cooking pot & flickering flame
    drawEidNightPotScene(ctx, time);
  } else if (time < 85.0) {
    // 2. Broken tin hut, sick bedridden grandfather on cot, little girl
    drawSickFatherHutScene(ctx, time);
  } else if (time < 145.0) {
    // 3. Village daylight, Sirajul Huq Matbor & villager with meat distribution list, bull
    drawVillageDayListScene(ctx, time);
  } else if (time < 220.0) {
    // 4. Inside hut at night, sister tells brother "দাদারে কইয়েন না...", boiling water for hunger
    drawInsideHutNightHunger(ctx, time);
  } else if (time < 280.0) {
    // 5. Eid morning: rich children in new clothes, poor siblings watching
    drawEidMorningNewClothes(ctx, time);
  } else if (time < 330.0) {
    // 6. Brother sitting in distress under village awning "আব্বা কিছু কইতে পারলো না..."
    drawPoorBrotherDistress(ctx, time);
  } else if (time < 380.0) {
    // 7. Matbor arrives with meat, weeps in repentance, grandfather cries tears of joy
    drawMatborArrivalAndRepentance(ctx, time);
  } else {
    // 8. Community Eid celebration & the true spirit of sacrifice
    drawCommunityCompassionResolution(ctx, time);
  }
}

if (typeof module !== 'undefined') {
  module.exports = { renderFrameSirajul };
}