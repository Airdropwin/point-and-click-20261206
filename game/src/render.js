import { HEIGHT, PALETTE, TITLE, WIDTH } from "./config.js";
import { HOTSPOTS } from "./world.js";
import { drawInventory } from "./inventory.js";

export function createRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = WIDTH * pixelRatio; canvas.height = HEIGHT * pixelRatio;
  ctx.scale(pixelRatio, pixelRatio);
  return { draw(world) {
    paintScene(ctx, world);
    if (world.screen === "start") paintTitle(ctx);
    else if (world.screen === "end") paintEnd(ctx, world);
    paintDialogue(ctx, world);
    drawInventory(ctx, world);
  } };
}

function paintScene(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, 490);
  sky.addColorStop(0, "#344d73"); sky.addColorStop(.48, "#ed956c"); sky.addColorStop(1, "#ffd08a");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "#f7bf75"; ctx.beginPath(); ctx.arc(1040, 136, 72, 0, Math.PI * 2); ctx.fill();
  paintCloud(ctx, 164, 118, 1); paintCloud(ctx, 848, 190, .75);
  paintDistantMarket(ctx);
  paintGround(ctx);
  paintAwning(ctx);
  paintLights(ctx, world.lit);
  paintCounter(ctx, world);
  paintStall(ctx);
  paintGenerator(ctx, world);
  paintRatna(ctx);
  paintSatayCart(ctx);
  paintDarto(ctx);
  paintCustomer(ctx, world);
  paintHotspots(ctx, world);
  paintHeader(ctx, world);
  if (world.screen === "play" && world.lit) paintWarmGlow(ctx);
}

