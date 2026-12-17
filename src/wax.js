const TILE = 180;

function diamond(ctx, cx, cy, r) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r, cy);
  ctx.closePath();
}

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

const painters = {
  indigo(ctx) {
    ctx.fillStyle = "#1a2b86";
    ctx.fillRect(0, 0, TILE, TILE);
    ctx.fillStyle = "#ffb000";
    diamond(ctx, 90, 90, 68);
    ctx.fill();
    ctx.fillStyle = "#1a2b86";
    diamond(ctx, 90, 90, 40);
    ctx.fill();
    ctx.fillStyle = "#f4efe6";
    diamond(ctx, 90, 90, 16);
    ctx.fill();
    ctx.fillStyle = "#0d7a4e";
    for (const [x, y] of [
      [28, 28],
      [152, 28],
      [28, 152],
      [152, 152],
    ]) {
      circle(ctx, x, y, 7);
      ctx.fill();
    }
    ctx.fillStyle = "#f4efe6";
    for (const [x, y] of [
      [90, 28],
      [28, 90],
      [152, 90],
      [90, 152],
    ]) {
      circle(ctx, x, y, 3.5);
      ctx.fill();
    }
  },
  saffron(ctx) {
    ctx.fillStyle = "#ffb000";
    ctx.fillRect(0, 0, TILE, TILE);
    ctx.fillStyle = "#1a2b86";
    ctx.fillRect(0, 0, 14, TILE);
    ctx.fillRect(92, 0, 5, TILE);
    ctx.fillStyle = "#ff4b3e";
    ctx.fillRect(28, 34, 48, 10);
    ctx.fillRect(112, 108, 52, 10);
    ctx.fillStyle = "#0b0a0e";
    for (let y = 18; y < TILE; y += 36) {
      for (let x = 32; x < TILE; x += 36) {
        circle(ctx, x, y, 4);
        ctx.fill();
      }
    }
    ctx.fillStyle = "#f4efe6";
    for (let y = 36; y < TILE; y += 36) {
      for (let x = 50; x < TILE; x += 36) {
        circle(ctx, x, y, 2.4);
        ctx.fill();
      }
    }
  },
  emerald(ctx) {
    ctx.fillStyle = "#0d7a4e";
    ctx.fillRect(0, 0, TILE, TILE);
    const rosette = (cx, cy, scale) => {
      ctx.fillStyle = "#f4efe6";
      circle(ctx, cx, cy, 14 * scale);
      ctx.fill();
      ctx.fillStyle = "#0d7a4e";
      circle(ctx, cx, cy, 7 * scale);
      ctx.fill();
      ctx.fillStyle = "#ffb000";
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        circle(ctx, cx + Math.cos(a) * 26 * scale, cy + Math.sin(a) * 26 * scale, 3.3 * scale);
        ctx.fill();
      }
      ctx.fillStyle = "#ff4b3e";
      circle(ctx, cx, cy, 3.2 * scale);
      ctx.fill();
    };
    rosette(90, 90, 1);
    rosette(0, 0, 0.72);
    rosette(TILE, 0, 0.72);
    rosette(0, TILE, 0.72);
    rosette(TILE, TILE, 0.72);
  },
  coral(ctx) {
    ctx.fillStyle = "#ff4b3e";
    ctx.fillRect(0, 0, TILE, TILE);
    for (let y = 0; y <= TILE; y += 45) {
      for (let x = 0; x <= TILE; x += 45) {
        const alt = (x / 45 + y / 45) % 2 === 0;
        ctx.fillStyle = alt ? "#10163f" : "#f4efe6";
        diamond(ctx, x, y, 16);
        ctx.fill();
      }
    }
    ctx.fillStyle = "#ffb000";
    for (let y = 22.5; y < TILE; y += 45) {
      for (let x = 22.5; x < TILE; x += 45) {
        ctx.fillRect(x - 3, y - 3, 6, 6);
      }
    }
  },
  magenta(ctx) {
    ctx.fillStyle = "#c21762";
    ctx.fillRect(0, 0, TILE, TILE);
    const ring = (r, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      diamond(ctx, 90, 90, r);
      ctx.stroke();
    };
    ring(74, "#f4efe6", 6);
    ring(48, "#ffb000", 5);
    ring(24, "#10163f", 8);
    ctx.fillStyle = "#f4efe6";
    circle(ctx, 90, 90, 6);
    ctx.fill();
    ctx.fillStyle = "#10163f";
    for (const [x, y] of [
      [18, 18],
      [162, 18],
      [18, 162],
      [162, 162],
    ]) {
      diamond(ctx, x, y, 8);
      ctx.fill();
    }
  },
  chrome(ctx) {
    ctx.fillStyle = "#12101a";
    ctx.fillRect(0, 0, TILE, TILE);
    ctx.strokeStyle = "rgba(244, 239, 230, 0.28)";
    ctx.lineWidth = 1;
    for (let i = -TILE; i < TILE * 2; i += 18) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + TILE, TILE);
      ctx.stroke();
    }
    const rings = ["#f4c6d8", "#d9f4ec", "#f3e2a8", "#e7e9f6"];
    rings.forEach((color, i) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      circle(ctx, 90, 90, 18 + i * 12);
      ctx.stroke();
    });
    ctx.fillStyle = "#0d7a4e";
    for (const [x, y] of [
      [90, 14],
      [90, 166],
      [14, 90],
      [166, 90],
    ]) {
      diamond(ctx, x, y, 6);
      ctx.fill();
    }
  },
};

const cache = new Map();

function renderWax(kind) {
  if (cache.has(kind)) return cache.get(kind);
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = TILE * scale;
  canvas.height = TILE * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  (painters[kind] || painters.indigo)(ctx);
  const url = canvas.toDataURL("image/png");
  cache.set(kind, url);
  return url;
}

export function mountWax(root = document) {
  root.querySelectorAll("[data-wax]").forEach((el) => {
    const kind = el.dataset.wax || "indigo";
    el.style.backgroundImage = `url("${renderWax(kind)}")`;
  });
}
