// Scenes 4-6: Desert Oasis, The Library Nook, Coral Reef. Same contract as scenes-a:
// alt(id) switches one deliberate detail in the twin picture; diffs are the click targets.
// Later scenes hide smaller changes in busier pictures, so the hunt stays fair but hardens.

import { bird, circle, cloud, ellipse, fish, flower, glow, grain, lantern, line, poly, rr, seeded, sky, stars, text } from './art.js';

function palm(ctx, x, y, s, dates, dateColor) {
  ctx.strokeStyle = '#8a6242';
  ctx.lineWidth = 11 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 14 * s, y - 80 * s, x + 34 * s, y - 138 * s);
  ctx.stroke();
  for (let i = 0; i < 6; i++) line(ctx, x + 4 * s + i * 4.4 * s, y - 18 * s - i * 20 * s, x + 14 * s + i * 4.4 * s, y - 26 * s - i * 20 * s, 'rgba(90,58,34,0.5)', 2.4 * s);
  const tx = x + 34 * s;
  const ty = y - 140 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.05 + i * 0.16);
    const ex = tx + Math.cos(a) * 74 * s * (i < 3 ? 1 : -1) * (i === 3 ? 0.2 : 1);
    const ey = ty - Math.sin(a) * 34 * s + 30 * s;
    ctx.strokeStyle = i % 2 ? '#2a7d57' : '#359668';
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + (ex - tx) * 0.6, ty - 30 * s, ex, ey);
    ctx.stroke();
  }
  for (let i = 0; i < dates; i++) {
    const a = (i / Math.max(1, dates)) * Math.PI * 1.4 + 0.4;
    circle(ctx, tx + Math.cos(a) * 15 * s, ty + 12 * s + Math.sin(a) * 9 * s, 5.4 * s, dateColor);
  }
  circle(ctx, tx, ty + 4 * s, 8 * s, '#6e4a30');
}

