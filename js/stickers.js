const cache = new Map();

function round(ctx, path) {
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(70,35,20,.28)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#fffdf8";
  path();
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.lineWidth = 7;
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  path();
  ctx.stroke();
  ctx.restore();
}

function heartPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.36);
  ctx.bezierCurveTo(-s * 0.1, s * 0.12, -s * 0.48, s * 0.06, -s * 0.48, -s * 0.16);
  ctx.bezierCurveTo(-s * 0.48, -s * 0.4, -s * 0.18, -s * 0.46, 0, -s * 0.2);
  ctx.bezierCurveTo(s * 0.18, -s * 0.46, s * 0.48, -s * 0.4, s * 0.48, -s * 0.16);
  ctx.bezierCurveTo(s * 0.48, s * 0.06, s * 0.1, s * 0.12, 0, s * 0.36);
  ctx.closePath();
}

function starPath(ctx, s) {
  const points = 5;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? s * 0.5 : s * 0.21;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function petalFlower(ctx, s, petals, petalColor, centerColor, options = {}) {
  const { petalLen = 0.5, petalWid = 0.24, rotate = 0, outline = true } = options;
  const draw = () => {
    ctx.beginPath();
    for (let i = 0; i < petals; i++) {
      const a = rotate + (i * Math.PI * 2) / petals;
      ctx.save();
      ctx.rotate(a);
      ctx.ellipse(0, -s * petalLen * 0.52, s * petalWid, s * petalLen * 0.5, 0, 0, Math.PI * 2);
      ctx.restore();
    }
  };
  if (outline) {
    ctx.save();
    ctx.shadowColor = "rgba(60,40,20,.24)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;
    ctx.lineWidth = 15;
    ctx.strokeStyle = "#fffdf8";
    draw();
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  draw();
  ctx.fillStyle = petalColor;
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.15, 0, Math.PI * 2);
  ctx.fillStyle = centerColor;
  ctx.fill();
}

export function drawSticker(ctx, key, size = 256) {
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);
  const s = size * 0.78;

  if (key === "heart") {
    const grad = ctx.createLinearGradient(-s * 0.3, -s * 0.3, s * 0.35, s * 0.4);
    grad.addColorStop(0, "#ff7fa6");
    grad.addColorStop(0.55, "#f23f72");
    grad.addColorStop(1, "#c91f51");
    round(ctx, () => heartPath(ctx, s));
    ctx.beginPath();
    heartPath(ctx, s);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-s * 0.19, -s * 0.19, s * 0.08, s * 0.045, -0.7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,.65)";
    ctx.fill();
  } else if (key === "star") {
    const grad = ctx.createLinearGradient(0, -s * 0.5, 0, s * 0.5);
    grad.addColorStop(0, "#ffe58a");
    grad.addColorStop(0.55, "#f7c53d");
    grad.addColorStop(1, "#e3a31e");
    round(ctx, () => starPath(ctx, s));
    ctx.beginPath();
    starPath(ctx, s);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-s * 0.09, -s * 0.28);
    ctx.lineTo(s * 0.06, -s * 0.05);
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = s * 0.035;
    ctx.stroke();
  } else if (key === "strawberry") {
    round(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.48);
      ctx.bezierCurveTo(-s * 0.38, s * 0.22, -s * 0.42, -s * 0.18, -s * 0.12, -s * 0.28);
      ctx.bezierCurveTo(-s * 0.04, -s * 0.32, s * 0.04, -s * 0.32, s * 0.12, -s * 0.28);
      ctx.bezierCurveTo(s * 0.42, -s * 0.18, s * 0.38, s * 0.22, 0, s * 0.48);
      ctx.closePath();
    });
    const grad = ctx.createLinearGradient(0, -s * 0.3, 0, s * 0.5);
    grad.addColorStop(0, "#ff6b78");
    grad.addColorStop(1, "#cf2338");
    ctx.beginPath();
    ctx.moveTo(0, s * 0.48);
    ctx.bezierCurveTo(-s * 0.38, s * 0.22, -s * 0.42, -s * 0.18, -s * 0.12, -s * 0.28);
    ctx.bezierCurveTo(-s * 0.04, -s * 0.32, s * 0.04, -s * 0.32, s * 0.12, -s * 0.28);
    ctx.bezierCurveTo(s * 0.42, -s * 0.18, s * 0.38, s * 0.22, 0, s * 0.48);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    for (let i = 0; i < 10; i++) {
      const a = (i * 2.399) % (Math.PI * 2);
      const r = s * (0.1 + ((i * 37) % 20) / 100);
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * r, Math.sin(a) * r * 0.8 + s * 0.05, s * 0.014, s * 0.026, a, 0, Math.PI * 2);
      ctx.fillStyle = "#ffe9a6";
      ctx.fill();
    }
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5 - Math.PI / 2);
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.28, s * 0.1, s * 0.055, 0.5, 0, Math.PI * 2);
      ctx.fillStyle = "#4d9a45";
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, -s * 0.3, s * 0.045, 0, Math.PI * 2);
    ctx.fillStyle = "#3d7f38";
    ctx.fill();
  } else if (key === "cherries") {
    round(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(-s * 0.16, -s * 0.02);
      ctx.bezierCurveTo(-s * 0.06, -s * 0.3, s * 0.1, -s * 0.42, s * 0.22, -s * 0.44);
      ctx.moveTo(s * 0.18, s * 0.02);
      ctx.bezierCurveTo(s * 0.16, -s * 0.22, s * 0.22, -s * 0.38, s * 0.3, -s * 0.44);
      ctx.strokeStyle = "#5d8a3a";
      ctx.lineWidth = s * 0.035;
      ctx.stroke();
    });
    for (const [cx, cy, r] of [[-s * 0.17, s * 0.16, s * 0.22], [s * 0.2, s * 0.2, s * 0.22]]) {
      const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.2, cx, cy, r);
      grad.addColorStop(0, "#ff7b86");
      grad.addColorStop(1, "#c51f36");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "#fffdf8";
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.32, cy - r * 0.36, r * 0.18, r * 0.1, -0.7, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,.6)";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(s * 0.3, -s * 0.34, s * 0.11, s * 0.05, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#5d9a43";
    ctx.fill();
  } else if (key === "seal") {
    ctx.save();
    ctx.shadowColor = "rgba(60,40,20,.22)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    const petals = 14;
    for (let i = 0; i < petals; i++) {
      const a = (i * Math.PI * 2) / petals;
      const r = i % 2 === 0 ? s * 0.48 : s * 0.43;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "#fffdf8";
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = "#f6b7c8";
    ctx.fill();
    petalFlower(ctx, s * 0.72, 5, "#fff8ef", "#e8a93a", { petalLen: 0.5, petalWid: 0.2 });
  } else if (key === "forget-me-not") {
    petalFlower(ctx, s, 5, "#7cb7ee", "#f6cf4a", { petalLen: 0.56, petalWid: 0.24, rotate: -Math.PI / 2 });
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.06, 0, Math.PI * 2);
    ctx.fillStyle = "#e8a93a";
    ctx.fill();
  } else if (key === "plumeria") {
    petalFlower(ctx, s, 5, "#fffdf6", "#f6c84a", { petalLen: 0.6, petalWid: 0.22, rotate: -Math.PI / 2 });
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.07, 0, Math.PI * 2);
    ctx.fillStyle = "#e9a52e";
    ctx.fill();
  }
  ctx.restore();
}

export function stickerCanvas(key, size = 256) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  drawSticker(c.getContext("2d"), key, size);
  return c;
}

export function stickerDataURL(key) {
  if (key === "none") return "";
  const id = `${key}-${256}`;
  if (!cache.has(id)) cache.set(id, stickerCanvas(key, 256).toDataURL("image/png"));
  return cache.get(id);
}
