// Sponsors: the credits roll. CSS does the moving; this script clones the list once for a seamless
// loop, wires the pause toggle, and keeps the roll off for reduced motion.
// The rolling window is presentation only (aria-hidden); "Who supports the build" is the accessible list.
import { motionQuery } from "../ds/core.js";

const credits = document.querySelector("[data-credits]");

if (credits) {
  const track = credits.querySelector("[data-credits-track]");
  const original = credits.querySelector("[data-credits-copy]");
  const controls = credits.querySelector("[data-credits-controls]");
  const toggle = credits.querySelector("[data-credits-toggle]");
  const state = credits.querySelector("[data-credits-state]");
  const SPEED = 32; // pixels per second: slow enough to read each sponsor
  let clone = null;
  let userPaused = false;
  let focusInside = false;

  function measure() {
    if (!clone) return;
    const distance = clone.offsetTop - original.offsetTop;
    credits.style.setProperty("--roll-distance", `${distance}px`);
    credits.style.setProperty("--roll-duration", `${Math.max(20, distance / SPEED)}s`);
  }

  function render() {
    const paused = userPaused || focusInside;
    credits.classList.toggle("is-paused", paused);
    toggle.setAttribute("aria-pressed", String(userPaused));
    toggle.textContent = userPaused ? "Resume the rolling credits" : "Pause the rolling credits";
    state.textContent = paused ? "Credits · Paused" : "Credits · Rolling";
  }

  function start() {
    if (!clone) {
      clone = original.cloneNode(true);
      clone.removeAttribute("data-credits-copy");
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      track.append(clone);
    }
    credits.classList.add("is-rolling");
    controls.hidden = false;
    measure();
    render();
  }

  function stop() {
    credits.classList.remove("is-rolling", "is-paused");
    controls.hidden = true;
    if (clone) {
      clone.remove();
      clone = null;
    }
  }

  const sync = () => (motionQuery.matches ? stop() : start());

  toggle.addEventListener("click", () => {
    userPaused = !userPaused;
    render();
  });

  // Keyboard focus (not mouse clicks, not the toggle itself) on the panel buttons holds the roll still.
  const stage = credits.closest(".stage");
  const keyboardFocus = (el) => el !== toggle && el.matches(":focus-visible");
  stage.addEventListener("focusin", (event) => {
    focusInside = keyboardFocus(event.target);
    render();
  });
  stage.addEventListener("focusout", () => {
    focusInside = false;
    render();
  });

  motionQuery.addEventListener("change", sync);
  window.addEventListener("resize", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  window.addEventListener("load", measure);
  sync();
}
