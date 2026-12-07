import { createAudio } from "./audio.js";
import { createInput } from "./input.js";
import { createRandom } from "./random.js";
import { createRenderer } from "./render.js";
import { stageShot } from "./shots.js";
import { clickHotspot } from "./puzzles.js";
import { createWorld, hitHotspot, resetWorld } from "./world.js";

const canvas = document.getElementById("game");
const status = document.getElementById("status");
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 1);
const random = createRandom(seed);
const world = createWorld();
world.seed = Math.floor(random() * 2147483647);
const renderer = createRenderer(canvas);
const audio = createAudio();
const shot = params.get("shot");

function start() {
  world.screen = "play"; world.elapsed = 0;
  world.oil = false; world.starterPulled = false; world.match = false; world.lit = false;
  world.drawerOpen = false; world.keyFound = false; world.turmeric = false; world.brewed = false; world.customer = false; world.selected = null; world.stage = 0;
  world.dialogue = "RATNA: Sepuluh menit. Aku harus menghidupkan warung sebelum pasar buka.";
  announce("Warung dimulai. Amati generator, baca resep, lalu bicara dengan Pak Darto.");
}

function announce(message) { status.textContent = message; }
window.gameState = () => ({ screen: world.screen, oil: world.oil, starterPulled: world.starterPulled, match: world.match, lit: world.lit, drawerOpen: world.drawerOpen, keyFound: world.keyFound, turmeric: world.turmeric, brewed: world.brewed, customer: world.customer, dartoRemembers: world.dartoRemembers, dialogue: world.dialogue });

function chooseClick(point) {
  if (world.screen === "start" && point.x >= 490 && point.x <= 790 && point.y >= 450 && point.y <= 570) { start(); audio.click(); return; }
  if (world.screen === "end" && point.x >= 490 && point.x <= 790 && point.y >= 350 && point.y <= 460) {
    resetWorld(world); start(); audio.click(); return;
  }
  if (world.screen === "start" || world.screen === "end") return;
  if (point.y >= 630) {
    const inventoryX = point.x;
    if (inventoryX >= 40 && inventoryX <= 280) world.selected = world.oil ? null : "lamp";
    else if (inventoryX >= 285 && inventoryX <= 525) world.selected = "wrench";
    else if (inventoryX >= 530 && inventoryX <= 770) world.selected = world.keyFound ? "key" : world.match ? "match" : null;
    else if (inventoryX >= 770 && inventoryX <= 1010) world.selected = world.keyFound && world.match ? "key" : world.keyFound ? "key" : world.match ? "match" : null;
    audio.click(); announce(world.selected ? `${world.selected} dipilih.` : "Benda disimpan."); return;
  }
  const target = hitHotspot(point.x, point.y);
  if (target === "drawer" && world.drawerOpen && world.turmeric && !world.brewed) {
    world.brewed = true; world.customer = true; world.screen = "end";
    world.dialogue = "RATNA: Jamu pertama siap—dan ada pelanggan kecil menunggu!";
    audio.success(); announce(world.dialogue); return;
  }
  const previousLit = world.lit;
  clickHotspot(world, target);
  if (world.lit && !previousLit) audio.success();
  else if (target === "generator" && !world.lit) audio.sputter();
  else audio.click();
  announce(world.dialogue);
  if (world.lit) audio.success();
}

export function gameState() {
  return { screen: world.screen, stage: world.stage, oil: world.oil, starterPulled: world.starterPulled, match: world.match, lit: world.lit, drawerOpen: world.drawerOpen, keyFound: world.keyFound, turmeric: world.turmeric, brewed: world.brewed, customer: world.customer, dartoRemembers: world.dartoRemembers, dialogue: world.dialogue };
}

createInput(canvas, world, chooseClick);

if (shot) {
  stageShot(shot, world);
  renderer.draw(world);
  requestAnimationFrame(() => { renderer.draw(world); window.__shotReady = true; });
} else {
  world.screen = "start";
  let previous = performance.now();
  function frame(now) {
    const dt = Math.min(.05, Math.max(0, (now - previous) / 1000)); previous = now;
    if (world.screen === "play") world.elapsed += dt;
    if (world.hover === "generator" && world.screen === "play") canvas.style.cursor = "pointer";
    if (world.lit && world.customer && world.brewed) {
      world.screen = "end";
    }
    renderer.draw(world); requestAnimationFrame(frame);
  }
  announce("Warung Terakhir di Ujung Senja. Klik Mulai.");
  requestAnimationFrame(frame);
}
