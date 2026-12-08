// Seamless marquee: the track's children are cloned once (clones hidden from assistive tech).
// A button with data-marquee-toggle="<group>" pauses every marquee with data-marquee-group="<group>".
import { prefersReducedMotion, announce } from "./core.js";

export function initMarquees(root = document) {
  root.querySelectorAll(".ds-marquee").forEach((marquee) => {
    const track = marquee.querySelector(".ds-marquee__track");
    if (!track || track.dataset.cloned) return;
    track.dataset.cloned = "true";
    if (prefersReducedMotion()) return;
    Array.from(track.children).forEach((child) => {
      const clone = child.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      track.append(clone);
    });
  });

  root.querySelectorAll("[data-marquee-toggle]").forEach((button) => {
    if (button.dataset.dsToggle) return;
    button.dataset.dsToggle = "ready";
    const group = button.dataset.marqueeToggle;
    const targets = () => document.querySelectorAll(`.ds-marquee[data-marquee-group="${group}"]`);
    if (prefersReducedMotion()) {
      button.hidden = true;
      return;
    }
    button.addEventListener("click", () => {
      const paused = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(paused));
      targets().forEach((m) => (m.dataset.paused = String(paused)));
      const label = button.querySelector("[data-label]");
      if (label) label.textContent = paused ? "Play motion" : "Pause motion";
      announce(paused ? "Motion paused" : "Motion playing");
    });
  });
}
