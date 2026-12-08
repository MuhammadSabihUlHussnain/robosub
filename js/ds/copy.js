// Copy-to-clipboard buttons: <button class="ds-btn ds-copy" data-ds="copy" data-copy="text">
//   <span data-copy-idle>Copy</span><span data-copied>Copied</span></button>
import { announce } from "./core.js";

async function writeText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

export function initCopy(root = document) {
  root.querySelectorAll('[data-ds="copy"]').forEach((button) => {
    if (button.dataset.dsCopy) return;
    button.dataset.dsCopy = "ready";
    let timer;
    button.addEventListener("click", async () => {
      const text = button.dataset.copy || "";
      try {
        await writeText(text);
        button.dataset.state = "copied";
        announce(button.dataset.copyMessage || `Copied ${text}`);
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          delete button.dataset.state;
        }, 2400);
      } catch {
        announce("Copy failed. Select the text and copy it instead.");
      }
    });
  });
}