function paintDesert(ctx, alt, t) {
  const rand = seeded(4404);
  sky(ctx, [[0, '#f7c873'], [0.45, '#f9dc9e'], [0.72, '#f6e7bd']]);
  glow(ctx, 486, 84, 110, 'rgba(255,220,140,0.6)');
  circle(ctx, 486, 84, 36, '#ffdf8a');
  circle(ctx, 486, 84, 29, '#fff0b8');
  cloud(ctx, 130, 62, 0.9, 'rgba(255,244,214,0.85)');
  cloud(ctx, 330, 44, 0.65, 'rgba(255,244,214,0.7)');
  bird(ctx, 238, 92, 0.85, '#8a6242');
  bird(ctx, 276, 76, 0.7, '#8a6242');
  // dunes
  poly(ctx, [[0, 250], [160, 196], [340, 244], [600, 208], [600, 450], [0, 450]], '#eebd7d');
  poly(ctx, [[0, 320], [200, 262], [420, 316], [600, 282], [600, 450], [0, 450]], '#e2a55e');
  poly(ctx, [[0, 396], [240, 344], [470, 392], [600, 368], [600, 450], [0, 450]], '#d18f47');
  for (let i = 0; i < 26; i++) {
    const y = 268 + rand() * 168;
    const x = rand() * 560;
    ctx.strokeStyle = 'rgba(160,102,44,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 22, y - 6, x + 46, y);
    ctx.stroke();
  }
  // distant dune ridge grass
  for (let i = 0; i < 16; i++) {
    const gx = 30 + rand() * 540;
    const gy = 238 + rand() * 26;
    line(ctx, gx, gy, gx - 3, gy - 10, 'rgba(160,102,44,0.55)', 2);
    line(ctx, gx, gy, gx + 3, gy - 12, 'rgba(160,102,44,0.55)', 2);
  }
  // oasis pond
  ellipse(ctx, 420, 396, 132, 40, '#c97e3a');
  const pond = ctx.createRadialGradient(420, 392, 8, 420, 396, 130);
  pond.addColorStop(0, '#8fe3e0');
  pond.addColorStop(0.6, '#3fa8b8');
  pond.addColorStop(1, '#24708a');
  ctx.fillStyle = pond;
  ctx.beginPath();
  ctx.ellipse(420, 396, 122, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 12; i++) {
    const y = 378 + rand() * 34;
    line(ctx, 330 + rand() * 160, y, 360 + rand() * 160, y, `rgba(255,255,255,${0.25 + 0.15 * Math.sin(t * 2 + i)})`, 2);
  }
  // lily pads
  for (const [lx, ly] of [[362, 398], [468, 408], [416, 416]]) {
    ellipse(ctx, lx, ly, 17, 7, '#2a7d57');
    poly(ctx, [[lx, ly], [lx + 17, ly - 3], [lx + 12, ly + 5]], '#3fa8b8');
  }
  if (!alt('lily')) flower(ctx, 468, 402, 1.05, '#f6a8c1', '#ffd94d');
  // palms
  palm(ctx, 96, 386, 1.25, alt('dates') ? 3 : 7, '#e4572e');
  palm(ctx, 540, 392, 1.0, 6, '#f28c28');
  palm(ctx, 300, 372, 0.72, 5, '#e4572e');
  // tent
  poly(ctx, [[120, 392], [238, 392], [179, 300]], '#f2e3c8');
  poly(ctx, [[120, 392], [179, 300], [152, 392]], 'rgba(190,150,100,0.45)');
  for (let i = 0; i < 4; i++) {
    const k = 0.22 + i * 0.2;
    const y = 392 - k * 92;
    const half = 59 * (1 - k);
    line(ctx, 179 - half, y, 179 + half, y, alt('tent') && i === 1 ? '#2a9d8f' : '#c94f5e', 6);
  }
  poly(ctx, [[162, 392], [196, 392], [179, 336]], '#4a2e22');
  line(ctx, 179, 300, 179, 278, '#6e4a30', 4);
  poly(ctx, [[179, 278], [205, 286], [179, 294]], alt('pennant') ? '#7d5ba6' : '#e4572e');
  // rug + jars by the tent
  poly(ctx, [[92, 416], [196, 416], [214, 438], [76, 438]], '#c94f5e');
  poly(ctx, [[104, 422], [188, 422], [198, 432], [94, 432]], '#f2d5a7');
  const jars = alt('jars') ? 2 : 3;
  for (let i = 0; i < jars; i++) {
    const jx = 252 + i * 30;
    ellipse(ctx, jx, 404, 12, 15, i % 2 ? '#b85c38' : '#c97e4a');
    rr(ctx, jx - 6, 384, 12, 9, 3, '#8a4a2e');
    line(ctx, jx - 11, 402, jx + 11, 402, '#7a3a26', 3);
  }
  // camel resting by the pond
  ellipse(ctx, 356, 330, 52, 27, '#c98d54');
  ellipse(ctx, 340, 306, 24, 19, '#c98d54');
  ellipse(ctx, 372, 308, 20, 16, '#bd8148');
  // saddle blanket
  rr(ctx, 330, 292, 52, 30, 7, alt('saddle') ? '#2a9d8f' : '#c94f5e');
  for (let i = 0; i < 5; i++) line(ctx, 338 + i * 10, 322, 338 + i * 10, 332, '#ffd94d', 3);
  circle(ctx, 356, 307, 7, '#ffd94d');
  // neck + head
  ctx.strokeStyle = '#c98d54';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(398, 318);
  ctx.quadraticCurveTo(424, 292, 420, 262);
  ctx.stroke();
  ellipse(ctx, 428, 256, 19, 11, '#c98d54', 0.35);
  ellipse(ctx, 444, 262, 9, 7, '#bd8148', 0.35);
  circle(ctx, 424, 250, 3, '#3a2415');
  poly(ctx, [[410, 244], [416, 232], [422, 244]], '#bd8148');
  line(ctx, 322, 352, 306, 376, '#b57a42', 11);
  line(ctx, 388, 352, 402, 376, '#b57a42', 11);
  ctx.strokeStyle = '#a86e3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(306, 322);
  ctx.quadraticCurveTo(292, 344, 298, 364);
  ctx.stroke();
  // cactus with a flower
  rr(ctx, 534, 316, 22, 76, 11, '#2a7d57');
  rr(ctx, 512, 338, 14, 34, 7, '#2a7d57');
  rr(ctx, 512, 362, 26, 13, 6, '#2a7d57');
  rr(ctx, 562, 330, 14, 30, 7, '#359668');
  rr(ctx, 552, 352, 24, 13, 6, '#359668');
  for (let i = 0; i < 8; i++) circle(ctx, 540 + rand() * 12, 326 + rand() * 58, 1.6, 'rgba(255,255,255,0.7)');
  if (!alt('cactus')) flower(ctx, 545, 310, 1.15, '#f6a8c1');
  else flower(ctx, 545, 310, 1.15, '#ffd94d', '#e4572e');
  // rocks + grass tufts
  for (const [rx, ry, rs] of [[60, 428, 16], [500, 438, 13], [262, 434, 11]]) {
    ellipse(ctx, rx, ry, rs, rs * 0.62, '#a8765a');
    ellipse(ctx, rx - rs * 0.3, ry - rs * 0.3, rs * 0.5, rs * 0.3, '#c49a74');
  }
  for (let i = 0; i < 18; i++) {
    const gx = 280 + rand() * 300;
    const gy = 420 + rand() * 24;
    line(ctx, gx, gy, gx - 4, gy - 13, '#359668', 2.4);
    line(ctx, gx, gy, gx + 4, gy - 15, '#2a7d57', 2.4);
  }
  // fox peeking from behind a dune
  ellipse(ctx, 66, 330, 17, 13, '#e07b39');
  poly(ctx, [[54, 322], [56, 304], [66, 318]], '#e07b39');
  poly(ctx, [[72, 318], [82, 304], [84, 322]], '#e07b39');
  poly(ctx, [[56, 320], [57, 310], [63, 318]], '#3a2415');
  poly(ctx, [[75, 318], [81, 310], [82, 320]], '#3a2415');
  circle(ctx, 60, 330, 2.4, '#3a2415');
  circle(ctx, 74, 330, 2.4, '#3a2415');
  ellipse(ctx, 67, 338, 6, 4.4, '#fdf3d0');
  if (alt('fox')) circle(ctx, 67, 322, 4.5, '#fdf3d0');
  grain(ctx, rand, 70, 0.05);
}

