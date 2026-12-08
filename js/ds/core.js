// Design system core helpers. No dependencies.

export const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
export const prefersReducedMotion = () => motionQuery.matches;

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Run cb once when el first comes into view (or immediately where IntersectionObserver is missing).
export function onVisible(el, cb, { rootMargin = "0px 0px -10% 0px", once = true } = {}) {
  if (!("IntersectionObserver" in window)) {
    cb(el);
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cb(entry.target);
          if (once) observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin }
  );
  observer.observe(el);
  return () => observer.disconnect();
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// Keep a .ds-range's filled track in step with its value (WebKit has no native progress fill).
export function setRangeFill(range) {
  const min = Number(range.min || 0);
  const max = Number(range.max || 100);
  const pct = max > min ? ((Number(range.value) - min) / (max - min)) * 100 : 0;
  range.style.setProperty("--fill", `${clamp(pct, 0, 100)}%`);
}

export function initRanges(root = document) {
  root.querySelectorAll(".ds-range").forEach((range) => {
    if (range.dataset.dsRange) return;
    range.dataset.dsRange = "ready";
    setRangeFill(range);
    range.addEventListener("input", () => setRangeFill(range));
  });
}

// One polite live region per page for status messages ("Copied", "Paused").
export function announce(message) {
  let region = document.getElementById("ds-live");
  if (!region) {
    region = document.createElement("div");
    region.id = "ds-live";
    region.className = "visually-hidden";
    region.setAttribute("aria-live", "polite");
    document.body.append(region);
  }
  region.textContent = "";
  window.setTimeout(() => {
    region.textContent = message;
  }, 30);
}
