export function drawInventory(ctx, world) {
  const top = 630;
  ctx.fillStyle = "#121b28";
  ctx.fillRect(0, top, 1280, 90);
  ctx.fillStyle = "#c28a42";
  ctx.fillRect(24, top + 10, 1232, 4);
  drawItem(ctx, 54, top + 20, "LAMPU MINYAK", world.oil ? "empty" : "lamp", world.selected === "lamp");
  drawItem(ctx, 296, top + 20, "KUNCI INGGRIS", "wrench", world.selected === "wrench");
  if (world.keyFound) drawItem(ctx, 538, top + 20, "KUNCI LACI", "key", world.selected === "key");
  if (world.match) drawItem(ctx, world.keyFound ? 780 : 538, top + 20, "KOREK API", "match", world.selected === "match");
  if (world.turmeric) drawItem(ctx, 1020, top + 20, "KUNYIT", "root", false);
}

function drawItem(ctx, x, y, label, kind, selected) {
  ctx.fillStyle = selected ? "#f7c967" : "#293749";
  ctx.beginPath(); ctx.roundRect(x, y, 218, 50, 13); ctx.fill();
  ctx.strokeStyle = selected ? "#fff0bd" : "#80633d"; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.translate(x + 25, y + 25);
  if (kind === "lamp" || kind === "empty") {
    ctx.fillStyle = "#d7a947"; ctx.beginPath(); ctx.ellipse(0, 1, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#243143"; ctx.fillRect(-5, -17, 10, 5);
    if (kind === "lamp") { ctx.fillStyle = "#ffe59a"; ctx.beginPath(); ctx.ellipse(0, 0, 5, 9, 0, 0, Math.PI * 2); ctx.fill(); }
  } else if (kind === "wrench") {
    ctx.strokeStyle = "#bdc2bd"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-9, 12); ctx.lineTo(8, -8); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(10, -10, 8, .4, 5.7); ctx.stroke();
  } else if (kind === "match") {
    ctx.strokeStyle = "#e9c17b"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(4, 10); ctx.lineTo(-4, -8); ctx.stroke();
    ctx.fillStyle = "#ef7955"; ctx.beginPath(); ctx.arc(-5, -10, 5, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "key") {
    ctx.fillStyle = "#b8a477"; ctx.beginPath(); ctx.arc(-5, -4, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(0, -2, 15, 5); ctx.fillRect(10, 2, 4, 7);
  } else {
    ctx.fillStyle = "#dca943"; ctx.beginPath(); ctx.ellipse(0, 0, 6, 16, .3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = selected ? "#2d2b27" : "#fff0cb"; ctx.font = "bold 18px Georgia"; ctx.textBaseline = "middle"; ctx.fillText(label, x + 50, y + 25);
}
