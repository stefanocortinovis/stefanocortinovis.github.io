// Has to be in the head tag, otherwise a flicker effect will occur.

let toggleThemeSetting = () => {
  let themeSetting = determineThemeSetting();
  if (themeSetting == "system") {
    setThemeSetting("light");
  } else if (themeSetting == "light") {
    setThemeSetting("dark");
  } else {
    setThemeSetting("system");
  }
};

let setThemeSetting = (themeSetting) => {
  localStorage.setItem("theme", themeSetting);
  document.documentElement.setAttribute("data-theme-setting", themeSetting);
  applyTheme();
};

let applyTheme = () => {
  let theme = determineComputedTheme();

  transTheme();
  setHighlight(theme);
  document.documentElement.setAttribute("data-theme", theme);

  let tables = document.getElementsByTagName("table");
  for (let i = 0; i < tables.length; i++) {
    if (theme == "dark") {
      tables[i].classList.add("table-dark");
    } else {
      tables[i].classList.remove("table-dark");
    }
  }
};

let setHighlight = (theme) => {
  if (!document.getElementById("highlight_theme_light") || !document.getElementById("highlight_theme_dark")) {
    return;
  }

  if (theme == "dark") {
    document.getElementById("highlight_theme_light").media = "none";
    document.getElementById("highlight_theme_dark").media = "";
  } else {
    document.getElementById("highlight_theme_dark").media = "none";
    document.getElementById("highlight_theme_light").media = "";
  }
};

let determineComputedTheme = () => {
  let themeSetting = determineThemeSetting();
  if (themeSetting == "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return themeSetting;
};

let determineThemeSetting = () => {
  let themeSetting = localStorage.getItem("theme");
  if (themeSetting == "dark" || themeSetting == "light" || themeSetting == "system") {
    return themeSetting;
  }
  return "system";
};

let initTheme = () => {
  let themeSetting = determineThemeSetting();
  let theme = determineComputedTheme();

  document.documentElement.setAttribute("data-theme-setting", themeSetting);
  document.documentElement.setAttribute("data-theme", theme);
  setHighlight(theme);
};

let transTheme = () => {
  document.documentElement.classList.add("transition");
  window.setTimeout(() => {
    document.documentElement.classList.remove("transition");
  }, 500);
};

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (determineThemeSetting() == "system") {
    applyTheme();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  let lightToggle = document.getElementById("light-toggle");
  if (lightToggle) {
    lightToggle.addEventListener("click", toggleThemeSetting);
  }
});
