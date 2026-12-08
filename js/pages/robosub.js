// RoboSub page: the CAD turntable. Drag (or arrow keys, or the dial) turns the robot between three views.
import { prefersReducedMotion, clamp, announce } from "../ds/core.js";

const NAMES = ["ISO", "ANGLE", "FRONT"];
const SPEAK = ["isometric", "angle", "front"];
const MAX = NAMES.length - 1;
const RING_DEG_PER_VIEW = 70; // how far the ring ticks turn per view step
const SNAP_MS = 300;

function initModel(stage) {
  // 3D HOOK: when the team supplies a model (GLB, STL, OBJ or STEP exported to GLB), set
  // data-model-src="assets/models/robot.glb" on the .rs-stage element. When this attribute is
  // present, mount a viewer here (vendored into assets/, no CDN) and return true so the three
  // CAD renders are not driven. Until then there is no attribute and nothing shows on the page.
  const src = stage.dataset.modelSrc;
  if (!src) return false;
  // Future: load `src` into a viewer and keep the same drag, keys and dial controls.
  return false;
}

function initTurntable() {
  const stage = document.querySelector("[data-stage]");
  if (!stage) return;
  initModel(stage);

  const dial = document.querySelector("[data-dial]");
  const buttons = dial ? [...dial.querySelectorAll("button")] : [];
  const hint = stage.querySelector("[data-hint]");
  const viewName = stage.querySelector("[data-view-name]");

  let pos = 0; // continuous view position, 0..2
  let shown = 0; // rounded index currently reported
  let anim = 0;
  let dragging = false;
  let startX = 0;
  let startPos = 0;
  let moved = false;
  let hintHidden = false;

  const hideHint = () => {
    if (hintHidden || !hint) return;
    hintHidden = true;
    hint.classList.add("is-gone");
    window.setTimeout(() => (hint.hidden = true), 450);
  };

  let render = () => {
    for (let i = 0; i <= MAX; i += 1) {
      stage.style.setProperty(`--o${i}`, clamp(1 - Math.abs(pos - i), 0, 1).toFixed(3));
    }
    stage.style.setProperty("--turn", `${(pos * RING_DEG_PER_VIEW).toFixed(2)}deg`);
    const idx = Math.round(pos);
    if (idx !== shown) {
      shown = idx;
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
      if (viewName) viewName.textContent = NAMES[idx];
    }
  };

  const settle = (target) => {
    cancelAnimationFrame(anim);
    target = clamp(Math.round(target), 0, MAX);
    const from = pos;
    if (prefersReducedMotion() || from === target) {
      pos = target;
      render();
      announce(`${SPEAK[target]} view`);
      return;
    }
    const t0 = performance.now();
    const step = (now) => {
      const t = clamp((now - t0) / SNAP_MS, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      pos = from + (target - from) * eased;
      render();
      if (t < 1) anim = requestAnimationFrame(step);
      else announce(`${SPEAK[target]} view`);
    };
    anim = requestAnimationFrame(step);
  };

  // Pointer drag: a full stage width of travel is two views.
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    cancelAnimationFrame(anim);
    dragging = true;
    moved = false;
    startX = e.clientX;
    startPos = pos;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("is-dragging");
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) < 4) return;
    moved = true;
    hideHint();
    const width = stage.getBoundingClientRect().width || 1;
    pos = clamp(startPos - (dx / width) * 2, 0, MAX);
    render();
  });

  const release = (e) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
    if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    settle(pos);
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  stage.addEventListener("keydown", (e) => {
    const idx = Math.round(pos);
    let next = null;
    if (e.key === "ArrowRight") next = idx + 1;
    else if (e.key === "ArrowLeft") next = idx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = MAX;
    if (next === null) return;
    e.preventDefault();
    hideHint();
    settle(clamp(next, 0, MAX));
  });

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      hideHint();
      settle(Number(button.dataset.index));
    });
  });

  // Hotspots and leader lines: each part has one dot per view; callouts light their dot.
  const hero = document.querySelector(".rs-hero");
  const svg = hero && hero.querySelector(".rs-leads");
  const callouts = [...document.querySelectorAll(".rs-callout")];
  const dots = [...stage.querySelectorAll(".rs-hot")];
  dots.forEach((d) => {
    d.style.left = `${d.dataset.x}%`;
    d.style.top = `${d.dataset.y}%`;
  });
  let hovered = null;
  let pinned = null;

  const drawLeads = () => {
    if (!svg || getComputedStyle(svg).display === "none") return;
    const h = hero.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    const lo = Math.min(Math.floor(pos), MAX - 1);
    const f = pos - lo;
    callouts.forEach((btn) => {
      const part = btn.dataset.part;
      const a = dots.find((d) => d.dataset.part === part && Number(d.dataset.view) === lo);
      const b = dots.find((d) => d.dataset.part === part && Number(d.dataset.view) === lo + 1);
      const line = svg.querySelector(`[data-lead="${part}"]`);
      if (!a || !b || !line) return;
      const x = (Number(a.dataset.x) + (Number(b.dataset.x) - Number(a.dataset.x)) * f) / 100;
      const y = (Number(a.dataset.y) + (Number(b.dataset.y) - Number(a.dataset.y)) * f) / 100;
      const r = btn.getBoundingClientRect();
      line.setAttribute("x1", r.left - h.left);
      line.setAttribute("y1", r.top - h.top + 11);
      line.setAttribute("x2", s.left - h.left + x * s.width);
      line.setAttribute("y2", s.top - h.top + y * s.height);
    });
  };

  const light = () => {
    const active = hovered || pinned;
    callouts.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.part === pinned)));
    dots.forEach((d) => d.classList.toggle("is-lit", d.dataset.part === active));
    if (svg) svg.querySelectorAll("line").forEach((l) => l.classList.toggle("is-lit", l.dataset.lead === active));
  };

  callouts.forEach((btn) => {
    const part = btn.dataset.part;
    btn.addEventListener("mouseenter", () => { hovered = part; light(); });
    btn.addEventListener("mouseleave", () => { hovered = null; light(); });
    btn.addEventListener("focus", () => { hovered = part; light(); });
    btn.addEventListener("blur", () => { hovered = null; light(); });
    btn.addEventListener("click", () => { pinned = pinned === part ? null : part; light(); });
  });
  dots.forEach((d) => {
    d.style.pointerEvents = "auto";
    d.addEventListener("mouseenter", () => { hovered = d.dataset.part; light(); });
    d.addEventListener("mouseleave", () => { hovered = null; light(); });
  });

  const baseRender = render;
  render = () => { baseRender(); drawLeads(); };
  window.addEventListener("resize", drawLeads);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLeads);
  render();
  light();
}

initTurntable();
