// The three painted rooms. Everything is canvas shapes and gradients — no image files —
// drawn in a warm lantern-lit palette with one clear focal point per room.

import { PALETTE } from './config.js';
import { G, flag } from './state.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

function wall(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 452);
  g.addColorStop(0, top);
  g.addColorStop(0.78, bottom);
  g.addColorStop(0.781, '#2a1c33');
  g.addColorStop(1, '#1d1428');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 452);
  // floorboards
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = -40; x < 1320; x += 86) {
    ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x + 26, 354); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,214,150,0.05)';
  ctx.fillRect(0, 352, 1280, 4);
}

function bottle(ctx, x, y, s, lit, hue, t) {
  // a bottle of kept light: rounded body, neck, cork; lit ones glow and breathe
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (lit) glow(ctx, 0, 6, 26 + Math.sin(t * 1.7 + x) * 3, hue, 0.5);
  ctx.fillStyle = lit ? hue : '#3a3350';
  rr(ctx, -9, -8, 18, 24, 6); ctx.fill();
  ctx.fillRect(-3.5, -16, 7, 9);
  ctx.fillStyle = '#8a6a42';
  ctx.fillRect(-4, -19, 8, 4);
  ctx.fillStyle = lit ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.14)';
  rr(ctx, -5, -4, 4, 14, 2); ctx.fill();
  ctx.fillStyle = 'rgba(243,230,200,0.9)';
  rr(ctx, -6, 6, 12, 7, 1.5); ctx.fill();
  ctx.restore();
}

function bookRow(ctx, x, y, w, seed) {
  const colors = ['#7a3b4f', '#33586e', '#5d6e35', '#8a6a2f', '#4a3566', '#6e3b2f', '#2f5d57'];
  let bx = x;
  let i = 0;
  while (bx < x + w - 10) {
    const bw = 9 + ((seed * 7 + i * 13) % 8);
    const bh = 26 + ((seed * 5 + i * 11) % 12);
    ctx.fillStyle = colors[(seed + i) % colors.length];
    rr(ctx, bx, y - bh, bw, bh, 1.5); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,0.25)';
    ctx.fillRect(bx + 1.5, y - bh + 4, bw - 3, 2);
    bx += bw + 2.5;
    i += 1;
  }
}

