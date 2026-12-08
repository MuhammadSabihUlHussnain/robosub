// An overlay header (over a full-bleed stage) fills in once the page scrolls.
export function initHeader() {
  const header = document.querySelector(".ds-header--overlay");
  if (!header) return;
  const update = () => {
    header.dataset.scrolled = String(window.scrollY > 24);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}
