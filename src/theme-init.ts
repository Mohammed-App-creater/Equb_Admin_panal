// Apply the saved theme before first paint. Lives here (not inline in
// index.html) so the Content-Security-Policy can forbid inline scripts.
try {
  const theme = localStorage.getItem("theme");
  if (
    theme === "dark" ||
    (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    document.documentElement.classList.add("dark");
  }
} catch {
  // storage unavailable (private mode) — default theme
}

export {};
