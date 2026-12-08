// Home: the build scrubber. One range drives eight stacked stage images.
import { prefersReducedMotion, clamp, setRangeFill } from "../ds/core.js";

const STOPS = 8;
const LAST = STOPS - 1;
const THUMB = 22; // px, matches the .ds-range thumb

const stage = document.getElementById("stage");
const range = document.getElementById("stage-range");
if (stage && range) {
  const layers = [...stage.querySelectorAll("[data-layer]")];
  const stopItems = [...stage.querySelectorAll(".ds-scrubber__stop")];
  const readout = document.getElementById("stage-readout");
  const panel = document.getElementById("stage-panel");
  const elIndex = document.getElementById("stage-index");
  const elTitle = document.getElementById("stage-title");
  const elText = document.getElementById("stage-text");
  const titles = stopItems.map((li) => li.querySelector(".stop__name").textContent);
  const texts = [
    "We used the first platform to establish baseline buoyancy, stability, and in-water motion.",
    "We built an early body so we could test camera placement, mounts, and basic vehicle packaging.",
    "We brought the power path, ESCs, thrusters, and control hardware together on the bench.",
    "We moved the frame from layout studies into fabricated parts and assembly checks.",
    "We assembled the vehicle with a hull, camera housing, thrusters, and serviceable frame structure.",
    "We use the CAD model to document the current layout and guide our next mechanical changes.",
    "We test the current robot poolside. It competed at RoboSub 2026 in Irvine, California.",
    "Next: a torpedo launcher, a dropper, a robotic arm and a ZED stereo camera.",
  ];

  let value = Number(range.value);
  let shown = -1;
  let anim = 0;
  let loaded = false;
  const cue = document.getElementById("stage-cue");
  const hideCue = () => { if (cue) cue.hidden = true; };

  // Load the other seven images on first interaction, or when the browser is idle.
  const loadAll = () => {
    if (loaded) return;
    loaded = true;
    layers.forEach((layer) => {
      const img = layer.querySelector("img[data-src]");
      if (img) {
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
      }
    });
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(loadAll, { timeout: 4000 });
  else window.setTimeout(loadAll, 2500);

  function placePanel(v) {
    const width = readout.clientWidth;
    const panelWidth = panel.offsetWidth;
    const x = (v / LAST) * (width - THUMB) + THUMB / 2;
    const left = clamp(x - panelWidth / 2, 0, Math.max(0, width - panelWidth));
    readout.style.setProperty("--panel-x", `${left}px`);
    readout.style.setProperty("--stem-x", `${x}px`);
  }

  function render(v) {
    value = clamp(v, 0, LAST);
    const lo = Math.floor(value);
    const hi = Math.min(LAST, lo + 1);
    const f = value - lo;
    layers.forEach((layer, i) => {
      let o = 0;
      if (i === lo) o = hi === lo ? 1 : 1;
      if (i === hi && hi !== lo) o = f;
      layer.style.opacity = String(o);
    });
    const near = Math.round(value);
    if (near !== shown) {
      shown = near;
      stage.dataset.stop = String(near);
      elIndex.textContent = `${String(near + 1).padStart(2, "0")} / ${String(STOPS).padStart(2, "0")}`;
      elTitle.textContent = titles[near];
      elText.textContent = texts[near];
      range.setAttribute("aria-valuetext", `Stop ${near + 1} of ${STOPS}: ${titles[near]}`);
      stopItems.forEach((li, i) => {
        if (i === near) li.setAttribute("aria-current", "step");
        else li.removeAttribute("aria-current");
      });
      layers.forEach((layer, i) => layer.setAttribute("aria-hidden", String(i !== near)));
    }
    range.value = String(value);
    setRangeFill(range);
    placePanel(value);
  }

  function animateTo(target) {
    window.cancelAnimationFrame(anim);
    target = clamp(target, 0, LAST);
    if (prefersReducedMotion() || Math.abs(target - value) < 0.001) {
      render(target);
      return;
    }
    const from = value;
    const start = performance.now();
    const duration = 300;
    const step = (now) => {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      render(from + (target - from) * eased);
      if (t < 1) anim = window.requestAnimationFrame(step);
    };
    anim = window.requestAnimationFrame(step);
  }

  range.addEventListener("input", () => {
    window.cancelAnimationFrame(anim);
    loadAll();
    render(Number(range.value));
  });
  range.addEventListener("pointerdown", () => { hideCue(); loadAll(); });
  range.addEventListener("input", hideCue);
  range.addEventListener("keydown", hideCue);
  stage.querySelectorAll(".ds-scrubber__stop button").forEach((b) => b.addEventListener("click", hideCue));
  range.addEventListener("focus", loadAll);
  range.addEventListener("change", () => animateTo(Math.round(Number(range.value))));

  range.addEventListener("keydown", (event) => {
    const near = Math.round(value);
    let target = null;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "PageDown") target = near - 1;
    else if (event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "PageUp") target = near + 1;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = LAST;
    if (target === null) return;
    event.preventDefault();
    loadAll();
    animateTo(clamp(target, 0, LAST));
  });

  stopItems.forEach((li) => {
    li.querySelector("button").addEventListener("click", (event) => {
      loadAll();
      animateTo(Number(event.currentTarget.dataset.value));
    });
  });

  window.addEventListener("resize", () => placePanel(value));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placePanel(value));
  render(value);
}
