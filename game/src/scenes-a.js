// Scenes 1-3: Harbor Dawn, Lantern Night Market, Alpine Cabin.
// Each painter receives alt(id): false paints the original picture, true paints the
// twin with that one detail changed. The diff list gives the click target for each id.

import { bird, circle, cloud, ellipse, fish, flower, glow, grain, lantern, line, pine, poly, rr, seeded, sky, stars, text } from './art.js';

function paintHarbor(ctx, alt, t) {
  const rand = seeded(1101);
  sky(ctx, [[0, '#2e4a7a'], [0.38, '#7d7fb8'], [0.62, '#f2a56b'], [0.78, '#ffd9a0']]);
  glow(ctx, 452, 268, 150, 'rgba(255,190,110,0.55)');
  circle(ctx, 452, 268, 34, '#ffdf9e');
  circle(ctx, 452, 268, 27, '#fff3c4');
  cloud(ctx, 110, 66, 1.15, 'rgba(255,214,190,0.85)');
  cloud(ctx, 300, 44, 0.8, 'rgba(240,200,205,0.8)');
  cloud(ctx, 520, 92, 0.95, 'rgba(255,220,195,0.75)');
  bird(ctx, 168, 96, 1, '#33415e');
  bird(ctx, 206, 78, 0.8, '#33415e');
  bird(ctx, 70, 128, 0.9, '#33415e');
  if (alt('bird')) bird(ctx, 118, 58, 0.95, '#33415e');
  // distant headland + lighthouse rock
  poly(ctx, [[0, 286], [120, 238], [250, 272], [340, 292], [0, 310]], '#4a5578');
  poly(ctx, [[430, 300], [500, 252], [600, 282], [600, 318], [430, 318]], '#3d4a6e');
  // sea
  const sea = ctx.createLinearGradient(0, 292, 0, 450);
  sea.addColorStop(0, '#e8906d');
  sea.addColorStop(0.25, '#7d6fa8');
  sea.addColorStop(1, '#274b73');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 292, 600, 158);
  for (let i = 0; i < 46; i++) {
    const y = 302 + rand() * 138;
    const x = rand() * 600;
    const w = 12 + rand() * 34;
    const shimmer = 0.25 + 0.2 * Math.sin(t * 1.6 + i * 1.7);
    line(ctx, x, y, x + w, y, `rgba(255,220,170,${shimmer})`, 2);
  }
  for (let i = 0; i < 30; i++) {
    const y = 306 + rand() * 132;
    line(ctx, rand() * 600, y, rand() * 600, y, 'rgba(190,220,255,0.18)', 1.6);
  }
  // sun path on water
  for (let i = 0; i < 16; i++) {
    const y = 300 + i * 9;
    const w = 16 + i * 4 + Math.sin(t * 2 + i) * 5;
    line(ctx, 452 - w / 2, y, 452 + w / 2, y, 'rgba(255,214,140,0.5)', 3);
  }
  // lighthouse
  poly(ctx, [[492, 262], [524, 262], [518, 140], [498, 140]], '#f4ead8');
  poly(ctx, [[495, 226], [521, 226], [519, 196], [497, 196]], '#d95f4b');
  poly(ctx, [[498, 168], [518, 168], [517, 146], [499, 146]], '#d95f4b');
  rr(ctx, 494, 128, 28, 16, 3, '#33415e');
  glow(ctx, 508, 120, alt('lamp') ? 26 : 52, alt('lamp') ? 'rgba(140,230,255,0.5)' : 'rgba(255,220,130,0.65)');
  circle(ctx, 508, 120, 9, alt('lamp') ? '#8fe3ff' : '#ffe89a');
  poly(ctx, [[490, 112], [526, 112], [508, 92]], '#33415e');
  rr(ctx, 503, 238, 10, 18, 4, '#33415e');
  // harbour houses
  const houses = [[330, 252, '#e8b4a0', '#8a4a52'], [372, 240, '#f2d5a7', '#7a4a5e'], [414, 256, '#b7c9d9', '#4a5e7a']];
  for (const [hx, hy, wall, roof] of houses) {
    rr(ctx, hx, hy, 44, 46, 2, wall);
    poly(ctx, [[hx - 4, hy], [hx + 48, hy], [hx + 22, hy - 22]], roof);
  }
  rr(ctx, 342, 266, 10, 12, 2, '#ffe89a');
  rr(ctx, 384, 280, 11, 13, 2, alt('window') ? '#3d4a6e' : '#ffe89a');
  rr(ctx, 426, 270, 10, 12, 2, '#ffe89a');
  rr(ctx, 388, 254, 9, 11, 2, '#fff3c4');
  // flag pole on the quay
  line(ctx, 322, 300, 322, 196, '#5b4632', 4);
  if (!alt('flag')) poly(ctx, [[322, 198], [352, 206], [322, 216]], '#e4572e');
  else poly(ctx, [[322, 198], [352, 206], [322, 216]], '#7d5ba6');
  circle(ctx, 322, 194, 4, '#ffd94d');
  // main sailboat
  const bob = Math.sin(t * 1.4) * 3;
  ctx.save();
  ctx.translate(0, bob);
  line(ctx, 214, 316, 214, 168, '#5b4632', 5);
  poly(ctx, [[220, 176], [220, 306], [292, 306]], '#fdf6e9');
  poly(ctx, [[208, 190], [208, 306], [148, 306]], '#f7e8d0');
  if (!alt('sail')) poly(ctx, [[220, 232], [220, 262], [258, 262], [240, 232]], '#e4572e');
  else poly(ctx, [[220, 232], [220, 262], [258, 262], [240, 232]], '#2a9d8f');
  poly(ctx, [[214, 168], [238, 176], [214, 186]], '#ffd94d');
  poly(ctx, [[132, 316], [306, 316], [282, 348], [158, 348]], '#8a4a3a');
  poly(ctx, [[132, 316], [306, 316], [298, 328], [142, 328]], '#a85f47');
  circle(ctx, 196, 334, 6, '#f2d5a7');
  circle(ctx, 228, 334, 6, '#f2d5a7');
  circle(ctx, 260, 334, 6, '#f2d5a7');
  ctx.restore();
  ellipse(ctx, 219, 356, 92, 7, 'rgba(20,40,70,0.35)');
  // small boat right
  poly(ctx, [[516, 372], [584, 372], [568, 392], [530, 392]], '#4a6e8a');
  line(ctx, 550, 372, 550, 322, '#5b4632', 4);
  poly(ctx, [[554, 326], [554, 368], [582, 368]], '#fdf6e9');
  // buoy
  ellipse(ctx, 96, 386, 30, 6, 'rgba(20,40,70,0.35)');
  poly(ctx, [[82, 384], [110, 384], [102, 356], [90, 356]], alt('buoy') ? '#ffd94d' : '#e4572e');
  rr(ctx, 88, 366, 16, 7, 2, '#fdf6e9');
  circle(ctx, 96, 350, 5, '#33415e');
  // jumping fish
  if (!alt('fish')) {
    ctx.save();
    ctx.translate(452, 384);
    ctx.rotate(-0.7);
    fish(ctx, 0, 0, 0.9, '#7fc8bc', '#2a7d8f');
    ctx.restore();
    ellipse(ctx, 452, 402, 26, 5, 'rgba(255,255,255,0.45)');
    circle(ctx, 436, 396, 3, 'rgba(255,255,255,0.7)');
    circle(ctx, 468, 394, 2.4, 'rgba(255,255,255,0.7)');
  }
  // quay + crates + gull
  ctx.fillStyle = '#3a3f58';
  ctx.fillRect(0, 418, 600, 32);
  for (let x = 8; x < 600; x += 46) line(ctx, x, 418, x, 450, 'rgba(255,255,255,0.08)', 2);
  rr(ctx, 36, 388, 34, 30, 3, '#a8763e');
  rr(ctx, 74, 396, 28, 22, 3, '#8a5f30');
  line(ctx, 36, 403, 70, 403, '#7a5228', 3);
  ellipse(ctx, 150, 410, 15, 9, '#fdf6e9');
  circle(ctx, 164, 402, 7, '#fdf6e9');
  poly(ctx, [[170, 402], [182, 405], [170, 408]], '#f2a541');
  circle(ctx, 166, 400, 1.8, '#22304a');
  grain(ctx, rand, 60, 0.04);
}

