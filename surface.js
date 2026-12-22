// Project a twisted ribbon onto the cover, drawing distant segments first.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const tau = 2 * Math.PI;

function point(t, v) {
  const radius = 0.65 + v * Math.cos(1.5 * t);
  const x = radius * Math.cos(t);
  const y = radius * Math.sin(t);
  const z = v * Math.sin(1.5 * t) + 0.24 * Math.cos(2 * t);
  return [x, 0.56 * y + 0.83 * z, 0.83 * y - 0.56 * z];
}

function draw() {
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);
  ctx.translate(width * 0.48, height * 0.51);
  ctx.rotate(-0.51);
  const scale = Math.min(width * 0.44, height * 0.47);
  ctx.scale(scale, scale);
  const rows = Array.from({ length: 161 }, (_, i) =>
    Array.from({ length: 29 }, (_, j) => point(tau * i / 160, (j - 14) * 0.032))
  );
  const faces = [];
  for (let i = 0; i < rows.length - 1; i++) {
    for (let j = 0; j < rows[i].length - 1; j++) {
      const corners = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]];
      faces.push({ corners, depth: corners.reduce((sum, p) => sum + p[2], 0) / 4 });
    }
  }
  ctx.lineWidth = 0.8 / scale;
  for (const { corners, depth } of faces.sort((a, b) => a.depth - b.depth)) {
    ctx.beginPath();
    for (const [x, y] of corners) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = `hsl(225 100% ${89 + depth * 8}%)`;
    ctx.fill();
    ctx.strokeStyle = `hsla(228, 88%, 45%, ${0.53 + depth * 0.35})`;
    ctx.stroke();
  }
}

if (ctx) new ResizeObserver(draw).observe(canvas);
