(function () {
  var nav = document.querySelector(".site-nav");
  if (!nav) return;

  var desktop = window.matchMedia("(min-width: 900px)");
  var summary = nav.querySelector("summary");

  function syncNav() {
    nav.open = desktop.matches;
  }

  function onKeydown(event) {
    if (event.key !== "Escape") return;
    if (desktop.matches || !nav.open) return;

    nav.open = false;
    if (summary) summary.focus();
  }

  function onNavClick(event) {
    var link = event.target.closest("a");
    if (!link || desktop.matches || !nav.open) return;
    nav.open = false;
  }

  syncNav();
  nav.addEventListener("click", onNavClick);
  document.addEventListener("keydown", onKeydown);
  if (desktop.addEventListener) {
    desktop.addEventListener("change", syncNav);
  } else if (desktop.addListener) {
    desktop.addListener(syncNav);
  }
})();
