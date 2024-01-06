/**
 * count.js — writing practice word counter
 */
(function () {
  var ta = document.getElementById("ans");
  var stats = document.getElementById("stats");
  var hint = document.getElementById("hint");

  function words(text) {
    var t = text.trim();
    if (!t) return 0;
    return t.split(/\s+/).length;
  }

  function update() {
    var n = words(ta.value);
    stats.textContent = n + " word" + (n === 1 ? "" : "s");
    stats.className = "";
    if (n === 0) {
      hint.textContent = "Target ~150 (10 marker) or ~250 (15 marker).";
    } else if (n < 120) {
      hint.textContent = "Light for a 10-marker — add examples?";
    } else if (n <= 170) {
      stats.className = "ok";
      hint.textContent = "In the 150-ish band for a 10-marker.";
    } else if (n <= 230) {
      hint.textContent = "Between bands — ok for 10 long or 15 short.";
    } else if (n <= 280) {
      stats.className = "ok";
      hint.textContent = "In the 250-ish band for a 15-marker.";
    } else {
      stats.className = "over";
      hint.textContent = "Long — cut adjectives, keep structure.";
    }
  }

  ta.addEventListener("input", update);
  update();
})();