function paintCloud(ctx, x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.fillStyle = "rgba(255,211,173,.22)";
  ctx.beginPath(); ctx.ellipse(0, 0, 80, 18, 0, 0, Math.PI * 2); ctx.ellipse(20, -8, 38, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

function paintDistantMarket(ctx) {
  ctx.fillStyle = "#435064"; ctx.beginPath(); ctx.moveTo(0, 346); ctx.lineTo(0, 276); ctx.lineTo(125, 224); ctx.lineTo(255, 278); ctx.lineTo(255, 346); ctx.fill();
  ctx.fillStyle = "#3a4658"; ctx.beginPath(); ctx.moveTo(829, 340); ctx.lineTo(829, 255); ctx.lineTo(966, 206); ctx.lineTo(1111, 261); ctx.lineTo(1111, 340); ctx.fill();
  for (let i = 0; i < 7; i += 1) { ctx.fillStyle = i % 2 ? "#f4bb65" : "#f08f64"; ctx.fillRect(28 + i * 151, 318 + (i % 2) * 13, 60, 35); ctx.fillStyle = "#ffe5ac"; ctx.fillRect(36 + i * 151, 326 + (i % 2) * 13, 44, 24); }
  ctx.strokeStyle = "rgba(255,228,181,.58)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 249); ctx.quadraticCurveTo(590, 288, 1280, 228); ctx.stroke();
  for (let i = 0; i < 11; i += 1) { const x = 40 + i * 120; const y = 249 - Math.sin(i / 10 * Math.PI) * 18; ctx.fillStyle = i % 2 ? "#ffd36f" : "#fff1be"; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill(); }
}

function paintGround(ctx) {
  const g = ctx.createLinearGradient(0, 380, 0, 640); g.addColorStop(0, "#705249"); g.addColorStop(1, "#332f3c"); ctx.fillStyle = g; ctx.fillRect(0, 365, WIDTH, 265);
  ctx.fillStyle = "rgba(255,197,118,.13)"; ctx.beginPath(); ctx.ellipse(643, 504, 472, 90, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 13; i += 1) { ctx.strokeStyle = "rgba(255,224,186,.09)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(i * 105 - 20, 394); ctx.lineTo(i * 105 - 91, 625); ctx.stroke(); }
}

function paintAwning(ctx) {
  ctx.fillStyle = "#49373d"; ctx.fillRect(158, 267, 814, 26);
  ctx.fillStyle = "#983f48"; ctx.beginPath(); ctx.moveTo(144, 288); ctx.lineTo(989, 288); ctx.lineTo(949, 370); ctx.lineTo(180, 370); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 9; i += 1) { ctx.fillStyle = i % 2 ? "#e27559" : "#f0b45e"; ctx.beginPath(); ctx.moveTo(150 + i * 94, 287); ctx.lineTo(244 + i * 94, 287); ctx.lineTo(230 + i * 94, 363); ctx.lineTo(169 + i * 94, 363); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = "#f8deb2"; ctx.font = "bold 23px Georgia"; ctx.textAlign = "center"; ctx.fillText("JAMU MBAH SARI", 566, 338); ctx.textAlign = "left";
  ctx.fillStyle = "#573b36"; ctx.fillRect(173, 355, 18, 245); ctx.fillRect(938, 355, 18, 245);
}

function paintLights(ctx, on) {
  for (const x of [298, 461, 625, 789, 904]) {
    ctx.strokeStyle = "#3c3440"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 290); ctx.lineTo(x, 365); ctx.stroke();
    if (on) { ctx.fillStyle = "rgba(255,207,107,.2)"; ctx.beginPath(); ctx.arc(x, 374, 57, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = on ? "#ffe190" : "#71615b"; ctx.beginPath(); ctx.moveTo(x - 17, 362); ctx.lineTo(x + 17, 362); ctx.lineTo(x + 11, 379); ctx.lineTo(x - 11, 379); ctx.closePath(); ctx.fill();
    ctx.fillStyle = on ? "#fff0b1" : "#343440"; ctx.beginPath(); ctx.arc(x, 381, 5, 0, Math.PI * 2); ctx.fill();
  }
}

function paintCounter(ctx, world) {
  ctx.fillStyle = "#533b34"; ctx.fillRect(445, 392, 421, 147);
  ctx.fillStyle = "#815942"; ctx.fillRect(418, 383, 476, 26);
  ctx.fillStyle = "#a97a4d"; ctx.fillRect(435, 406, 442, 13);
  ctx.fillStyle = "#372f36"; ctx.fillRect(459, 440, 391, 97);
  for (let i = 0; i < 8; i += 1) {
    const x = 482 + i * 45; const h = [49, 60, 54, 65, 48, 58, 67, 53][i];
    const color = ["#a7b87d","#ce8652","#d8b870","#789d85"][i % 4];
    ctx.fillStyle = color; ctx.fillRect(x, 430 - h + 8, 30, h);
    ctx.fillStyle = "rgba(255,239,197,.43)"; ctx.fillRect(x + 5, 435 - h + 8, 5, h - 12);
    ctx.fillStyle = "#e7d2a2"; ctx.fillRect(x + 3, 429 - h + 8, 24, 8);
  }
  ctx.fillStyle = "#f3d193"; ctx.font = "bold 19px Georgia"; ctx.fillText(world.lit ? "KUNYIT • JAHE • TEMULAWAK" : "RESEP MBAH SARI", 476, 526);
  ctx.fillStyle = "#d6c29f"; ctx.fillRect(664, 353, 140, 25); ctx.fillStyle = "#7b4938"; ctx.fillRect(665, 356, 67, 18); ctx.fillStyle = "#49604c"; ctx.fillRect(735, 356, 66, 18);
  ctx.fillStyle = "#f4d7a8"; ctx.font = "bold 15px Georgia"; ctx.fillText("RESEP", 672, 370);
}

function paintStall(ctx) {
  ctx.fillStyle = "#402f34"; ctx.fillRect(191, 380, 220, 191);
  ctx.fillStyle = "#a35e48"; ctx.fillRect(204, 391, 192, 15);
  ctx.fillStyle = "#e6ba78"; ctx.font = "bold 18px Georgia"; ctx.fillText("WARUNG JAMU", 215, 437);
  ctx.fillStyle = "#573b37"; ctx.fillRect(205, 466, 193, 10); ctx.fillRect(205, 520, 193, 10);
  ctx.fillStyle = "#332f39"; ctx.fillRect(215, 477, 176, 41); ctx.fillRect(215, 531, 176, 35);
  ctx.fillStyle = "#dea45d"; ctx.beginPath(); ctx.arc(297, 491, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e6c994"; ctx.font = "bold 15px Georgia"; ctx.fillText("lampu padam", 236, 551);
}

function paintGenerator(ctx, world) {
  ctx.fillStyle = "rgba(15,20,29,.38)"; ctx.beginPath(); ctx.ellipse(504, 578, 139, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = world.lit ? "#54656b" : "#414951"; ctx.beginPath(); ctx.roundRect(397, 469, 208, 101, 18); ctx.fill();
  ctx.fillStyle = "#77817c"; ctx.fillRect(413, 461, 117, 20); ctx.fillStyle = "#29343b"; ctx.fillRect(422, 496, 84, 46);
  ctx.strokeStyle = "#bbc0a4"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(463, 519, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#b9a56d"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(532, 476); ctx.quadraticCurveTo(577, 475, 565, 516); ctx.stroke();
  ctx.fillStyle = world.oil ? "#be9c57" : "#c85d4c"; ctx.fillRect(538, 532, 47, 20);
  ctx.fillStyle = "#f2d5a1"; ctx.font = "bold 15px Georgia"; ctx.fillText(world.lit ? "MESIN HIDUP" : world.oil ? "SIAP MENYALA" : "OLI KERING", 416, 563);
  if (world.lit) { ctx.fillStyle = "#ffe88f"; ctx.shadowColor = "#ffd56d"; ctx.shadowBlur = 24; ctx.beginPath(); ctx.arc(564, 481, 12, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; }
}

function paintRatna(ctx) {
  ctx.fillStyle = "rgba(15,18,26,.4)"; ctx.beginPath(); ctx.ellipse(327, 614, 88, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#5b3943"; ctx.beginPath(); ctx.moveTo(287, 434); ctx.lineTo(367, 434); ctx.lineTo(400, 605); ctx.lineTo(253, 605); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#d78760"; ctx.beginPath(); ctx.moveTo(302, 450); ctx.lineTo(352, 450); ctx.lineTo(344, 536); ctx.lineTo(309, 536); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ebbb91"; ctx.fillRect(302, 492, 18, 79); ctx.fillRect(354, 492, 18, 79);
  ctx.fillStyle = "#dda47d"; ctx.beginPath(); ctx.ellipse(336, 390, 42, 51, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#34252e"; ctx.beginPath(); ctx.arc(336, 370, 43, Math.PI, Math.PI * 2); ctx.lineTo(376, 414); ctx.lineTo(356, 401); ctx.lineTo(344, 417); ctx.lineTo(296, 410); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#221f2a"; ctx.beginPath(); ctx.arc(365, 355, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#3b2631"; ctx.fillRect(300, 437, 74, 10);
  ctx.fillStyle = "#f4d28d"; ctx.fillRect(323, 380, 6, 4); ctx.fillRect(350, 380, 6, 4);
  ctx.strokeStyle = "#8a4e47"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(340, 401, 11, .3, 2.3); ctx.stroke();
  ctx.fillStyle = "#e7ba72"; ctx.font = "bold 20px Georgia"; ctx.fillText("RATNA", 289, 619);
}

function paintSatayCart(ctx) {
  ctx.fillStyle = "#50373b"; ctx.fillRect(936, 399, 240, 158);
  ctx.fillStyle = "#ab6349"; ctx.fillRect(928, 386, 258, 18);
  ctx.fillStyle = "#dc9c59"; ctx.beginPath(); ctx.moveTo(928, 386); ctx.lineTo(970, 325); ctx.lineTo(1146, 325); ctx.lineTo(1186, 386); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f0c27e"; ctx.font = "bold 20px Georgia"; ctx.fillText("SATE PAK DARTO", 954, 425);
  ctx.fillStyle = "#272a32"; ctx.fillRect(954, 446, 206, 81);
  ctx.strokeStyle = "#d3a05a"; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i += 1) { const x = 971 + i * 31; ctx.beginPath(); ctx.moveTo(x, 463); ctx.lineTo(x + 12, 513); ctx.stroke(); ctx.fillStyle = i % 2 ? "#d86c4c" : "#c98a4c"; ctx.beginPath(); ctx.arc(x + 6, 482, 6, 0, Math.PI * 2); ctx.fill(); }
}

function paintDarto(ctx) {
  ctx.fillStyle = "#53675e"; ctx.beginPath(); ctx.moveTo(1008, 463); ctx.lineTo(1030, 391); ctx.lineTo(1112, 391); ctx.lineTo(1142, 463); ctx.lineTo(1131, 567); ctx.lineTo(1007, 567); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#d6a37b"; ctx.beginPath(); ctx.ellipse(1070, 358, 40, 47, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#293239"; ctx.beginPath(); ctx.arc(1070, 348, 42, Math.PI, Math.PI * 2); ctx.lineTo(1110, 367); ctx.lineTo(1032, 367); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#6f3f36"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(1055, 374); ctx.quadraticCurveTo(1072, 385, 1091, 374); ctx.stroke();
  ctx.fillStyle = "#f3d197"; ctx.font = "bold 19px Georgia"; ctx.fillText("PAK DARTO", 1017, 590);
}

function paintCustomer(ctx, world) {
  if (!world.customer) return;
  ctx.fillStyle = "#e8c07e"; ctx.beginPath(); ctx.ellipse(744, 584, 24, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4a6686"; ctx.beginPath(); ctx.moveTo(714, 626); ctx.lineTo(720, 595); ctx.lineTo(769, 595); ctx.lineTo(778, 626); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff0bc"; ctx.font = "bold 19px Georgia"; ctx.fillText("PELANGGAN PERTAMA", 658, 615);
}

function paintHotspots(ctx, world) {
  for (const spot of HOTSPOTS) {
    if (world.hover !== spot.id) continue;
    ctx.save(); ctx.strokeStyle = "#ffdd78"; ctx.lineWidth = 4; ctx.shadowColor = "#ffd363"; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.roundRect(spot.x, spot.y, spot.w, spot.h, 16); ctx.stroke(); ctx.shadowBlur = 0;
    const labelWidth = ctx.measureText(spot.label).width + 34; const lx = Math.max(12, Math.min(WIDTH - labelWidth - 12, spot.x + spot.w / 2 - labelWidth / 2));
    ctx.fillStyle = "#182333"; ctx.beginPath(); ctx.roundRect(lx, Math.max(255, spot.y - 40), labelWidth, 33, 10); ctx.fill();
    ctx.fillStyle = "#ffdf8a"; ctx.font = "bold 18px Georgia"; ctx.fillText(spot.label, lx + 17, Math.max(278, spot.y - 18)); ctx.restore();
  }
}

function paintHeader(ctx, world) {
  ctx.fillStyle = "rgba(24,31,45,.88)"; ctx.beginPath(); ctx.roundRect(28, 23, 378, 61, 14); ctx.fill();
  ctx.fillStyle = "#ffe5b0"; ctx.font = "bold 22px Georgia"; ctx.fillText("SENJA • PASAR BUKA 10 MENIT LAGI", 48, 61);
  ctx.fillStyle = world.lit ? "#ffd87a" : "#91a8b8"; ctx.font = "bold 18px Georgia"; ctx.fillText(world.lit ? "✦ WARUNG MENYALA" : "✦ UJUNG GANG PASAR MALAM", 853, 64);
}

function paintDialogue(ctx, world) {
  if (world.screen === "start") return;
  ctx.fillStyle = "rgba(20,28,41,.96)"; ctx.beginPath(); ctx.roundRect(22, 91, 1236, 69, 14); ctx.fill();
  ctx.strokeStyle = "#bd8b52"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#ffd478"; ctx.font = "bold 17px Georgia"; ctx.fillText("CERITA RATNA", 44, 116);
  ctx.fillStyle = "#fff3d5"; ctx.font = "22px Georgia";
  let line = world.dialogue;
  while (ctx.measureText(line).width > 1180 && line.length > 12) line = line.slice(0, -2) + "…";
  ctx.fillText(line, 44, 143);
}

function paintTitle(ctx) {
  ctx.fillStyle = "rgba(13,20,31,.72)"; ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "#1c2b40"; ctx.beginPath(); ctx.roundRect(175, 116, 930, 477, 27); ctx.fill();
  ctx.strokeStyle = "#e1ae5b"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#ffd78a"; ctx.textAlign = "center"; ctx.font = "bold 48px Georgia"; ctx.fillText(TITLE, 640, 200);
  ctx.fillStyle = "#f0d9aa"; ctx.font = "24px Georgia"; ctx.fillText("Petualangan tunjuk & klik di pasar malam", 640, 246);
  ctx.fillStyle = "#fff0cf"; ctx.font = "bold 25px Georgia"; ctx.fillText("NYALAKAN WARUNG SEBELUM PASAR BUKA", 640, 325);
  ctx.font = "22px Georgia"; ctx.fillText("Klik hotspot untuk mengamati. Klik benda di tas, lalu gunakan.", 640, 378);
  ctx.fillText("Buku resep memberi petunjuk; Pak Darto mengingat bantuanmu.", 640, 417);
  ctx.fillStyle = "#f0aa63"; ctx.beginPath(); ctx.roundRect(509, 476, 262, 73, 20); ctx.fill();
  ctx.fillStyle = "#332c35"; ctx.font = "bold 30px Georgia"; ctx.fillText("MULAI", 640, 523);
  ctx.textAlign = "left";
}

function paintEnd(ctx, world) {
  ctx.fillStyle = "rgba(14,21,31,.40)"; ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "#20384a"; ctx.beginPath(); ctx.roundRect(355, 127, 570, 365, 28); ctx.fill();
  ctx.strokeStyle = "#f2c66d"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#ffe19a"; ctx.textAlign = "center"; ctx.font = "bold 43px Georgia"; ctx.fillText("WARUNG MENYALA!", 640, 202);
  ctx.fillStyle = "#fff2ce"; ctx.font = "24px Georgia"; ctx.fillText("Pelanggan pertama datang sebelum pasar ramai.", 640, 263);
  ctx.fillText("Jamu kunyit Mbah Sari kembali menghangatkan gang.", 640, 301);
  ctx.fillStyle = "#f3b96e"; ctx.beginPath(); ctx.roundRect(512, 369, 256, 72, 18); ctx.fill();
  ctx.fillStyle = "#342b34"; ctx.font = "bold 25px Georgia"; ctx.fillText("MAIN LAGI", 640, 414);
  ctx.fillStyle = "#fff0c9"; ctx.font = "19px Georgia"; ctx.fillText(`Senja ke-${Math.max(1, Math.ceil(world.elapsed / 60))} • resep Nenek hidup lagi`, 640, 465);
  ctx.textAlign = "left";
}

function paintWarmGlow(ctx) {
  const glow = ctx.createRadialGradient(660, 391, 50, 660, 391, 520); glow.addColorStop(0, "rgba(255,204,103,.2)"); glow.addColorStop(1, "rgba(255,204,103,0)"); ctx.fillStyle = glow; ctx.fillRect(0, 260, WIDTH, 360);
}
