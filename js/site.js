// Loaded on every page. Wires the shared design-system components; pages add their own module.
import { initRanges } from "./ds/core.js";
import { initHeader } from "./ds/header.js";
import { fillIcons } from "./ds/icons.js";
import { initVideos } from "./ds/video.js";
import { initCopy } from "./ds/copy.js";
import { initMarquees } from "./ds/marquee.js";

document.documentElement.classList.add("js");
fillIcons();
initHeader();
initRanges();
initVideos();
initCopy();
initMarquees();
