export function stageShot(name, world) {
  world.seed = Number(new URLSearchParams(location.search).get("seed") || 1);
  world.elapsed = 47;
  if (name === "play") {
    world.screen = "play"; world.oil = true; world.starterPulled = true; world.stage = 2;
    world.dartoRemembers = false;
    world.dialogue = "RATNA: Cekrek! Ada percikan, tapi mesin masih butuh api.";
  } else if (name === "light") {
    world.screen = "play"; world.oil = true; world.starterPulled = true; world.match = true; world.lit = true; world.stage = 4;
    world.dartoRemembers = true;
    world.dialogue = "RATNA: Hidup! Lampu warung Nenek kembali menyala!";
  } else if (name === "end") {
    world.screen = "end"; world.oil = true; world.starterPulled = true; world.match = true; world.lit = true;
    world.drawerOpen = true; world.keyFound = true; world.turmeric = true; world.brewed = true; world.customer = true; world.stage = 6;
    world.dialogue = "RATNA: Jamu pertama siap—dan ada pelanggan kecil menunggu!";
  } else {
    world.screen = "start"; world.dialogue = "Senja hampir habis. Warung Nenek tak boleh padam malam ini.";
  }
  return world;
}