function paintMarket(ctx, alt, t) {
  const rand = seeded(2202);
  sky(ctx, [[0, '#141b3d'], [0.55, '#2c2a5e'], [1, '#4a2c5e']]);
  stars(ctx, rand, 90, 210);
  // moon
  glow(ctx, 516, 62, 58, 'rgba(255,240,200,0.35)');
  circle(ctx, 516, 62, 26, '#fdf3d0');
  if (!alt('moon')) circle(ctx, 528, 54, 22, '#1d2350');
  else { circle(ctx, 506, 56, 5, '#e8d9a8'); circle(ctx, 524, 72, 4, '#e8d9a8'); }
  // rooftops silhouette
  poly(ctx, [[0, 190], [70, 150], [150, 190], [150, 450], [0, 450]], '#1e2247');
  poly(ctx, [[440, 200], [520, 158], [600, 200], [600, 450], [440, 450]], '#1a1e42');
  for (let i = 0; i < 14; i++) rr(ctx, 14 + rand() * 110, 210 + rand() * 150, 12, 16, 2, rand() > 0.4 ? 'rgba(255,214,130,0.85)' : 'rgba(120,140,200,0.4)');
  for (let i = 0; i < 12; i++) rr(ctx, 462 + rand() * 116, 216 + rand() * 150, 12, 16, 2, rand() > 0.4 ? 'rgba(255,214,130,0.85)' : 'rgba(120,140,200,0.4)');
  // string lights across the street
  for (const [y0, sag] of [[86, 34], [128, 26]]) {
    ctx.strokeStyle = 'rgba(10,10,26,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, y0);
    ctx.quadraticCurveTo(300, y0 + sag * 2, 570, y0);
    ctx.stroke();
    for (let i = 1; i < 14; i++) {
      const k = i / 14;
      const x = 30 + k * 540;
      const y = y0 + sag * 2 * 2 * k * (1 - k);
      if (y0 === 86 && i === 10 && alt('bulb')) continue;
      const warm = i % 3 !== 0;
      glow(ctx, x, y + 8, 15, warm ? 'rgba(255,200,110,0.4)' : 'rgba(255,140,170,0.35)');
      circle(ctx, x, y + 8, 4.4, warm ? '#ffd98a' : '#ff9eb8');
    }
  }
  // big hanging lanterns
  glow(ctx, 92, 150, 62, 'rgba(255,150,90,0.35)');
  lantern(ctx, 92, 150, 1.7, alt('lantern') ? '#2a9d8f' : '#e4572e');
  glow(ctx, 508, 196, 52, 'rgba(255,180,110,0.3)');
  lantern(ctx, 508, 196, 1.35, '#f2a541');
  lantern(ctx, 160, 108, 0.95, '#e88ca0');
  lantern(ctx, 446, 118, 0.95, '#7fc8bc');
  // centre stall
  rr(ctx, 196, 300, 208, 118, 4, '#5e3a2e');
  rr(ctx, 208, 318, 184, 64, 3, '#7a4a36');
  // awning with stripes
  for (let i = 0; i < 8; i++) {
    const x = 186 + i * 28.5;
    const stripe = i % 2 === 0 ? '#e4572e' : '#fdf3d0';
    const changed = alt('awning') && i % 2 === 0;
    poly(ctx, [[x, 252], [x + 28.5, 252], [x + 22, 206], [x + 6, 206]], changed ? '#2a9d8f' : stripe);
    ellipse(ctx, x + 14, 254, 14, 7, changed ? '#2a9d8f' : stripe);
  }
  line(ctx, 204, 252, 204, 418, '#4a2e22', 6);
  line(ctx, 396, 252, 396, 418, '#4a2e22', 6);
  // sign board with emblem
  rr(ctx, 252, 150, 96, 44, 8, '#2c1e3e');
  rr(ctx, 252, 150, 96, 44, 8, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#ffd94d';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(252, 150, 96, 44, 8);
  ctx.stroke();
  if (!alt('sign')) {
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 8 : 17;
      const px = 300 + Math.cos(a) * r;
      const py = 172 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else {
    circle(ctx, 300, 172, 15, '#ffd94d');
    circle(ctx, 308, 166, 12, '#2c1e3e');
  }
  text(ctx, 'NOODLES', 300, 282, 17, '#ffd98a', 'center', 700, 'Georgia, serif');
  // steaming pots + bowls on the counter
  for (const px of [246, 300, 354]) {
    ellipse(ctx, px, 344, 30, 10, '#3a3f58');
    rr(ctx, px - 30, 344, 60, 26, 6, '#565e7d');
    ellipse(ctx, px, 346, 26, 7, '#f2c879');
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      const sx = px - 12 + sIdx * 12;
      const sway = Math.sin(t * 2 + sIdx + px) * 3;
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx, 336);
      ctx.quadraticCurveTo(sx + sway, 322, sx - sway, 308);
      ctx.stroke();
    }
  }
  // stacked bowls (left counter)
  const bowls = alt('bowls') ? 3 : 4;
  for (let i = 0; i < bowls; i++) {
    const y = 404 - i * 13;
    poly(ctx, [[140, y], [188, y], [178, y + 12], [150, y + 12]], i % 2 ? '#7fc8bc' : '#e88ca0');
    ellipse(ctx, 164, y, 24, 5, '#fdf3d0');
  }
  rr(ctx, 126, 406, 76, 12, 3, '#4a2e22');
  // umbrella stall right
  line(ctx, 472, 418, 472, 300, '#4a2e22', 5);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI;
    const a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(ctx, [[472, 300], [472 + Math.cos(a1) * 72, 300 + Math.sin(a1) * 44], [472 + Math.cos(a2) * 72, 300 + Math.sin(a2) * 44]],
      i % 2 ? '#fdf3d0' : (alt('umbrella') ? '#7d5ba6' : '#e4572e'));
  }
  rr(ctx, 424, 392, 96, 26, 4, '#5e3a2e');
  for (let i = 0; i < 5; i++) { circle(ctx, 440 + i * 17, 386, 8, ['#f2a541', '#e4572e', '#ffd94d', '#e88ca0', '#7fc8bc'][i]); }
  // cat on a crate, bottom left
  rr(ctx, 52, 392, 72, 34, 4, '#6e4a30');
  line(ctx, 52, 409, 124, 409, '#54382a', 3);
  ellipse(ctx, 88, 378, 24, 15, '#2c2c3e');
  circle(ctx, 108, 364, 13, '#2c2c3e');
  poly(ctx, [[99, 356], [103, 342], [110, 354]], '#2c2c3e');
  poly(ctx, [[112, 354], [120, 342], [122, 357]], '#2c2c3e');
  circle(ctx, 104, 363, 2.4, '#ffd94d');
  circle(ctx, 114, 363, 2.4, '#ffd94d');
  if (!alt('cat')) {
    ctx.strokeStyle = '#2c2c3e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(66, 384);
    ctx.quadraticCurveTo(44, 372, 50, 346);
    ctx.stroke();
  } else {
    ellipse(ctx, 88, 378, 10, 8, '#fdf3d0');
  }
  // street
  ctx.fillStyle = '#232046';
  ctx.fillRect(0, 418, 600, 32);
  for (let i = 0; i < 22; i++) ellipse(ctx, rand() * 600, 424 + rand() * 20, 16 + rand() * 20, 4, 'rgba(255,200,140,0.10)');
  grain(ctx, rand, 50, 0.04);
}

