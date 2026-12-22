(function () {
  var nav = document.querySelector(".site-nav");
  if (!nav) return;

  var desktop = window.matchMedia("(min-width: 721px)");

  function syncNav() {
    nav.open = desktop.matches;
  }

  syncNav();
  if (desktop.addEventListener) {
    desktop.addEventListener("change", syncNav);
  } else if (desktop.addListener) {
    desktop.addListener(syncNav);
  }
})();