function paintLibrary(ctx, alt, t) {
  const rand = seeded(5505);
  sky(ctx, [[0, '#3a2a3e'], [1, '#241a2e']]);
  // wallpaper pattern
  for (let x = 24; x < 600; x += 48) for (let y = 22; y < 450; y += 48) circle(ctx, x, y, 2, 'rgba(230,200,160,0.10)');
  // floor
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(0, 384, 600, 66);
  for (let x = 0; x < 600; x += 60) line(ctx, x, 384, x - 18, 450, 'rgba(20,12,8,0.5)', 3);
  line(ctx, 0, 384, 600, 384, '#2e1e16', 4);
  // rug
  ellipse(ctx, 300, 424, 190, 26, '#7a3049');
  ellipse(ctx, 300, 424, 158, 19, '#93395a');
  ellipse(ctx, 300, 424, 110, 12, '#7a3049');
  // bookcases left and right
  const bookColors = ['#c94f5e', '#2a9d8f', '#f2a541', '#5e7ba6', '#7d5ba6', '#e88ca0', '#359668', '#e4572e'];
  for (const bx of [18, 452]) {
    rr(ctx, bx, 46, 130, 344, 5, '#4a2e1e');
    for (let shelf = 0; shelf < 4; shelf++) {
      const sy = 66 + shelf * 82;
      rr(ctx, bx + 8, sy + 52, 114, 8, 2, '#6e4a30');
      let x = bx + 14;
      while (x < bx + 112) {
        const bw = 9 + rand() * 8;
        const bh = 38 + rand() * 14;
        let color = bookColors[Math.floor(rand() * bookColors.length)];
        // the one changed book: third shelf of the left case, fixed slot
        if (bx === 18 && shelf === 2 && x > 70 && x < 92) color = alt('book') ? '#ffd94d' : '#2a9d8f';
        rr(ctx, x, sy + 52 - bh, bw, bh, 2, color);
        line(ctx, x + 2, sy + 52 - bh + 7, x + bw - 2, sy + 52 - bh + 7, 'rgba(255,240,200,0.65)', 2);
        x += bw + 2.5;
      }
    }
  }
  // arched window with night sky
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(238, 300);
  ctx.lineTo(238, 120);
  ctx.quadraticCurveTo(300, 52, 362, 120);
  ctx.lineTo(362, 300);
  ctx.closePath();
  ctx.clip();
  sky(ctx, [[0, '#16224d'], [1, '#33507e']], 600, 320);
  stars(ctx, rand, 46, 240);
  glow(ctx, 326, 118, 46, 'rgba(240,248,255,0.4)');
  circle(ctx, 326, 118, 21, '#f4f8ff');
  circle(ctx, 334, 110, 17, '#1d2c57');
  poly(ctx, [[238, 300], [290, 238], [340, 300]], '#22355e');
  poly(ctx, [[300, 300], [352, 246], [392, 300]], '#1a2a4d');
  ctx.restore();
  ctx.strokeStyle = '#6e4a30';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(238, 300);
  ctx.lineTo(238, 120);
  ctx.quadraticCurveTo(300, 52, 362, 120);
  ctx.lineTo(362, 300);
  ctx.stroke();
  line(ctx, 300, 66, 300, 300, '#6e4a30', 6);
  line(ctx, 238, 196, 362, 196, '#6e4a30', 6);
  // curtains
  poly(ctx, [[226, 70], [262, 84], [250, 308], [222, 308]], '#7a3049');
  poly(ctx, [[374, 70], [338, 84], [350, 308], [378, 308]], '#7a3049');
  // wall clock
  circle(ctx, 196, 104, 34, '#f2e3c8');
  ctx.strokeStyle = '#6e4a30';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(196, 104, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 196 + Math.cos(a) * 26, 104 + Math.sin(a) * 26, 2, '#6e4a30');
  }
  const hourA = alt('clock') ? -0.5 : -2.2;
  line(ctx, 196, 104, 196 + Math.cos(hourA) * 17, 104 + Math.sin(hourA) * 17, '#3a2a1e', 5);
  line(ctx, 196, 104, 196 + Math.cos(0.9) * 24, 104 + Math.sin(0.9) * 24, '#3a2a1e', 3.4);
  circle(ctx, 196, 104, 3.6, '#c94f5e');
  // framed picture
  rr(ctx, 386, 78, 58, 72, 4, '#6e4a30');
  rr(ctx, 392, 84, 46, 60, 2, '#a8c4e0');
  if (!alt('picture')) {
    circle(ctx, 415, 106, 11, '#ffd94d');
    poly(ctx, [[392, 144], [412, 118], [428, 144]], '#359668');
    poly(ctx, [[414, 144], [430, 124], [438, 144]], '#2a7d57');
  } else {
    circle(ctx, 415, 106, 11, '#f4f8ff');
    circle(ctx, 421, 102, 9, '#a8c4e0');
    poly(ctx, [[392, 144], [412, 118], [428, 144]], '#33507e');
    poly(ctx, [[414, 144], [430, 124], [438, 144]], '#22355e');
  }
  // armchair
  rr(ctx, 196, 300, 96, 92, 20, '#93395a');
  rr(ctx, 208, 282, 72, 66, 18, '#a84368');
  rr(ctx, 186, 330, 30, 58, 14, '#7a3049');
  rr(ctx, 272, 330, 30, 58, 14, '#7a3049');
  rr(ctx, 216, 344, 56, 30, 10, '#c94f5e');
  for (let i = 0; i < 6; i++) circle(ctx, 224 + (i % 3) * 20, 306 + Math.floor(i / 3) * 24, 3, 'rgba(90,30,50,0.6)');
  // sleeping cat on the chair
  ellipse(ctx, 244, 356, 27, 13, '#e8e0d0');
  circle(ctx, 266, 348, 12, '#e8e0d0');
  poly(ctx, [[258, 340], [260, 328], [267, 338]], '#e8e0d0');
  poly(ctx, [[268, 338], [275, 328], [277, 341]], '#e8e0d0');
  if (alt('cat')) ellipse(ctx, 238, 352, 12, 8, '#8a6242');
  ctx.strokeStyle = '#d8cbb2';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(220, 360);
  ctx.quadraticCurveTo(204, 352, 208, 338);
  ctx.stroke();
  text(ctx, 'z', 288, 330 + Math.sin(t * 1.6) * 3, 17, 'rgba(240,230,255,0.85)');
  text(ctx, 'z', 300, 314 + Math.sin(t * 1.6 + 1) * 3, 13, 'rgba(240,230,255,0.6)');
  // side table with teapot + candle
  rr(ctx, 322, 356, 74, 10, 4, '#6e4a30');
  line(ctx, 334, 366, 330, 402, '#4a2e1e', 6);
  line(ctx, 384, 366, 388, 402, '#4a2e1e', 6);
  const pot = alt('teapot') ? '#2a9d8f' : '#c94f5e';
  ellipse(ctx, 346, 342, 19, 14, pot);
  poly(ctx, [[328, 340], [314, 332], [328, 350]], pot);
  ctx.strokeStyle = pot;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(366, 342, 9, -1.2, 1.2);
  ctx.stroke();
  circle(ctx, 346, 328, 5, '#ffd94d');
  // candle
  rr(ctx, 380, 330, 10, 26, 3, '#f2e3c8');
  if (!alt('candle')) {
    glow(ctx, 385, 318, 34, 'rgba(255,205,120,0.55)');
    ellipse(ctx, 385, 318, 5, 9, '#ffb84d');
    ellipse(ctx, 385, 321, 2.6, 5, '#fff0b8');
  } else {
    line(ctx, 385, 330, 385, 322, '#3a2a1e', 2.4);
  }
  // globe on a stand
  line(ctx, 170, 402, 170, 356, '#6e4a30', 7);
  ellipse(ctx, 170, 404, 24, 6, '#4a2e1e');
  circle(ctx, 170, 322, 34, '#5e9ec9');
  ellipse(ctx, 156, 310, 15, 10, '#7fc97f', 0.5);
  ellipse(ctx, 186, 336, 12, 8, '#7fc97f', -0.4);
  if (!alt('globe')) ellipse(ctx, 182, 306, 9, 6, '#a8d88a', 0.3);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(170, 322, 34, 12, 0, 0, Math.PI * 2);
  ctx.stroke();
  // plant in the corner
  poly(ctx, [[414, 402], [448, 402], [442, 368], [420, 368]], '#b85c38');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    const ex = 431 + Math.cos(a) * 44;
    const ey = 368 + Math.sin(a) * 52;
    ctx.strokeStyle = i % 2 ? '#2a7d57' : '#359668';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(431, 368);
    ctx.quadraticCurveTo(431 + Math.cos(a) * 22, 368 + Math.sin(a) * 34, ex, ey);
    ctx.stroke();
    ellipse(ctx, ex, ey, 9, 5, i % 2 ? '#359668' : '#2a7d57', a);
  }
  if (!alt('plant')) flower(ctx, 431, 312, 1.1, '#f6a8c1');
  // open book on the rug + spectacles
  poly(ctx, [[120, 420], [162, 412], [162, 434], [120, 440]], '#f2e3c8');
  poly(ctx, [[204, 420], [162, 412], [162, 434], [204, 440]], '#e8d9b8');
  for (let i = 0; i < 3; i++) {
    line(ctx, 128, 422 + i * 5, 154, 418 + i * 5, 'rgba(90,70,50,0.6)', 2);
    line(ctx, 170, 418 + i * 5, 196, 422 + i * 5, 'rgba(90,70,50,0.6)', 2);
  }
  if (alt('ribbon')) poly(ctx, [[162, 412], [172, 412], [167, 442], [162, 436]], '#c94f5e');
  grain(ctx, rand, 46, 0.04);
}