function paintCabin(ctx, alt, t) {
  const rand = seeded(3303);
  sky(ctx, [[0, '#1c2f57'], [0.5, '#3d5a8a'], [0.78, '#a8c4e0'], [1, '#dcebf7']]);
  stars(ctx, rand, 70, 170);
  glow(ctx, 84, 66, 54, 'rgba(240,248,255,0.4)');
  circle(ctx, 84, 66, 24, '#f4f8ff');
  circle(ctx, 76, 58, 5, '#d8e4f2');
  circle(ctx, 92, 76, 4, '#d8e4f2');
  // mountains
  poly(ctx, [[0, 300], [120, 150], [250, 300]], '#5e7ba6');
  poly(ctx, [[92, 186], [120, 150], [150, 188], [132, 196], [118, 184], [104, 198]], '#eef6ff');
  poly(ctx, [[330, 300], [470, 130], [600, 300]], '#54719c');
  poly(ctx, [[436, 172], [470, 130], [506, 174], [486, 184], [468, 168], [452, 186]], '#eef6ff');
  poly(ctx, [[150, 310], [300, 190], [430, 310]], '#6e8ab5');
  poly(ctx, [[272, 222], [300, 190], [330, 224], [312, 232], [298, 218], [284, 234]], '#f4faff');
  // snow field
  const snow = ctx.createLinearGradient(0, 300, 0, 450);
  snow.addColorStop(0, '#eef6ff');
  snow.addColorStop(1, '#c9dcf2');
  ctx.fillStyle = snow;
  ctx.fillRect(0, 302, 600, 148);
  ellipse(ctx, 120, 430, 190, 34, 'rgba(255,255,255,0.55)');
  ellipse(ctx, 500, 442, 200, 30, 'rgba(255,255,255,0.5)');
  // pines
  pine(ctx, 52, 352, 1.25, '#1e4d3f', '#2a6e57', 'rgba(240,248,255,0.85)');
  pine(ctx, 112, 330, 0.9, '#1e4d3f', '#2a6e57', 'rgba(240,248,255,0.8)');
  pine(ctx, 548, 348, 1.3, '#1e4d3f', '#2a6e57', 'rgba(240,248,255,0.85)');
  pine(ctx, 500, 324, 0.85, '#1e4d3f', '#2a6e57', 'rgba(240,248,255,0.8)');
  pine(ctx, 168, 318, 0.7, '#24584a', '#317a61', 'rgba(240,248,255,0.75)');
  // star on the tall pine (right)
  if (!alt('star')) {
    glow(ctx, 548, 244, 30, 'rgba(255,220,120,0.55)');
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 6 : 14;
      const px = 548 + Math.cos(a) * r;
      const py = 244 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  // owl on the left pine
  ellipse(ctx, 52, 262, 13, 17, '#8a6242');
  circle(ctx, 47, 256, 5.5, '#f2e3c8');
  circle(ctx, 57, 256, 5.5, '#f2e3c8');
  circle(ctx, 47, 256, 2.4, '#22304a');
  circle(ctx, 57, 256, 2.4, '#22304a');
  poly(ctx, [[49, 262], [55, 262], [52, 267]], '#f2a541');
  if (alt('owl')) ellipse(ctx, 52, 274, 8, 9, '#f2e3c8');
  // cabin body
  rr(ctx, 212, 268, 196, 122, 4, '#7a4a30');
  for (let y = 284; y < 390; y += 17) line(ctx, 212, y, 408, y, 'rgba(60,32,18,0.45)', 3);
  poly(ctx, [[196, 272], [424, 272], [310, 188]], '#5e3a26');
  poly(ctx, [[196, 272], [424, 272], [310, 188]], 'rgba(255,255,255,0)');
  // snow on roof
  poly(ctx, [[310, 188], [424, 272], [392, 272], [310, 206], [228, 272], [196, 272]], '#f4faff');
  // icicles along the eave
  const icicles = alt('icicles') ? 4 : 7;
  for (let i = 0; i < icicles; i++) {
    const x = 222 + i * 30;
    poly(ctx, [[x, 272], [x + 9, 272], [x + 4.5, 272 + 16 + (i % 3) * 6]], 'rgba(200,230,255,0.9)');
  }
  // chimney + smoke
  rr(ctx, 364, 196, 30, 52, 3, '#8a5a4a');
  rr(ctx, 360, 190, 38, 12, 3, '#f4faff');
  const puffs = alt('smoke') ? 2 : 4;
  for (let i = 0; i < puffs; i++) {
    const px = 379 + i * 13 + Math.sin(t * 1.2 + i) * 3;
    const py = 176 - i * 24;
    circle(ctx, px, py, 11 + i * 4.5, `rgba(244,248,255,${0.85 - i * 0.16})`);
  }
  // door + wreath
  rr(ctx, 286, 310, 48, 80, 6, '#4a2e1e');
  circle(ctx, 310, 336, 15, '#2a6e57');
  circle(ctx, 310, 336, 9, '#4a2e1e');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, 310 + Math.cos(a) * 13, 336 + Math.sin(a) * 13, 3, '#e4572e');
  }
  circle(ctx, 326, 354, 3.4, '#ffd94d');
  // windows with curtains
  for (const wx of [232, 352]) {
    glow(ctx, wx + 20, 322, 44, 'rgba(255,205,120,0.4)');
    rr(ctx, wx, 300, 40, 44, 4, '#ffe0a0');
    const curtain = wx === 232 ? alt('curtain') : false;
    if (!curtain) {
      poly(ctx, [[wx, 300], [wx + 15, 300], [wx + 7, 344], [wx, 344]], '#c94f5e');
      poly(ctx, [[wx + 40, 300], [wx + 25, 300], [wx + 33, 344], [wx + 40, 344]], '#c94f5e');
    } else {
      poly(ctx, [[wx, 300], [wx + 15, 300], [wx + 7, 344], [wx, 344]], '#2a9d8f');
      poly(ctx, [[wx + 40, 300], [wx + 25, 300], [wx + 33, 344], [wx + 40, 344]], '#2a9d8f');
    }
    line(ctx, wx + 20, 300, wx + 20, 344, '#7a4a30', 3);
    line(ctx, wx, 322, wx + 40, 322, '#7a4a30', 3);
    rr(ctx, wx - 3, 344, 46, 7, 3, '#f4faff');
  }
  // firewood stack
  const logs = alt('logs') ? 5 : 8;
  let li = 0;
  for (let row = 0; row < 3 && li < logs; row++) {
    for (let col = 0; col < 3 && li < logs; col++, li++) {
      const lx = 428 + col * 21 + (row % 2) * 8;
      const ly = 378 - row * 19;
      circle(ctx, lx, ly, 10, '#a8763e');
      circle(ctx, lx, ly, 6.5, '#c99a5e');
      circle(ctx, lx, ly, 2.6, '#a8763e');
    }
  }
  // snowman
  ellipse(ctx, 132, 424, 34, 8, 'rgba(140,170,210,0.4)');
  circle(ctx, 132, 398, 27, '#ffffff');
  circle(ctx, 132, 356, 19, '#ffffff');
  circle(ctx, 125, 352, 2.6, '#22304a');
  circle(ctx, 139, 352, 2.6, '#22304a');
  poly(ctx, [[132, 356], [152, 361], [132, 363]], '#f28c28');
  circle(ctx, 132, 390, 3, '#22304a');
  circle(ctx, 132, 404, 3, '#22304a');
  rr(ctx, 114, 368, 36, 11, 5, alt('scarf') ? '#2a9d8f' : '#e4572e');
  rr(ctx, 140, 376, 11, 26, 5, alt('scarf') ? '#2a9d8f' : '#e4572e');
  line(ctx, 108, 392, 76, 368, '#6e4a30', 4);
  line(ctx, 156, 392, 188, 366, '#6e4a30', 4);
  // sled
  const sledColor = alt('sled') ? '#7d5ba6' : '#c94f5e';
  for (let i = 0; i < 4; i++) rr(ctx, 452, 398 + i * 8, 86, 6, 3, sledColor);
  line(ctx, 452, 434, 546, 434, '#8a6242', 5);
  ctx.strokeStyle = '#8a6242';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(546, 424, 11, Math.PI * 0.5, Math.PI * 1.6);
  ctx.stroke();
  line(ctx, 462, 428, 462, 434, '#8a6242', 5);
  line(ctx, 528, 428, 528, 434, '#8a6242', 5);
  // footprints + falling snow (same in both panels)
  for (let i = 0; i < 6; i++) ellipse(ctx, 268 + i * 16, 404 + (i % 2) * 12, 7, 4, 'rgba(150,180,220,0.55)', 0.5);
  for (let i = 0; i < 70; i++) {
    const x = (rand() * 600 + t * 14 * (0.5 + rand())) % 600;
    const y = (rand() * 450 + t * 26) % 450;
    circle(ctx, x, y, 1.4 + rand() * 1.8, 'rgba(255,255,255,0.85)');
  }
  grain(ctx, rand, 40, 0.04);
}

