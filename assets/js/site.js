// The plum line under the three home-page lines moves to the line you point at.
(function () {
  var stack = document.querySelector(".hero__lines");
  if (!stack) return;
  var rule = stack.querySelector(".hero__rule");
  var lines = stack.querySelectorAll(".hero__line");
  var wide = window.matchMedia("(min-width: 45rem)");

  function moveTo(line) {
    if (!wide.matches) return;
    var text = line.querySelector(".hero__text");
    var box = stack.getBoundingClientRect();
    var t = text.getBoundingClientRect();
    var gap = parseFloat(getComputedStyle(stack).fontSize) * 0.08;
    rule.style.left = t.left - box.left + "px";
    rule.style.top = t.bottom - box.top + gap + "px";
    rule.style.width = t.width + "px";
  }

  function rest() {
    rule.style.left = "";
    rule.style.top = "";
    rule.style.width = "";
  }

  lines.forEach(function (line) {
    line.addEventListener("mouseenter", function () { moveTo(line); });
    line.addEventListener("focus", function () { moveTo(line); });
    line.addEventListener("mouseleave", rest);
    line.addEventListener("blur", rest);
  });
  wide.addEventListener("change", rest);
})();
