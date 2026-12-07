export function createWorld() {
  return {
    screen: "start", stage: 0, oil: false, starterPulled: false, match: false, lit: false,
    drawerOpen: false, keyFound: false, turmeric: false, brewed: false, customer: false, selected: null,
    hover: null, dialogue: "PAK DARTO: Korek itu buat sate saya, Nduk. Generator kamu kan sudah mati dari Lebaran.",
    elapsed: 0, seed: 1, previousLit: false, dartoRemembers: false
  };
}

export const HOTSPOTS = [
  { id: "generator", label: "GENERATOR TUA", x: 376, y: 438, w: 252, h: 145 },
  { id: "recipe", label: "BUKU RESEP NENEK", x: 648, y: 350, w: 170, h: 100 },
  { id: "drawer", label: "LACI BUMBU", x: 658, y: 446, w: 205, h: 120 },
  { id: "mortar", label: "LUMPANG BATU", x: 818, y: 386, w: 116, h: 86 },
  { id: "darto", label: "PAK DARTO", x: 1000, y: 282, w: 170, h: 300 },
  { id: "ratna", label: "RATNA", x: 262, y: 300, w: 145, h: 322 }
];

export function hitHotspot(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const spot = HOTSPOTS[i];
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot.id;
  }
  return null;
}

export function resetWorld(world) {
  const fresh = createWorld();
  Object.assign(world, fresh);
  return world;
}
