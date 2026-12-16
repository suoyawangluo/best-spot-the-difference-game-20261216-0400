// Shared painting helpers for every Twinlight scene. All scenes are drawn with canvas
// shapes at run time — no image files — and every random-looking detail comes from a
// seeded generator that is reset for each panel, so the left and right pictures are
// identical except for the deliberate differences a painter switches with alt(id).

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops, w = 600, h = 450) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rr(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function stars(ctx, rand, count, maxY, color = 'rgba(255,255,255,0.9)') {
  for (let i = 0; i < count; i++) {
    const x = rand() * 600;
    const y = rand() * maxY;
    const r = 0.8 + rand() * 1.7;
    circle(ctx, x, y, r, color);
    if (rand() > 0.86) {
      line(ctx, x - r * 3, y, x + r * 3, y, color, 1);
      line(ctx, x, y - r * 3, x, y + r * 3, color, 1);
    }
  }
}

export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function pine(ctx, x, y, s, dark, light, snow = null) {
  rr(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, 2 * s, '#5b3a26');
  for (let i = 0; i < 3; i++) {
    const w = (30 - i * 7) * s;
    const top = y - (58 + i * 26) * s;
    const base = y - (12 + i * 24) * s;
    poly(ctx, [[x - w, base], [x + w, base], [x, top]], i % 2 ? light : dark);
    if (snow) poly(ctx, [[x - w * 0.45, base - (base - top) * 0.45], [x + w * 0.45, base - (base - top) * 0.45], [x, top]], snow);
  }
}

export function lantern(ctx, x, y, s, body, trim = '#7a2d1d') {
  line(ctx, x, y - 26 * s, x, y - 13 * s, 'rgba(20,16,30,0.8)', 1.6 * s);
  ellipse(ctx, x, y, 13 * s, 16 * s, body);
  ctx.strokeStyle = trim;
  ctx.lineWidth = 1.4 * s;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, 13 * s * Math.cos(k * 1.2)), 16 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rr(ctx, x - 6 * s, y - 18 * s, 12 * s, 5 * s, 2 * s, trim);
  rr(ctx, x - 6 * s, y + 13 * s, 12 * s, 5 * s, 2 * s, trim);
  line(ctx, x, y + 18 * s, x, y + 27 * s, trim, 2 * s);
  circle(ctx, x, y + 29 * s, 2.6 * s, trim);
}

export function fish(ctx, x, y, s, body, fin, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  poly(ctx, [[-16, 0], [-30, -11], [-30, 11]], fin);
  ellipse(ctx, 0, 0, 20, 11, body);
  poly(ctx, [[-2, -9], [8, -17], [12, -8]], fin);
  circle(ctx, 12, -3, 2.6, '#10202e');
  circle(ctx, 12.8, -3.8, 0.9, '#ffffff');
  ctx.strokeStyle = 'rgba(10,30,45,0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(4, 0, 8, -1.1, 1.1);
  ctx.stroke();
  ctx.restore();
}

export function flower(ctx, x, y, s, petal, center = '#ffd94d') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ellipse(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.4 * s, 4 * s, petal, a);
  }
  circle(ctx, x, y, 3.4 * s, center);
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function grain(ctx, rand, count, alpha = 0.05) {
  for (let i = 0; i < count; i++) {
    circle(ctx, rand() * 600, rand() * 450, 1 + rand() * 2.2, `rgba(255,255,255,${alpha})`);
  }
}