function paintReef(ctx, alt, t) {
  const rand = seeded(6606);
  sky(ctx, [[0, '#3fa8c9'], [0.5, '#24708f'], [1, '#14425e']]);
  // god rays
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 96 + Math.sin(t * 0.7 + i) * 8;
    poly(ctx, [[x, 0], [x + 34, 0], [x + 96, 450], [x + 30, 450]], 'rgba(200,240,255,0.10)');
  }
  // distant reef silhouettes
  poly(ctx, [[0, 450], [0, 330], [90, 300], [170, 350], [240, 450]], 'rgba(16,58,84,0.55)');
  poly(ctx, [[600, 450], [600, 320], [510, 292], [440, 348], [380, 450]], 'rgba(16,58,84,0.5)');
  // sandy floor
  poly(ctx, [[0, 450], [0, 404], [180, 384], [400, 398], [600, 388], [600, 450]], '#e8d29a');
  for (let i = 0; i < 30; i++) ellipse(ctx, rand() * 600, 402 + rand() * 42, 8 + rand() * 16, 3, 'rgba(190,155,90,0.35)');
  // seaweed
  for (const [sx, sh, sway] of [[36, 150, 0], [66, 110, 2], [556, 140, 4], [526, 96, 1], [300, 84, 3]]) {
    ctx.strokeStyle = '#2a7d57';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, 420);
    ctx.quadraticCurveTo(sx + Math.sin(t * 1.3 + sway) * 16, 420 - sh * 0.55, sx + Math.sin(t * 1.3 + sway + 1) * 22, 420 - sh);
    ctx.stroke();
    ctx.strokeStyle = '#359668';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sx + 12, 420);
    ctx.quadraticCurveTo(sx + 12 + Math.sin(t * 1.5 + sway) * 12, 420 - sh * 0.4, sx + 12 + Math.sin(t * 1.5 + sway + 1) * 16, 420 - sh * 0.72);
    ctx.stroke();
  }
  // corals
  function coral(x, y, s, color) {
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    for (const [dx, dy, w] of [[0, -52, 11], [-24, -38, 9], [24, -42, 9], [-38, -20, 7], [38, -24, 7]]) {
      ctx.lineWidth = w * s;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s);
      ctx.stroke();
      circle(ctx, x + dx * s, y + dy * s, w * s * 0.62, color);
    }
  }
  coral(104, 412, 1.15, '#f28c6d');
  coral(492, 418, 1.0, alt('coral') ? '#7d5ba6' : '#f6a8c1');
  coral(238, 428, 0.7, '#e88ca0');
  // anemone
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI - Math.PI;
    const ex = 352 + Math.cos(a) * 30;
    const ey = 414 + Math.sin(a) * 26 + Math.sin(t * 2.4 + i) * 3;
    line(ctx, 352, 418, ex, ey, alt('anemone') ? '#7fc8bc' : '#c97fd9', 5);
    circle(ctx, ex, ey, 4, alt('anemone') ? '#b8ece2' : '#e8b8f2');
  }
  ellipse(ctx, 352, 420, 30, 11, alt('anemone') ? '#2a8a7d' : '#9a5bb0');
  // treasure chest
  rr(ctx, 150, 392, 72, 40, 5, '#7a4a30');
  ctx.fillStyle = '#8a5a38';
  ctx.beginPath();
  ctx.ellipse(186, 394, 36, 17, 0, Math.PI, 0);
  ctx.fill();
  rr(ctx, 180, 378, 12, 54, 3, '#c9a227');
  circle(ctx, 186, 404, 8, '#ffd94d');
  circle(ctx, 186, 404, 3.4, '#8a6a14');
  const coins = alt('coins') ? 2 : 5;
  for (let i = 0; i < coins; i++) {
    circle(ctx, 140 + i * 15, 436 - (i % 2) * 6, 7, '#ffd94d');
    circle(ctx, 140 + i * 15, 436 - (i % 2) * 6, 4.4, '#f2c94d');
  }
  // clam with pearl
  ellipse(ctx, 446, 428, 34, 15, '#b8a8d9');
  ctx.save();
  ctx.translate(446, 424);
  ctx.rotate(-0.5);
  ellipse(ctx, 0, -12, 34, 15, '#cbbce8');
  ctx.restore();
  if (!alt('pearl')) {
    glow(ctx, 446, 416, 26, 'rgba(255,240,250,0.6)');
    circle(ctx, 446, 416, 10, '#fdf3f8');
    circle(ctx, 442, 412, 3.4, '#ffffff');
  }
  // starfish
  function starfish(x, y, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = (i % 2 ? 11 : 26) * s;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r * 0.82;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    circle(ctx, x, y, 4.4 * s, 'rgba(255,255,255,0.55)');
  }
  starfish(268, 420, 0.95, alt('starfish') ? '#7fc8bc' : '#f28c28');
  starfish(86, 368, 0.6, '#e88ca0');
  // turtle
  const tx = 420 + Math.sin(t * 0.8) * 10;
  const ty = 150 + Math.cos(t * 1.1) * 7;
  ellipse(ctx, tx - 52, ty + 22, 24, 11, '#4a9a72', 0.7);
  ellipse(ctx, tx + 46, ty + 26, 24, 11, '#4a9a72', -0.6);
  ellipse(ctx, tx, ty, 62, 40, '#2a7d57');
  ellipse(ctx, tx, ty - 4, 50, 31, '#359668');
  for (const [ox, oy] of [[-26, -12], [0, -18], [26, -12], [-14, 8], [14, 8]]) {
    poly(ctx, [[tx + ox - 13, ty + oy], [tx + ox, ty + oy - 11], [tx + ox + 13, ty + oy], [tx + ox, ty + oy + 11]], '#2a6e4c');
  }
  if (!alt('turtle')) circle(ctx, tx, ty - 4, 8, '#ffd94d');
  circle(ctx, tx + 72, ty - 8, 15, '#4a9a72');
  circle(ctx, tx + 78, ty - 12, 3, '#10202e');
  ellipse(ctx, tx + 84, ty - 2, 6, 4, '#5eb086');
  // hero fish with stripes
  const hx = 168 + Math.sin(t * 1.2) * 8;
  fish(ctx, hx, 196, 1.7, '#f28c28', '#e4572e');
  ctx.save();
  ctx.translate(hx, 196);
  ctx.scale(1.7, 1.7);
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 11, 0, 0, Math.PI * 2);
  ctx.clip();
  const stripes = alt('stripes') ? 2 : 3;
  for (let i = 0; i < stripes; i++) rr(ctx, -12 + i * 11, -12, 6, 24, 3, '#fdf6e9');
  ctx.restore();
  circle(ctx, hx + 20, 191, 4.4, '#10202e');
  circle(ctx, hx + 21.5, 189.5, 1.5, '#ffffff');
  // fish school
  for (let i = 0; i < 9; i++) {
    const fx = 70 + (i % 3) * 52 + Math.sin(t * 1.6 + i) * 6;
    const fy = 84 + Math.floor(i / 3) * 34 + Math.cos(t * 1.9 + i * 2) * 4;
    fish(ctx, fx, fy, 0.72, i % 2 ? '#7fc8e8' : '#5eb0d9', '#2a7da8');
  }
  for (let i = 0; i < 5; i++) fish(ctx, 470 + i * 26, 262 + (i % 2) * 22 + Math.sin(t * 1.7 + i) * 4, 0.6, '#f6d94d', '#e8a81c', -1);
  // seahorse
  const shx = 540;
  const shy = 250 + Math.sin(t * 1.4) * 6;
  ctx.strokeStyle = alt('seahorse') ? '#7d5ba6' : '#f2a541';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(shx, shy - 34);
  ctx.quadraticCurveTo(shx + 22, shy - 6, shx + 4, shy + 22);
  ctx.quadraticCurveTo(shx - 12, shy + 44, shx + 8, shy + 52);
  ctx.stroke();
  ellipse(ctx, shx + 4, shy - 42, 15, 11, alt('seahorse') ? '#7d5ba6' : '#f2a541', 0.4);
  rr(ctx, shx + 14, shy - 44, 20, 8, 4, alt('seahorse') ? '#7d5ba6' : '#f2a541');
  circle(ctx, shx + 2, shy - 46, 3, '#10202e');
  poly(ctx, [[shx - 6, shy - 20], [shx - 26, shy - 8], [shx - 4, shy + 2]], 'rgba(255,220,160,0.8)');
  // jellyfish
  const jx = 300 + Math.sin(t * 0.9) * 12;
  const jy = 96 + Math.cos(t * 1.2) * 8;
  ctx.fillStyle = 'rgba(232,140,192,0.75)';
  ctx.beginPath();
  ctx.ellipse(jx, jy, 30, 24, 0, Math.PI, 0);
  ctx.fill();
  ellipse(ctx, jx, jy, 30, 7, 'rgba(246,168,209,0.8)');
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = 'rgba(232,140,192,0.65)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(jx - 20 + i * 10, jy + 4);
    ctx.quadraticCurveTo(jx - 20 + i * 10 + Math.sin(t * 2.2 + i) * 8, jy + 30, jx - 20 + i * 10 - Math.sin(t * 2.2 + i) * 6, jy + 52);
    ctx.stroke();
  }
  circle(ctx, jx - 10, jy - 12, 4, 'rgba(255,255,255,0.6)');
  // bubbles from the chest / clam
  const bubbleCount = alt('bubbles') ? 3 : 7;
  for (let i = 0; i < bubbleCount; i++) {
    const bx = 196 + Math.sin(i * 2.4 + t * 1.8) * 7 + i * 5;
    const by = 360 - i * 21 + Math.sin(t * 1.6 + i * 1.9) * 4;
    ctx.strokeStyle = 'rgba(220,245,255,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, 4 + (i % 3) * 2.2, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, bx - 2, by - 2, 1.6, 'rgba(255,255,255,0.85)');
  }
  grain(ctx, rand, 80, 0.05);
}

