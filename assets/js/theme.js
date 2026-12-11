(() => {
  const storageKey = "kisun-lee-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference;

  try {
    preference = localStorage.getItem(storageKey);
  } catch {
    // The page can still switch themes when browser storage is unavailable.
  }

  const currentTheme = () => {
    if (preference === "light" || preference === "night") return preference;
    return systemTheme.matches ? "night" : "light";
  };

  root.dataset.theme = currentTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");

    const applyTheme = () => {
      const theme = currentTheme();
      root.dataset.theme = theme;
      toggle.setAttribute("aria-pressed", String(theme === "night"));
    };

    toggle.addEventListener("click", () => {
      preference = currentTheme() === "night" ? "light" : "night";
      applyTheme();

      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the selected theme active for this visit.
      }
    });

    systemTheme.addEventListener("change", applyTheme);
    applyTheme();
    toggle.hidden = false;
  });
})();
