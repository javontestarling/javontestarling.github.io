"use strict";

const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme = null;

// Storage can be unavailable in private browsing or for local files.
try {
  const stored = localStorage.getItem("portfolio-theme");
  if (stored === "light" || stored === "dark") savedTheme = stored;
} catch { /* The toggle still works without storage. */ }

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  toggle.textContent = isDark ? "Light mode ☀" : "Dark mode ☾";
}

applyTheme(savedTheme || (systemTheme.matches ? "dark" : "light"));
toggle.hidden = false;

toggle.addEventListener("click", () => {
  savedTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(savedTheme);
  try { localStorage.setItem("portfolio-theme", savedTheme); } catch { /* Optional storage. */ }
});

systemTheme.addEventListener("change", event => {
  if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
});

document.getElementById("year").textContent = new Date().getFullYear();
