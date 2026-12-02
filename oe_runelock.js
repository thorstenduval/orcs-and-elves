// RECONSTRUCTION of the lost oe_runelock.js (the original was never archived).
// Rebuilt from the page's own markup: four rune buttons, six colour slots (c0..c5),
// a hidden block whose id is the answer ("GYBRYR"), and a hidden "badcode" block.
// ASSUMED wiring (verify against the DS game if you can): top=Y, left=G, right=B, bottom=R (confirmed by a screenshot of the DS rune lock).
var RUNE_SLOTS = 6;
var runeSeq = [];
var runeColors = ["R", "G", "B", "Y"];

function runeShow(id, on) {
  var e = document.getElementById(id);
  if (e) e.style.display = on ? "" : "none";
}

function runeRender() {
  for (var i = 0; i < RUNE_SLOTS; i++) {
    runeShow("c" + i + "_empty", i >= runeSeq.length);
    for (var k = 0; k < runeColors.length; k++) {
      runeShow("c" + i + "_" + runeColors[k], runeSeq[i] === runeColors[k]);
    }
  }
}

function runeReset() {
  runeSeq = [];
  runeShow("badcode", false);
  runeRender();
}

function runeClick(color) {
  if (runeSeq.length >= RUNE_SLOTS) return;
  runeShow("badcode", false);
  runeSeq.push(color);
  runeRender();
  if (runeSeq.length === RUNE_SLOTS) {
    var code = runeSeq.join("");
    if (document.getElementById(code)) {
      runeShow(code, true);
    } else {
      runeShow("badcode", true);
      window.setTimeout(runeReset, 1500);
    }
  }
}

function clickTop()    { runeClick("Y"); }
function clickLeft()   { runeClick("G"); }
function clickRight()  { runeClick("B"); }
function clickBottom() { runeClick("R"); }

// The original rune artwork was never archived. Replace any rune image that failed to load with the
// matching tile from the Nintendo DS game's own art (images/storybook/rune_<colour>.png, sliced from
// texture tm544_t273_p207). Button layout as in the DS game: top=yellow, left=green, right=blue, bottom=red.
window.addEventListener("load", function () {
  var btn = { top: "yellow", left: "green", right: "blue", bot: "red" };
  var imgs = document.getElementsByTagName("img");
  for (var i = imgs.length - 1; i >= 0; i--) {
    var im = imgs[i], src = im.getAttribute("src") || "";
    if (im.naturalWidth !== 0 || src.indexOf("images/storybook/rune") < 0) continue;
    var m = src.match(/rune_(top|left|right|bot)\.gif$/), t = src.match(/runetext_(red|green|blue|yellow)\.gif$/);
    var r = document.createElement("img");
    r.border = 0;
    if (m)      { r.src = "images/storybook/rune_" + btn[m[1]] + ".png"; r.width = 32; r.height = 32; }
    else if (t) { r.src = "images/storybook/rune_" + t[1] + ".png"; r.width = 22; r.height = 22; }
    else if (/runetext_empty/.test(src)) { r = document.createElement("span"); r.style.cssText = "display:inline-block;width:22px;height:22px;border:1px solid #543;box-sizing:border-box;background:#d9c9a8;vertical-align:middle;"; }
    else { r = document.createElement("span"); r.style.cssText = "display:inline-block;width:32px;height:32px;"; } // frame pieces / mid: blank spacer
    im.parentNode.replaceChild(r, im);
  }
});
