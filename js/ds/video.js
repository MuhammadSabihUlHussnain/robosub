// Design system video player. Markup contract (see design-system.html):
// <div class="ds-video" data-ds="video" data-state="idle">
//   <video preload="none" playsinline poster="..." data-src="file.mp4"></video>
//   <button class="ds-video__play" type="button" aria-label="Play video" data-video="play"></button>
//   <div class="ds-video__bar"> toggle, seek range, time, mute, fullscreen </div>
// </div>
// The file loads only on first play (data-src), so large videos cost nothing until wanted.
import { icons } from "./icons.js";
import { formatTime, setRangeFill } from "./core.js";

function setup(root) {
  const video = root.querySelector("video");
  if (!video || root.dataset.dsVideo) return;
  root.dataset.dsVideo = "ready";

  const bigPlay = root.querySelector('[data-video="play"]');
  const toggle = root.querySelector('[data-video="toggle"]');
  const seek = root.querySelector('[data-video="seek"]');
  const time = root.querySelector('[data-video="time"]');
  const mute = root.querySelector('[data-video="mute"]');
  const full = root.querySelector('[data-video="fullscreen"]');
  let seeking = false;

  if (bigPlay && !bigPlay.firstElementChild) bigPlay.innerHTML = icons.play;
  if (full && !full.firstElementChild) full.innerHTML = icons.fullscreen;

  const ensureSource = () => {
    if (!video.getAttribute("src") && video.dataset.src) {
      video.src = video.dataset.src;
      video.load();
    }
  };

  const render = () => {
    const playing = !video.paused && !video.ended;
    if (root.dataset.state !== "idle" || playing) {
      root.dataset.state = playing ? "playing" : "paused";
    }
    if (toggle) {
      toggle.innerHTML = playing ? icons.pause : icons.play;
      toggle.setAttribute("aria-label", playing ? "Pause video" : "Play video");
    }
    if (mute) {
      mute.innerHTML = video.muted ? icons.muted : icons.volume;
      mute.setAttribute("aria-label", video.muted ? "Unmute" : "Mute");
      mute.setAttribute("aria-pressed", String(video.muted));
    }
  };

  const renderTime = () => {
    const d = video.duration;
    if (seek && !seeking && Number.isFinite(d) && d > 0) {
      seek.value = String(Math.round((video.currentTime / d) * Number(seek.max || 1000)));
      setRangeFill(seek);
    }
    if (time) time.textContent = `${formatTime(video.currentTime)} / ${formatTime(d)}`;
  };

  const play = () => {
    ensureSource();
    const attempt = video.play();
    if (attempt && attempt.catch) attempt.catch(() => render());
  };

  const togglePlay = () => (video.paused || video.ended ? play() : video.pause());

  bigPlay?.addEventListener("click", play);
  toggle?.addEventListener("click", togglePlay);
  video.addEventListener("click", togglePlay);

  seek?.addEventListener("input", () => {
    seeking = true;
    const d = video.duration;
    if (Number.isFinite(d)) video.currentTime = (Number(seek.value) / Number(seek.max || 1000)) * d;
    setRangeFill(seek);
  });
  seek?.addEventListener("change", () => {
    seeking = false;
  });

  mute?.addEventListener("click", () => {
    video.muted = !video.muted;
    render();
  });

  full?.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  });

  root.addEventListener("keydown", (event) => {
    if (event.target.closest("input, button")) return;
    if (event.key === " " || event.key.toLowerCase() === "k") {
      event.preventDefault();
      togglePlay();
    }
  });

  ["play", "pause", "ended", "volumechange"].forEach((type) => video.addEventListener(type, render));
  ["timeupdate", "loadedmetadata", "durationchange"].forEach((type) => video.addEventListener(type, renderTime));
  render();
  renderTime();
}

export function initVideos(root = document) {
  root.querySelectorAll('[data-ds="video"]').forEach(setup);
}
