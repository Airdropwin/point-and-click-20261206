import { speak, talkToDarto } from "./dialogue.js";

export function useItem(world, item, target) {
  if (item === "lamp" && target === "generator") {
    if (world.oil) return speak(world, "RATNA", "Lampunya sudah kering; oli sudah masuk ke mesin.");
    world.oil = true; world.stage = Math.max(world.stage, 1); world.selected = null;
    return speak(world, "RATNA", "Oli lampu terakhir. Nenek pasti tak keberatan.");
  }
  if (item === "match" && target === "generator") {
    if (!world.oil) return speak(world, "RATNA", "Mesin ini butuh oli sebelum dinyalakan.");
    if (!world.starterPulled) return speak(world, "RATNA", "Tarik tali starter dulu, biar mesinnya siap.");
    world.lit = true; world.screen = "play"; world.stage = Math.max(world.stage, 4); world.selected = null;
    return speak(world, "RATNA", "Hidup! Lampu warung Nenek kembali menyala!");
  }
  if (item === "key" && target === "drawer") {
    world.drawerOpen = true; world.selected = null; world.stage = Math.max(world.stage, 5);
    return speak(world, "RATNA", "Kunci kecilnya pas! Laci bumbu sekarang terbuka.");
  }
  if (item === "wrench" && target === "drawer") {
    if (!world.drawerOpen) return speak(world, "RATNA", "Kunci ini terlalu besar. Resep Nenek pasti punya petunjuk.");
    return speak(world, "RATNA", "Lacinya sudah terbuka.");
  }
  if (item === "wrench" && target === "generator") return speak(world, "RATNA", "Bautnya masih kuat. Yang dibutuhkan oli dan api.");
  return speak(world, "RATNA", "Tak cocok di situ. Coba amati benda itu lebih dekat.");
}

export function inspectHotspot(world, target) {
  if (target === "generator") {
    if (!world.oil) return speak(world, "RATNA", "Generator tua ini kering. Tuangkan isi lampu minyak sebelum menarik talinya.");
    if (!world.starterPulled) return speak(world, "RATNA", "Ada oli sekarang. Tarik tali starter—tapi masih perlu percikan api.");
    return speak(world, "RATNA", world.lit ? "Mesin bergetar hangat di bawah meja." : "Mesin siap; percikan kecil saja akan menyalakannya.");
  }
  if (target === "recipe") return speak(world, "RATNA", "Catatan Nenek: 'Kunci tidur di bawah lumpang. Kunyit untuk jamu pertama.'");
  if (target === "mortar") {
    if (!world.drawerOpen) {
      if (!world.keyFound) { world.keyFound = true; world.stage = Math.max(world.stage, 4); return speak(world, "RATNA", "Kunci kecil di bawah lumpang! Pas sekali untuk laci bumbu."); }
      return speak(world, "RATNA", "Di bawah lumpang, kunci kecil itu sudah kuambil.");
    }
    return speak(world, "RATNA", "Batu lumpang masih hangat terkena senja.");
  }
  if (target === "drawer") {
    if (!world.drawerOpen) return speak(world, "RATNA", "Laci bumbu terkunci. Ada lubang kunci kecil di sampingnya.");
    if (!world.turmeric) { world.turmeric = true; return speak(world, "RATNA", "Kunyit Nenek! Warnanya masih keemasan."); }
    if (!world.brewed) { world.brewed = true; world.customer = true; world.screen = "end"; return speak(world, "RATNA", "Jamu pertama siap—dan ada pelanggan kecil menunggu!"); }
    return speak(world, "RATNA", "Aroma kunyit memenuhi gang pasar.");
  }
  if (target === "darto") { talkToDarto(world); return world.dialogue; }
  if (target === "ratna") return speak(world, "RATNA", "Sepuluh menit, Nek. Aku akan nyalakan warungmu.");
}

export function clickHotspot(world, target) {
  if (!target) return;
  if (world.screen === "start" || world.screen === "end") return;
  if (world.selected) {
    const item = world.selected;
    if (item === "wrench" && target === "mortar") {
      world.selected = null;
      return speak(world, "RATNA", "Kunci Inggris terlalu besar. Ambil kunci kecil di bawah lumpang.");
    }
    if (item === "match" && target === "generator") return useItem(world, item, target);
    if (item === "lamp" && target === "generator") return useItem(world, item, target);
    if (target === "generator" || target === "drawer") return useItem(world, item, target);
    world.selected = null;
  }
  if (target === "generator" && world.oil && !world.starterPulled) {
    world.starterPulled = true; world.stage = Math.max(world.stage, 2);
    return speak(world, "RATNA", "Cekrek! Ada percikan, tapi mesin masih butuh api.");
  }
  if (target === "darto") { talkToDarto(world); return world.dialogue; }
  inspectHotspot(world, target);
}