function door(ctx, x, y, w, h, label) {
  ctx.fillStyle = '#241636';
  rr(ctx, x - 5, y - 8, w + 10, h + 8, 8); ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, '#4a2f22'); g.addColorStop(0.5, '#5d3b28'); g.addColorStop(1, '#3d2718');
  ctx.fillStyle = g;
  rr(ctx, x, y, w, h, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  rr(ctx, x + 9, y + 14, w - 18, h * 0.42, 4); ctx.stroke();
  rr(ctx, x + 9, y + h * 0.56, w - 18, h * 0.36, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(x + w - 14, y + h * 0.52, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(243,230,200,0.85)';
  ctx.font = '700 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y - 14);
}

// ---------------------------------------------------------------- Archive Hall
export function drawArchive(ctx, t) {
  wall(ctx, '#2c1e44', '#3d2857');
  // moon window glow, top right
  glow(ctx, 1150, 60, 220, '#9fb8ff', 0.10);
  ctx.fillStyle = '#dfe9ff';
  ctx.beginPath(); ctx.arc(1150, 56, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c1e44';
  ctx.beginPath(); ctx.arc(1141, 49, 17, 0, Math.PI * 2); ctx.fill();

  // bottle shelves (left): the focal point — rows of kept light
  ctx.fillStyle = '#33204d';
  rr(ctx, 44, 40, 372, 222, 8); ctx.fill();
  ctx.strokeStyle = '#5a3f7d'; ctx.lineWidth = 3; rr(ctx, 44, 40, 372, 222, 8); ctx.stroke();
  const solved = Object.keys(G.stars).length;
  const hues = ['#ffb347', '#ffd98a', '#ff9d7a', '#bfe8e2', '#f2b64f'];
  for (let row = 0; row < 3; row += 1) {
    const sy = 108 + row * 58;
    ctx.fillStyle = '#241636';
    ctx.fillRect(56, sy + 14, 348, 7);
    for (let i = 0; i < 11; i += 1) {
      const idx = row * 11 + i;
      let lit = idx < 12 + solved * 2;
      if (G.caseIndex === 6 && idx === 17 && !flag('labelRead')) lit = false; // the dark bottle
      bottle(ctx, 76 + i * 31, sy - 2, 0.92, lit, hues[idx % hues.length], t);
    }
  }
  // books under the bottles
  bookRow(ctx, 60, 262, 200, 3);
  ctx.fillStyle = 'rgba(243,230,200,0.8)';
  ctx.font = '700 12px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('BOTTLED LIGHT · EST. 1893', 60, 34);

  // ladder leaning on the shelves
  ctx.strokeStyle = '#6e4a2f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(438, 340); ctx.lineTo(468, 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(486, 340); ctx.lineTo(502, 66); ctx.stroke();
  ctx.lineWidth = 5;
  for (let i = 0; i < 7; i += 1) {
    const ly = 96 + i * 36;
    ctx.beginPath(); ctx.moveTo(466 - i * 2.4, ly); ctx.lineTo(500 - i * 1.2, ly); ctx.stroke();
  }

  // lantern stand with a steady flame
  ctx.fillStyle = '#1d1428';
  ctx.fillRect(532, 250, 8, 96);
  rr(ctx, 516, 196, 40, 56, 6); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 2; rr(ctx, 516, 196, 40, 56, 6); ctx.stroke();
  const flick = Math.sin(t * 11) * 1.6 + Math.sin(t * 23) * 0.8;
  glow(ctx, 536, 224, 66, '#ffb347', 0.55);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.ellipse(536, 226 + flick * 0.3, 6, 11 + flick, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff8c42';
  ctx.beginPath(); ctx.ellipse(536, 232, 3.4, 6, 0, 0, Math.PI * 2); ctx.fill();

  // tower lamp (center top) and its beam once the lens is fitted
  const lensIn = flag('lensFitted') || !!G.stars[8];
  ctx.fillStyle = '#241636';
  rr(ctx, 612, 34, 76, 92, 10); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 3; rr(ctx, 612, 34, 76, 92, 10); ctx.stroke();
  if (lensIn) {
    glow(ctx, 650, 80, 90, '#ffe9b0', 0.8);
    ctx.fillStyle = 'rgba(255,233,176,0.16)';
    ctx.beginPath(); ctx.moveTo(650, 80); ctx.lineTo(1240, 330); ctx.lineTo(1240, 430); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath(); ctx.arc(650, 80, 17, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#171126';
    ctx.beginPath(); ctx.arc(650, 80, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(243,230,200,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(650, 80, 17, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(243,230,200,0.85)';
  ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('TOWER LAMP', 650, 24);

  // desk with the great ledger and drawer
  ctx.fillStyle = '#3d2718';
  rr(ctx, 560, 300, 284, 18, 4); ctx.fill();
  ctx.fillRect(574, 318, 16, 44); ctx.fillRect(814, 318, 16, 44);
  ctx.fillStyle = '#4a2f22';
  rr(ctx, 706, 318, 112, 40, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2; rr(ctx, 706, 318, 112, 40, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(762, 338, 5, 0, Math.PI * 2); ctx.fill();
  if (flag('drawerOpen') && G.caseIndex === 6) { ctx.fillStyle = '#241636'; ctx.fillRect(712, 324, 100, 10); }
  // ledger, open
  ctx.fillStyle = '#f3e6c8';
  rr(ctx, 622, 262, 120, 40, 4); ctx.fill();
  ctx.strokeStyle = '#b89b62'; ctx.lineWidth = 2; rr(ctx, 622, 262, 120, 40, 4); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,63,125,0.55)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath(); ctx.moveTo(632, 272 + i * 9); ctx.lineTo(676, 272 + i * 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(690, 272 + i * 9); ctx.lineTo(732, 272 + i * 9); ctx.stroke();
  }
  ctx.fillStyle = '#7a3b4f';
  rr(ctx, 616, 258, 132, 8, 3); ctx.fill();

  // rug with a silver glint while the brooch is lost
  ctx.fillStyle = '#5d2440';
  rr(ctx, 500, 392, 300, 46, 10); ctx.fill();
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 2.5; rr(ctx, 512, 398, 276, 34, 8); ctx.stroke();
  if (G.caseIndex === 4 && !flag('haveBrooch')) {
    const tw = 0.6 + Math.sin(t * 3.2) * 0.4;
    glow(ctx, 560, 402, 20, '#ffffff', 0.5 * tw);
    ctx.fillStyle = '#e8f2ff';
    ctx.beginPath(); ctx.arc(560, 402, 3, 0, Math.PI * 2); ctx.fill();
  }

  // coat stand with the keeper's coat
  ctx.strokeStyle = '#2a1c33'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(904, 356); ctx.lineTo(904, 132); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(904, 150); ctx.lineTo(876, 172); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(904, 150); ctx.lineTo(932, 172); ctx.stroke();
  ctx.fillStyle = '#33586e';
  ctx.beginPath();
  ctx.moveTo(880, 168); ctx.lineTo(928, 168); ctx.lineTo(938, 300); ctx.lineTo(870, 300);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2a4256';
  ctx.fillRect(918, 236, 14, 18); // the pocket
  ctx.fillStyle = '#241636';
  rr(ctx, 884, 128, 40, 12, 5); ctx.fill(); // hat brim
  rr(ctx, 892, 108, 24, 22, 5); ctx.fill();

  // cabinet of names with its three bottles on top
  ctx.fillStyle = '#33204d';
  rr(ctx, 950, 232, 228, 184, 8); ctx.fill();
  ctx.strokeStyle = '#5a3f7d'; ctx.lineWidth = 3; rr(ctx, 950, 232, 228, 184, 8); ctx.stroke();
  const cabOpen = flag('cabinetOpen') || !!G.stars[9];
  if (cabOpen) {
    ctx.fillStyle = '#1d1428';
    rr(ctx, 966, 252, 196, 120, 6); ctx.fill();
    bookRow(ctx, 976, 330, 150, 8);
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
    rr(ctx, 966, 252, 92, 140, 5); ctx.stroke();
    rr(ctx, 1070, 252, 92, 140, 5); ctx.stroke();
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(1064, 324, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(243,230,200,0.85)';
  ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('CABINET OF NAMES', 1064, 224);
  const bLit = [flag('bottle1') || !!G.stars[10], flag('bottle2') || !!G.stars[10], flag('bottle3') || !!G.stars[10]];
  const bNames = ['MOTH', 'BELL', 'MOON'];
  for (let i = 0; i < 3; i += 1) {
    bottle(ctx, 998 + i * 66, 204, 1.25, bLit[i], '#ffd98a', t);
    ctx.fillStyle = 'rgba(243,230,200,0.8)';
    ctx.font = '700 10px Georgia, serif';
    ctx.fillText(bNames[i], 998 + i * 66, 240);
  }
  if (flag('petalPlaced') || !!G.stars[11]) {
    glow(ctx, 230, 90, 60, '#ffe9b0', 0.5);
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath(); ctx.ellipse(230, 92, 9, 5, -0.5, 0, Math.PI * 2); ctx.fill();
  }

  door(ctx, 1198, 142, 70, 258, 'CLOCK ROOM');
}

// ---------------------------------------------------------------- Clock Room
export function drawClock(ctx, t) {
  wall(ctx, '#1e2a3d', '#27364d');
  const wound = flag('clockWound') || flag('clockWound2') || !!G.stars[5];

  // the great clock: the focal point
  glow(ctx, 640, 150, 240, '#ffe9b0', wound ? 0.28 : 0.10);
  ctx.fillStyle = '#33204d';
  ctx.beginPath(); ctx.arc(640, 148, 138, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(640, 148, 132, 0, Math.PI * 2); ctx.stroke();
  const face = ctx.createRadialGradient(640, 130, 10, 640, 148, 126);
  face.addColorStop(0, '#f7ecd2'); face.addColorStop(1, '#e3d0a4');
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.arc(640, 148, 124, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3566';
  ctx.font = '700 22px Georgia, serif'; ctx.textAlign = 'center';
  const numerals = ['XII', 'III', 'VI', 'IX'];
  const pos = [[640, 52], [738, 156], [640, 256], [542, 156]];
  numerals.forEach((n, i) => ctx.fillText(n, pos[i][0], pos[i][1]));
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = i % 3 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(640 + Math.sin(a) * 106, 148 - Math.cos(a) * 106);
    ctx.lineTo(640 + Math.sin(a) * 116, 148 - Math.cos(a) * 116);
    ctx.stroke();
  }
  const mins = wound ? (t * 0.5) % 60 : 0;
  const hrs = wound ? 12 + (t * 0.5) / 60 : 12;
  const hand = (angle, len, wdt, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = wdt; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(640, 148);
    ctx.lineTo(640 + Math.sin(angle) * len, 148 - Math.cos(angle) * len); ctx.stroke();
  };
  hand((hrs % 12) / 12 * Math.PI * 2, 62, 9, '#33204d');
  hand(mins / 60 * Math.PI * 2, 96, 6, '#33204d');
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(640, 148, 9, 0, Math.PI * 2); ctx.fill();

  // pendulum + gears below the face
  const swing = wound ? Math.sin(t * 2.2) * 0.32 : 0.04;
  ctx.save();
  ctx.translate(640, 282); ctx.rotate(swing);
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 84); ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(0, 94, 17, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  const gear = (x, y, r, teeth, rot, missing) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = '#a87f3d';
    for (let i = 0; i < teeth; i += 1) {
      if (missing && i === 2) continue;
      const a = (i / teeth) * Math.PI * 2;
      ctx.save(); ctx.rotate(a); ctx.fillRect(-3, -r - 6, 6, 9); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27364d';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const cogMissing = G.caseIndex === 5 && !flag('cogFitted');
  gear(596, 336, 26, 12, wound ? t * 0.8 : 0.2, cogMissing);
  gear(648, 330, 19, 10, wound ? -t * 1.1 : 0.5, false);
  gear(690, 342, 15, 9, wound ? t * 1.4 : 0.9, false);
  if (cogMissing) {
    // the empty socket glows faintly where the cog belongs
    glow(ctx, 596, 336, 34, '#e07a6a', 0.35);
  }

  // workbench (left)
  ctx.fillStyle = '#3d2718';
  rr(ctx, 112, 300, 272, 16, 4); ctx.fill();
  ctx.fillRect(126, 316, 14, 46); ctx.fillRect(356, 316, 14, 46);
  ctx.fillStyle = '#4a2f22';
  rr(ctx, 196, 316, 104, 38, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2; rr(ctx, 196, 316, 104, 38, 4); ctx.stroke();
  // moth carving on Mabel's drawer
  ctx.fillStyle = '#c9a35f';
  ctx.beginPath(); ctx.ellipse(242, 334, 7, 4, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(254, 334, 7, 4, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(248, 336, 2.6, 6, 0, 0, Math.PI * 2); ctx.fill();
  // tools on the bench
  ctx.strokeStyle = '#9fb8c9'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(140, 296); ctx.lineTo(168, 284); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(300, 296); ctx.lineTo(330, 288); ctx.stroke();
  ctx.fillStyle = '#7a3b4f';
  rr(ctx, 330, 278, 34, 18, 3); ctx.fill();
  if (G.caseIndex === 4 && flag('broochReturned') && !flag('haveCrank')) {
    ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(240, 292); ctx.lineTo(240, 272); ctx.lineTo(258, 272); ctx.stroke();
    glow(ctx, 248, 282, 30, '#ffd98a', 0.4);
  }
  if (G.caseIndex === 7 && flag('bellRung') && !flag('haveLens')) {
    ctx.strokeStyle = '#bfe8e2'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(248, 284, 13, 0, Math.PI * 2); ctx.stroke();
    glow(ctx, 248, 284, 32, '#bfe8e2', 0.35);
  }

  // bell rope: frayed, then ribbon-mended
  const mended = flag('bellMended') || !!G.stars[7];
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(852, 40); ctx.lineTo(852, 330); ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(852, 42, 13, 0, Math.PI * 2); ctx.fill();
  if (!mended && G.caseIndex === 7) {
    ctx.strokeStyle = '#e07a6a'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath(); ctx.moveTo(852, 196 + i * 8); ctx.lineTo(838 - i * 2, 210 + i * 9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(852, 200 + i * 8); ctx.lineTo(866 + i * 2, 214 + i * 9); ctx.stroke();
    }
  }
  if (mended) {
    ctx.fillStyle = '#d96a7b';
    rr(ctx, 842, 190, 20, 44, 5); ctx.fill();
    ctx.fillStyle = '#b34a5e';
    ctx.fillRect(842, 202, 20, 5); ctx.fillRect(842, 218, 20, 5);
  }
  ctx.fillStyle = 'rgba(243,230,200,0.85)';
  ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE BELL', 852, 26);

  // the Glasshouse gate: rusted shut in case 1, oiled after
  const rusty = G.caseIndex === 0 && !flag('gateOiled');
  ctx.fillStyle = '#241636';
  rr(ctx, 1072, 108, 178, 262, 10); ctx.fill();
  const gg = ctx.createLinearGradient(1080, 116, 1244, 370);
  if (rusty) { gg.addColorStop(0, '#6e3b2f'); gg.addColorStop(1, '#4a2a20'); }
  else { gg.addColorStop(0, '#2f5d57'); gg.addColorStop(1, '#1d4e4a'); }
  ctx.fillStyle = gg;
  rr(ctx, 1080, 116, 162, 254, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath(); ctx.moveTo(1104 + i * 30, 124); ctx.lineTo(1104 + i * 30, 362); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(1084, 190); ctx.lineTo(1238, 190); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1084, 292); ctx.lineTo(1238, 292); ctx.stroke();
  if (rusty) {
    ctx.fillStyle = 'rgba(224,122,66,0.55)';
    [[1100, 150], [1180, 240], [1120, 330], [1210, 140]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    glow(ctx, 1161, 240, 120, '#7fd08a', 0.12);
    ctx.fillStyle = 'rgba(243,230,200,0.9)';
    ctx.font = '700 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('GLASSHOUSE', 1161, 104);
  }

  door(ctx, 16, 142, 68, 258, 'ARCHIVE');
}

// ---------------------------------------------------------------- Glasshouse
export function drawGlasshouse(ctx, t) {
  wall(ctx, '#17382f', '#1f4a3a');
  // glass panes and light shafts
  ctx.strokeStyle = 'rgba(191,232,226,0.16)'; ctx.lineWidth = 3;
  for (let x = 120; x < 1280; x += 160) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 30, 354); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, 120); ctx.lineTo(1280, 92); ctx.stroke();
  ctx.fillStyle = 'rgba(255,243,207,0.07)';
  ctx.beginPath(); ctx.moveTo(520, 0); ctx.lineTo(760, 0); ctx.lineTo(880, 354); ctx.lineTo(560, 354); ctx.closePath(); ctx.fill();
  glow(ctx, 640, 120, 260, '#ffe9b0', 0.12);

  // pond (left) with drifting fish shadows and the sunken glint
  ctx.fillStyle = '#123a44';
  ctx.beginPath(); ctx.ellipse(245, 372, 152, 58, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3fa7a0'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(245, 372, 152, 58, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(191,232,226,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    const rx = 60 + ((t * 14 + i * 47) % 90);
    ctx.beginPath(); ctx.ellipse(245, 372, rx, rx * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(242,182,79,0.5)';
  const fx = 190 + Math.sin(t * 0.7) * 40;
  ctx.beginPath(); ctx.ellipse(fx, 368, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(fx - 13, 368); ctx.lineTo(fx - 22, 362); ctx.lineTo(fx - 22, 374); ctx.closePath(); ctx.fill();
  if (G.caseIndex === 9 && !flag('haveCabinetKey')) {
    const tw = 0.5 + Math.sin(t * 2.6) * 0.5;
    glow(ctx, 286, 384, 26, '#ffffff', 0.45 * tw);
    ctx.fillStyle = '#e8f2ff';
    ctx.beginPath(); ctx.arc(286, 384, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  // the net on its peg
  if ((G.caseIndex === 2 && !flag('haveNet')) || (G.caseIndex === 9 && !flag('haveNet2'))) {
    ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(392, 330); ctx.lineTo(392, 252); ctx.stroke();
    ctx.strokeStyle = 'rgba(243,230,200,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(392, 238, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(378, 230); ctx.lineTo(406, 246); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(406, 230); ctx.lineTo(378, 246); ctx.stroke();
  }

  // clay pot: empty, planted, sprout, bloom
  ctx.fillStyle = '#8a4a32';
  ctx.beginPath(); ctx.moveTo(428, 356); ctx.lineTo(494, 356); ctx.lineTo(484, 408); ctx.lineTo(438, 408); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a85a3c';
  rr(ctx, 422, 344, 78, 16, 4); ctx.fill();
  ctx.fillStyle = '#2a1c14';
  ctx.beginPath(); ctx.ellipse(461, 352, 34, 7, 0, 0, Math.PI * 2); ctx.fill();
  if (flag('seedPlanted') && !flag('seedWatered')) {
    ctx.strokeStyle = '#7fd08a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(461, 352); ctx.lineTo(461, 338); ctx.stroke();
    ctx.fillStyle = '#7fd08a';
    ctx.beginPath(); ctx.ellipse(454, 336, 7, 4, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(468, 336, 7, 4, 0.6, 0, Math.PI * 2); ctx.fill();
  }
  if (flag('seedWatered')) {
    ctx.strokeStyle = '#5da864'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(461, 352); ctx.quadraticCurveTo(458, 322, 461, 300); ctx.stroke();
    glow(ctx, 461, 288, 44, '#ffe9b0', 0.55);
    ctx.fillStyle = '#fff3cf';
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 + t * 0.15;
      ctx.beginPath(); ctx.ellipse(461 + Math.cos(a) * 13, 288 + Math.sin(a) * 13, 10, 6, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f2b64f';
    ctx.beginPath(); ctx.arc(461, 288, 7, 0, Math.PI * 2); ctx.fill();
  }

  // fountain: the focal point, water always moving
  ctx.fillStyle = '#3a4a5d';
  ctx.beginPath(); ctx.ellipse(640, 348, 96, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a5d73';
  rr(ctx, 622, 250, 36, 100, 8); ctx.fill();
  ctx.beginPath(); ctx.ellipse(640, 252, 58, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9fd8e8';
  ctx.beginPath(); ctx.ellipse(640, 346, 84, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(159,216,232,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i += 1) {
    const sway = Math.sin(t * 3 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(640, 214);
    ctx.quadraticCurveTo(640 + i * 22 + sway, 268, 640 + i * 34, 342);
    ctx.stroke();
  }
  ctx.fillStyle = '#cfeef7';
  ctx.beginPath(); ctx.arc(640, 208, 8, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 640, 250, 130, '#9fd8e8', 0.14);

  // ivy wall and the little door it hides (case-local during Case 2, so replays regrow it)
  const cut = G.caseIndex === 1 ? flag('ivyCut') : (flag('ivyCut') || !!G.stars[1]);
  if (!cut) {
    ctx.fillStyle = '#1d4e2e';
    rr(ctx, 748, 30, 166, 252, 18); ctx.fill();
    const leaf = (x, y, s, c) => {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.62, x * 0.01, 0, Math.PI * 2); ctx.fill();
    };
    for (let i = 0; i < 46; i += 1) {
      const lx = 762 + ((i * 37) % 140);
      const ly = 44 + ((i * 53) % 224);
      leaf(lx, ly, 13 + (i % 4) * 3, i % 3 ? '#2a6b40' : '#35784a');
    }
  } else {
    ctx.fillStyle = '#17382f';
    rr(ctx, 748, 30, 166, 252, 18); ctx.fill();
    door(ctx, 794, 154, 76, 192, 'THE NOOK');
    ctx.fillStyle = '#2a6b40';
    [[762, 60], [900, 84], [770, 250], [896, 236]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.ellipse(x, y, 15, 9, 0.4, 0, Math.PI * 2); ctx.fill();
    });
    if (flag('nookOpen') && !flag('haveCan')) glow(ctx, 832, 260, 40, '#ffd98a', 0.4);
  }

  // potting bench with tools, seed packet, ribbon drawer
  ctx.fillStyle = '#3d2718';
  rr(ctx, 884, 300, 330, 16, 4); ctx.fill();
  ctx.fillRect(898, 316, 14, 48); ctx.fillRect(1186, 316, 14, 48);
  ctx.fillStyle = '#4a2f22';
  rr(ctx, 1006, 316, 110, 38, 4); ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(1061, 335, 5, 0, Math.PI * 2); ctx.fill();
  // pots and tools on the bench
  ctx.fillStyle = '#8a4a32';
  rr(ctx, 906, 276, 30, 24, 3); ctx.fill();
  rr(ctx, 1140, 272, 36, 28, 3); ctx.fill();
  ctx.fillStyle = '#5da864';
  ctx.beginPath(); ctx.ellipse(921, 272, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1158, 266, 15, 10, 0, 0, Math.PI * 2); ctx.fill();
  if (G.caseIndex === 0 && !flag('haveShears')) {
    ctx.strokeStyle = '#d8e2ec'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(1000, 296); ctx.lineTo(1026, 282); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1000, 282); ctx.lineTo(1026, 296); ctx.stroke();
    glow(ctx, 1013, 289, 26, '#ffd98a', 0.35);
  }
  if (G.caseIndex === 2 && flag('catFed') && !flag('haveSeed')) {
    ctx.fillStyle = '#f3e6c8';
    rr(ctx, 1018, 278, 26, 20, 3); ctx.fill();
    ctx.fillStyle = '#5da864';
    ctx.beginPath(); ctx.arc(1031, 288, 4, 0, Math.PI * 2); ctx.fill();
    glow(ctx, 1031, 288, 24, '#7fd08a', 0.35);
  }
  if (G.caseIndex === 3 && !flag('haveCan2')) {
    ctx.fillStyle = '#7a9bb5';
    rr(ctx, 1016, 272, 30, 26, 5); ctx.fill();
    ctx.strokeStyle = '#7a9bb5'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(1046, 278); ctx.lineTo(1064, 268); ctx.stroke();
  }

  // hanging plants and a fern for depth
  ctx.strokeStyle = '#2a6b40'; ctx.lineWidth = 3;
  [[180, 0], [420, 0], [1080, 0]].forEach(([x]) => {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + 8, 60, x - 4, 108); ctx.stroke();
    ctx.fillStyle = '#35784a';
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath(); ctx.ellipse(x - 8 + (i % 2) * 16, 30 + i * 18, 10, 6, i, 0, Math.PI * 2); ctx.fill();
    }
  });

  door(ctx, 16, 142, 68, 258, 'CLOCK ROOM');
}

export const ROOM_PAINTERS = {
  archive: drawArchive,
  clock: drawClock,
  glasshouse: drawGlasshouse,
};
