// When you click a "next" band, its colour grows into the next page's heading.
// (Browsers without page-to-page transitions simply open the page.)
window.addEventListener("pageswap", function (event) {
  if (!event.viewTransition || !event.activation || !event.activation.entry) return;
  var target = event.activation.entry.url.split("#")[0];
  document.querySelectorAll(".nextband").forEach(function (band) {
    var bg = band.querySelector(".nextband__bg");
    var same = band.href.split("#")[0] === target;
    bg.style.viewTransitionName = same ? "field-" + band.dataset.field : "none";
  });
});
