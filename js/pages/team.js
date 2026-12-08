// Relabel the shared marquee toggle for this page ("Pause faces" / "Play faces").
// Runs after the shared handler from site.js, which sets the generic label.
document.querySelectorAll("[data-marquee-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const label = button.querySelector("[data-label]");
    if (label) label.textContent = button.getAttribute("aria-pressed") === "true" ? "Play faces" : "Pause faces";
  });
});