export const SCENES_B = [
  {
    id: 'desert', name: 'Desert Oasis', sub: 'Dates, dunes and a resting camel', time: 180, paint: paintDesert,
    diffs: [
      { id: 'dates', x: 138, y: 232, r: 34, label: 'dates fell from the palm' },
      { id: 'saddle', x: 356, y: 307, r: 36, label: 'the saddle blanket changed colour' },
      { id: 'tent', x: 179, y: 352, r: 34, label: 'a tent stripe changed colour' },
      { id: 'lily', x: 468, y: 402, r: 28, label: 'the lily flower closed' },
      { id: 'cactus', x: 545, y: 310, r: 28, label: 'the cactus flower changed colour' },
      { id: 'jars', x: 306, y: 400, r: 32, label: 'a water jar went missing' },
      { id: 'pennant', x: 192, y: 286, r: 28, label: 'the tent pennant changed colour' },
      { id: 'fox', x: 67, y: 326, r: 30, label: 'the fox gained a pale blaze' },
    ],
  },
  {
    id: 'library', name: 'The Library Nook', sub: 'A cat, a candle and quiet shelves', time: 180, paint: paintLibrary,
    diffs: [
      { id: 'book', x: 93, y: 252, r: 30, label: 'one book changed its jacket' },
      { id: 'clock', x: 196, y: 104, r: 36, label: 'the clock hands moved' },
      { id: 'globe', x: 182, y: 306, r: 30, label: 'an island sank off the globe' },
      { id: 'candle', x: 385, y: 320, r: 28, label: 'the candle went out' },
      { id: 'picture', x: 415, y: 112, r: 34, label: 'the painting turned to night' },
      { id: 'plant', x: 431, y: 312, r: 28, label: 'the plant lost its flower' },
      { id: 'cat', x: 238, y: 352, r: 32, label: 'the cat grew a brown patch' },
      { id: 'teapot', x: 346, y: 342, r: 32, label: 'the teapot changed colour' },
      { id: 'ribbon', x: 167, y: 426, r: 28, label: 'a ribbon bookmark appeared' },
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', sub: 'The busiest picture of all', time: 195, paint: paintReef,
    diffs: [
      { id: 'turtle', x: 420, y: 146, r: 32, label: 'the turtle lost its golden spot' },
      { id: 'stripes', x: 168, y: 196, r: 36, label: 'the orange fish lost a stripe' },
      { id: 'anemone', x: 352, y: 404, r: 36, label: 'the anemone changed colour' },
      { id: 'pearl', x: 446, y: 416, r: 30, label: 'the pearl vanished from the clam' },
      { id: 'starfish', x: 268, y: 420, r: 32, label: 'the starfish changed colour' },
      { id: 'bubbles', x: 216, y: 300, r: 40, label: 'bubbles stopped rising' },
      { id: 'coins', x: 188, y: 432, r: 34, label: 'gold coins went missing' },
      { id: 'seahorse', x: 544, y: 250, r: 36, label: 'the seahorse changed colour' },
      { id: 'coral', x: 492, y: 386, r: 38, label: 'the pink coral turned purple' },
    ],
  },
];
