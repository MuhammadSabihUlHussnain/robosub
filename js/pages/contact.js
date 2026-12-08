// Contact: subject chips rewrite the mailto link; copying shows an instrument-style readout.
const EMAIL = "Jose.Martinez@usm.edu";

const link = document.querySelector("[data-mail-link]");
const line = document.querySelector("[data-subject-line]");
const chips = [...document.querySelectorAll("[data-topic]")];
const idleLine = line ? line.textContent : "";

function setTopic(topic) {
  chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.topic === topic)));
  if (!link || !line) return;
  if (topic) {
    const subject = `RoboSub ${topic}`;
    link.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
    line.textContent = `Subject: ${subject}`;
  } else {
    link.href = `mailto:${EMAIL}`;
    line.textContent = idleLine;
  }
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    setTopic(chip.getAttribute("aria-pressed") === "true" ? "" : chip.dataset.topic);
  });
});

// Clipboard readout beside the buttons: confirms a copy, then returns to Ready.
const clip = document.querySelector("[data-clip]");
const box = document.querySelector("[data-clip-box]");
const copyButton = document.querySelector('[data-ds="copy"]');
if (clip && box && copyButton) {
  let timer;
  new MutationObserver(() => {
    if (copyButton.dataset.state === "copied") {
      box.dataset.state = "copied";
      clip.textContent = "Copied";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete box.dataset.state;
        clip.textContent = "Ready";
      }, 2400);
    }
  }).observe(copyButton, { attributes: true, attributeFilter: ["data-state"] });
}
