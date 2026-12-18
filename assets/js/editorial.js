(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  var icon = document.getElementById("theme-icon");
  var label = document.getElementById("theme-label");

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "day" || attr === "night") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "night"
      : "day";
  }

  function syncButton(theme) {
    if (!icon || !label) return;
    if (theme === "night") {
      icon.textContent = "☾";
      label.textContent = "NO. 02";
    } else {
      icon.textContent = "✦";
      label.textContent = "NO. 01";
    }
  }

  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("hz-theme", next);
    } catch (e) {}
    syncButton(next);
  }

  syncButton(currentTheme());

  if (btn) {
    btn.addEventListener("click", function (ev) {
      var next = currentTheme() === "night" ? "day" : "night";
      var rect = btn.getBoundingClientRect();
      var x = ev.clientX || rect.left + rect.width / 2;
      var y = ev.clientY || rect.top + rect.height / 2;
      root.style.setProperty("--iris-x", x + "px");
      root.style.setProperty("--iris-y", y + "px");

      if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.startViewTransition(function () {
          applyTheme(next);
        });
      } else {
        applyTheme(next);
      }
    });
  }

  var bar = document.getElementById("reading-progress");
  if (bar) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }
})();
