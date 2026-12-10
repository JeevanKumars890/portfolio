const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = themeToggle?.querySelector(".theme-toggle-label");
const themeColor = document.querySelector('meta[name="theme-color"]');

if (
  !(themeToggle instanceof HTMLButtonElement) ||
  !(themeLabel instanceof HTMLElement) ||
  !(themeColor instanceof HTMLMetaElement)
) {
  throw new Error("The theme toggle requires its button, label, and theme-color meta tag.");
}

themeToggle.addEventListener("click", () => {
  const isDark = themeToggle.getAttribute("aria-checked") === "true";
  const nextIsDark = !isDark;

  document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
  themeToggle.setAttribute("aria-checked", String(nextIsDark));
  themeLabel.textContent = nextIsDark ? "Dark" : "Light";
  themeColor.content = nextIsDark ? "#111916" : "#f6f7f2";
});
