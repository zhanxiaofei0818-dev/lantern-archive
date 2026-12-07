// The inventory strip: painted item icons, selection, and use-on-item combinations.

import { ITEMS, PALETTE, INVENTORY_Y, INVENTORY_H, FONT } from './config.js';
import { G } from './state.js';

const SLOT = 76;
const GAP = 10;
const STRIP_X = 168;

export function slotRect(index) {
  return { x: STRIP_X + index * (SLOT + GAP), y: INVENTORY_Y + 8, w: SLOT, h: SLOT };
}

export function inventoryAt(x, y) {
  for (let i = 0; i < G.inventory.length; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return G.inventory[i];
  }
  return null;
}

function iconOilcan(ctx) {
  ctx.fillStyle = '#7a9bb5';
  ctx.beginPath(); ctx.roundRect(-13, -6, 26, 20, 4); ctx.fill();
  ctx.strokeStyle = '#7a9bb5'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(10, -4); ctx.lineTo(22, -16); ctx.stroke();
  ctx.fillStyle = '#f2b64f';
  ctx.beginPath(); ctx.arc(23, -12, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a6a82'; ctx.fillRect(-8, -12, 12, 6);
}
function iconCrank(ctx) {
  ctx.strokeStyle = '#f2b64f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-14, 12); ctx.lineTo(-14, -8); ctx.lineTo(8, -8); ctx.stroke();
  ctx.fillStyle = '#8a6a42';
  ctx.beginPath(); ctx.roundRect(6, -14, 16, 11, 4); ctx.fill();
  ctx.fillStyle = '#33204d'; ctx.fillRect(-18, 8, 8, 8);
}
function iconShears(ctx) {
  ctx.strokeStyle = '#d8e2ec'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -14); ctx.lineTo(14, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(14, -12); ctx.stroke();
  ctx.strokeStyle = '#d96a7b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(-19, -15, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-19, 13, 6, 0, Math.PI * 2); ctx.stroke();
}
function iconBrooch(ctx) {
  ctx.fillStyle = '#e8f2ff';
  ctx.beginPath(); ctx.ellipse(-9, -2, 11, 6, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(9, -2, 11, 6, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9d8ec';
  ctx.beginPath(); ctx.ellipse(0, 2, 4, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(0, -6, 3.4, 0, Math.PI * 2); ctx.fill();
}
function iconFish(ctx) {
  ctx.fillStyle = '#f2b64f';
  ctx.beginPath(); ctx.ellipse(-2, 0, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-26, -9); ctx.lineTo(-26, 9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#241636';
  ctx.beginPath(); ctx.arc(9, -2, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c98f2f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(2, 0, 7, -0.9, 0.9); ctx.stroke();
}
function iconSeed(ctx) {
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath(); ctx.roundRect(-14, -16, 28, 32, 4); ctx.fill();
  ctx.strokeStyle = '#b89b62'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-14, -16, 28, 32, 4); ctx.stroke();
  ctx.fillStyle = '#5da864';
  ctx.beginPath(); ctx.ellipse(0, 2, 6, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath(); ctx.arc(0, 2, 2.6, 0, Math.PI * 2); ctx.fill();
}
function iconPetal(ctx) {
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath(); ctx.ellipse(0, 0, 10, 19, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f2b64f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-6, 14); ctx.quadraticCurveTo(2, 0, 6, -14); ctx.stroke();
}
function iconCog(ctx) {
  ctx.fillStyle = '#a87f3d';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save(); ctx.rotate(a); ctx.fillRect(-3, -20, 6, 8); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#221838';
  ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
}
function iconKey(ctx) {
  ctx.strokeStyle = '#f2b64f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-11, -8, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(16, 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, 8); ctx.lineTo(16, 3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(15, 13); ctx.lineTo(21, 8); ctx.stroke();
}
function iconCandle(ctx) {
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath(); ctx.roundRect(-8, -4, 16, 22, 3); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.ellipse(0, -12, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff8c42';
  ctx.beginPath(); ctx.ellipse(0, -8, 2.6, 5, 0, 0, Math.PI * 2); ctx.fill();
}
function iconRibbon(ctx) {
  ctx.fillStyle = '#d96a7b';
  ctx.beginPath(); ctx.ellipse(-11, -4, 11, 6, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(11, -4, 11, 6, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-3, -8, 6, 8);
  ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-9, 16); ctx.lineTo(-2, 13); ctx.lineTo(1, 16); ctx.lineTo(3, 0); ctx.closePath(); ctx.fill();
}
function iconLens(ctx) {
  ctx.strokeStyle = '#f2b64f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(191,232,226,0.55)';
  ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, 6); ctx.lineTo(2, -8); ctx.stroke();
}
function iconCloth(ctx) {
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath(); ctx.roundRect(-17, -12, 34, 24, 4); ctx.fill();
  ctx.strokeStyle = '#b89b62'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-17, -4); ctx.lineTo(17, -4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-17, 5); ctx.lineTo(17, 5); ctx.stroke();
}
function iconNet(ctx) {
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(6, 8); ctx.lineTo(18, 20); ctx.stroke();
  ctx.strokeStyle = 'rgba(243,230,200,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-4, -6, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -14); ctx.lineTo(8, 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(-16, 2); ctx.stroke();
}
function iconWateringcan(ctx) {
  ctx.fillStyle = '#7a9bb5';
  ctx.beginPath(); ctx.roundRect(-15, -8, 28, 22, 5); ctx.fill();
  ctx.strokeStyle = '#7a9bb5'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(12, -4); ctx.lineTo(24, -14); ctx.stroke();
  ctx.beginPath(); ctx.arc(-4, -10, 8, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#9fd8e8';
  ctx.beginPath(); ctx.arc(25, -10, 2.4, 0, Math.PI * 2); ctx.fill();
}

const ICONS = {
  oilcan: iconOilcan, crank: iconCrank, shears: iconShears, brooch: iconBrooch,
  fish: iconFish, seed: iconSeed, petal: iconPetal, cog: iconCog, key: iconKey,
  candle: iconCandle, ribbon: iconRibbon, lens: iconLens, cloth: iconCloth,
  net: iconNet, wateringcan: iconWateringcan,
};

export function drawItemIcon(ctx, itemId, cx, cy, scale = 1) {
  const item = ITEMS[itemId];
  if (!item) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  (ICONS[item.icon] || iconSeed)(ctx);
  ctx.restore();
}

export function drawInventoryStrip(ctx, hoverItem) {
  // band background
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, INVENTORY_Y, 1280, INVENTORY_H);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, INVENTORY_Y, 1280, 2);
  ctx.fillStyle = PALETTE.paperDim;
  ctx.font = FONT.hudSmall;
  ctx.textAlign = 'left';
  ctx.fillText('CARRYING', 20, INVENTORY_Y + 30);
  ctx.font = FONT.tiny;
  ctx.fillStyle = 'rgba(203,185,143,0.75)';
  ctx.fillText('click an item,', 20, INVENTORY_Y + 50);
  ctx.fillText('then its target', 20, INVENTORY_Y + 66);

  const maxSlots = Math.max(6, G.inventory.length);
  for (let i = 0; i < maxSlots; i += 1) {
    const r = slotRect(i);
    const id = G.inventory[i];
    const selected = id && G.selected === id;
    ctx.fillStyle = selected ? '#4a3566' : '#2c2044';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 10); ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.gold : (id && hoverItem === id ? '#8a6fae' : PALETTE.panelEdge);
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 10); ctx.stroke();
    if (id) {
      drawItemIcon(ctx, id, r.x + r.w / 2, r.y + 30, 0.95);
      ctx.fillStyle = selected ? PALETTE.goldBright : PALETTE.paper;
      ctx.font = '700 11px Georgia, serif';
      ctx.textAlign = 'center';
      const name = ITEMS[id].name;
      ctx.fillText(name.length > 14 ? `${name.slice(0, 13)}…` : name, r.x + r.w / 2, r.y + 66);
    }
  }

  // selected item readout on the right of the strip
  const sel = G.selected ? ITEMS[G.selected] : null;
  ctx.textAlign = 'left';
  if (sel) {
    ctx.fillStyle = PALETTE.goldBright;
    ctx.font = FONT.hud;
    ctx.fillText(sel.name, 1030, INVENTORY_Y + 32);
    ctx.fillStyle = PALETTE.paper;
    ctx.font = FONT.small;
    wrapText(ctx, sel.blurb, 1030, INVENTORY_Y + 54, 232, 18, 2);
  } else {
    ctx.fillStyle = 'rgba(203,185,143,0.8)';
    ctx.font = FONT.small;
    ctx.fillText('Nothing selected.', 1030, INVENTORY_Y + 32);
    ctx.fillText('Glints mark what answers back.', 1030, INVENTORY_Y + 54);
  }
}

export function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 99) {
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  const words = text.split(' ');
  let line = '';
  let lines = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      lines += 1;
      if (lines >= maxLines) { ctx.textAlign = prevAlign; return lines; }
      line = word;
    } else line = test;
  }
  if (line && lines < maxLines) { ctx.fillText(line, x, y + lines * lineHeight); lines += 1; }
  ctx.textAlign = prevAlign;
  return lines;
}
