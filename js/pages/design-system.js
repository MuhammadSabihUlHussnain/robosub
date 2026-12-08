// Style guide demos: the segmented control and the scrubber stops.
import { setRangeFill } from "../ds/core.js";

document.querySelectorAll('[data-demo="segmented"]').forEach((group) => {
  group.addEventListener("click", (event) => {
    const chip = event.target.closest(".ds-chip");
    if (!chip) return;
    group.querySelectorAll(".ds-chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  });
});

document.querySelectorAll('[data-demo="scrubber"]').forEach((scrubber) => {
  const range = scrubber.querySelector(".ds-range");
  const stops = scrubber.querySelectorAll(".ds-scrubber__stop");
  const sync = () => {
    stops.forEach((stop) => {
      const on = stop.querySelector("button").dataset.value === String(Math.round(Number(range.value)));
      if (on) stop.setAttribute("aria-current", "step");
      else stop.removeAttribute("aria-current");
    });
    setRangeFill(range);
  };
  range.addEventListener("input", sync);
  stops.forEach((stop) =>
    stop.querySelector("button").addEventListener("click", (event) => {
      range.value = event.currentTarget.dataset.value;
      sync();
      range.focus();
    })
  );
  sync();
});
