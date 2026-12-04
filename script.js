const canvas = document.getElementById('globe');
const ctx = canvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let width = 0, height = 0, angle = 0, frameId;

function resize() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = rect.width; height = rect.height;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function draw() {
  ctx.clearRect(0, 0, width, height);
  const cx = width / 2, cy = height / 2;
  const radius = Math.min(width, height) * 0.34;
  const points = [];
  const count = 420;
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const a = golden * i + angle;
    const x = Math.cos(a) * ring;
    const z = Math.sin(a) * ring;
    const depth = z * 0.55 + 1.25;
    points.push({x: cx + x * radius / depth, y: cy + y * radius / depth, z, alpha: 0.25 + (z + 1) * 0.34, size: 0.7 + (z + 1) * 1.0});
  }
  points.sort((a,b) => a.z - b.z);
  for (const p of points) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(131,240,207,${p.alpha})`;
    ctx.fill();
  }
  // A few subtle latitude curves add depth to the rotating globe.
  ctx.strokeStyle = 'rgba(157,168,255,0.16)';
  ctx.lineWidth = 0.7;
  for (let j = -2; j <= 2; j++) {
    const yy = cy + j * radius * 0.22;
    const rx = radius * Math.sqrt(Math.max(0.12, 1 - (j * 0.22) ** 2));
    ctx.beginPath();
    ctx.ellipse(cx, yy, rx, radius * 0.18, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (!reduceMotion) angle += 0.0035;
  if (!reduceMotion) frameId = requestAnimationFrame(draw);
}
resize();
draw();
window.addEventListener('resize', () => { resize(); if (reduceMotion) draw(); });
document.getElementById('year').textContent = new Date().getFullYear();