export const SCENES_A = [
  {
    id: 'harbor', name: 'Harbor Dawn', sub: 'First light over the quay', time: 150, paint: paintHarbor,
    diffs: [
      { id: 'sail', x: 238, y: 247, r: 36, label: 'the sail stripe changed colour' },
      { id: 'lamp', x: 508, y: 120, r: 32, label: 'the lighthouse lamp turned blue' },
      { id: 'bird', x: 118, y: 58, r: 30, label: 'an extra bird joined the dawn' },
      { id: 'buoy', x: 96, y: 368, r: 32, label: 'the buoy changed colour' },
      { id: 'window', x: 390, y: 286, r: 28, label: 'a harbour window went dark' },
      { id: 'flag', x: 336, y: 207, r: 30, label: 'the quay flag changed colour' },
      { id: 'fish', x: 452, y: 384, r: 34, label: 'the jumping fish vanished' },
    ],
  },
  {
    id: 'market', name: 'Lantern Night Market', sub: 'Steam, string lights and one cat', time: 165, paint: paintMarket,
    diffs: [
      { id: 'lantern', x: 92, y: 150, r: 38, label: 'the big lantern changed colour' },
      { id: 'moon', x: 516, y: 62, r: 34, label: 'the moon filled in' },
      { id: 'awning', x: 300, y: 228, r: 38, label: 'the awning stripes changed colour' },
      { id: 'bowls', x: 164, y: 382, r: 32, label: 'a bowl left the stack' },
      { id: 'bulb', x: 433, y: 116, r: 28, label: 'a string-light bulb went out' },
      { id: 'umbrella', x: 472, y: 278, r: 38, label: 'the umbrella changed colour' },
      { id: 'cat', x: 72, y: 364, r: 36, label: 'the cat lost its tail' },
      { id: 'sign', x: 300, y: 172, r: 34, label: 'the sign emblem changed' },
    ],
  },
  {
    id: 'cabin', name: 'Alpine Cabin', sub: 'Snowfall and woodsmoke', time: 165, paint: paintCabin,
    diffs: [
      { id: 'smoke', x: 398, y: 140, r: 38, label: 'two smoke puffs drifted away' },
      { id: 'scarf', x: 132, y: 380, r: 34, label: 'the snowman changed its scarf' },
      { id: 'curtain', x: 252, y: 322, r: 32, label: 'the curtains changed colour' },
      { id: 'sled', x: 495, y: 412, r: 40, label: 'the sled changed colour' },
      { id: 'icicles', x: 372, y: 282, r: 34, label: 'three icicles melted' },
      { id: 'star', x: 548, y: 244, r: 30, label: 'the pine-top star vanished' },
      { id: 'owl', x: 52, y: 268, r: 30, label: 'the owl grew a pale belly' },
      { id: 'logs', x: 452, y: 362, r: 36, label: 'firewood went missing' },
    ],
  },
];
