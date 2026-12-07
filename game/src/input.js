import { HEIGHT, WIDTH } from "./config.js";
import { hitHotspot } from "./world.js";

export function createInput(canvas, world, onClick) {
  function point(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * WIDTH / rect.width, y: (event.clientY - rect.top) * HEIGHT / rect.height };
  }
  canvas.addEventListener("pointermove", (event) => {
    const p = point(event); world.hover = p.y >= 630 ? null : hitHotspot(p.x, p.y);
    canvas.style.cursor = world.hover ? "pointer" : "default";
  });
  canvas.addEventListener("pointerleave", () => { world.hover = null; canvas.style.cursor = "default"; });
  canvas.addEventListener("click", (event) => { onClick(point(event)); });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { world.selected = null; }
    if (event.key === "Enter" && world.screen === "start") world.screen = "play";
  });
}
