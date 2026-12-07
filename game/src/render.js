import { sceneById } from './scenes.js';
import { scoreState } from './state.js';

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function sky(ctx, top, middle, bottom) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 540);
  gradient.addColorStop(0, top);
  gradient.addColorStop(0.55, middle);
  gradient.addColorStop(1, bottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 960, 540);
}

function drawMountains(ctx) {
  ctx.fillStyle = '#4a2c1c';
  ctx.beginPath();
  ctx.moveTo(0, 250); ctx.lineTo(130, 150); ctx.lineTo(270, 245); ctx.lineTo(410, 130); ctx.lineTo(570, 250); ctx.lineTo(720, 150); ctx.lineTo(960, 270); ctx.lineTo(960, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,190,90,.18)';
  ctx.beginPath(); ctx.moveTo(410, 130); ctx.lineTo(500, 205); ctx.lineTo(430, 215); ctx.closePath(); ctx.fill();
}

function drawChannel(ctx, y = 448) {
  const water = ctx.createLinearGradient(0, y, 0, y + 58);
  water.addColorStop(0, '#7dd3fc'); water.addColorStop(0.5, '#1d6f8f'); water.addColorStop(1, '#0b2f45');
  ctx.fillStyle = water;
  ctx.beginPath(); ctx.moveTo(0, y + 18); ctx.bezierCurveTo(180, y - 8, 330, y + 34, 520, y + 8); ctx.bezierCurveTo(700, y - 12, 830, y + 28, 960, y + 4); ctx.lineTo(960, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i += 1) {
    ctx.beginPath(); ctx.moveTo(70 + i * 125, y + 28 + (i % 2) * 10); ctx.bezierCurveTo(110 + i * 125, y + 16, 150 + i * 125, y + 40, 190 + i * 125, y + 26); ctx.stroke();
  }
}

function drawLamp(ctx, x, y, lit, label) {
  const glow = ctx.createRadialGradient(x, y, 4, x, y, lit ? 92 : 28);
  glow.addColorStop(0, lit ? 'rgba(255,236,160,.95)' : 'rgba(120,90,50,.25)');
  glow.addColorStop(1, 'rgba(255,170,40,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, lit ? 92 : 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b1a0d'; rounded(ctx, x - 22, y - 34, 44, 62, 10); ctx.fill();
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3; rounded(ctx, x - 22, y - 34, 44, 62, 10); ctx.stroke();
  ctx.fillStyle = lit ? '#ffe66d' : '#4a3826';
  ctx.beginPath(); ctx.ellipse(x, y - 6, 10, lit ? 20 : 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.fillText(label, x, y + 48);
}

function drawKeeper(ctx, x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y + 58, 48, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#14532d'; rounded(ctx, x - 28, y - 28, 56, 86, 18); ctx.fill();
  ctx.fillStyle = '#f2c48d'; ctx.beginPath(); ctx.arc(x, y - 48, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(x, y - 62, 24, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 28, y - 8); ctx.lineTo(x + 58, y + 42); ctx.stroke();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'center'; ctx.fillText('Keeper Nima', x, y + 82);
}

function drawApprentice(ctx, x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y + 58, 42, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0e7490'; rounded(ctx, x - 24, y - 26, 48, 80, 16); ctx.fill();
  ctx.fillStyle = '#f2c48d'; ctx.beginPath(); ctx.arc(x, y - 44, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#312e81'; ctx.beginPath(); ctx.arc(x, y - 56, 21, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(x + 30, y + 10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'center'; ctx.fillText('Apprentice Sara', x, y + 82);
}

function drawPlayer(ctx, state) {
  const p = state.player;
  const bob = Math.sin(p.walkPhase) * 3;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 58, 42, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7c2d12'; rounded(ctx, p.x - 24, p.y - 30 + bob, 48, 82, 16); ctx.fill();
  ctx.fillStyle = '#f2c48d'; ctx.beginPath(); ctx.arc(p.x, p.y - 50 + bob, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1e3a8a'; ctx.beginPath(); ctx.arc(p.x, p.y - 62 + bob, 21, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#f2c48d'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(p.x + 22 * p.facing, p.y - 8 + bob); ctx.lineTo(p.x + 42 * p.facing, p.y + 18 + bob); ctx.stroke();
  drawLamp(ctx, p.x + 52 * p.facing, p.y + 8 + bob, true, '');
}

function drawHotspots(ctx, state, scene) {
  for (const hotspot of scene.hotspots) {
    const active = state.hoverHotspot?.id === hotspot.id;
    ctx.strokeStyle = active ? '#ffffff' : 'rgba(255,209,102,.78)';
    ctx.lineWidth = active ? 4 : 2;
    ctx.setLineDash([8, 6]);
    rounded(ctx, hotspot.x, hotspot.y, hotspot.w, hotspot.h, 12); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(18,13,8,.86)';
    const labelW = Math.min(150, Math.max(74, hotspot.label.length * 7));
    rounded(ctx, hotspot.x + hotspot.w / 2 - labelW / 2, hotspot.y - 24, labelW, 20, 10); ctx.fill();
    ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center';
    ctx.fillText(hotspot.label, hotspot.x + hotspot.w / 2, hotspot.y - 10);
  }
}

function drawMouth(ctx, state) {
  sky(ctx, '#1e1b4b', '#7c2d12', '#2b1a0d'); drawMountains(ctx);
  ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(820, 92, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3f2412'; rounded(ctx, 560, 240, 210, 170, 18); ctx.fill();
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(665, 315, 54, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(665, 315); ctx.lineTo(720, 270); ctx.stroke();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 16px Arial'; ctx.textAlign = 'center'; ctx.fillText('ROPE WINCH', 665, 430);
  drawKeeper(ctx, 196, 356);
  drawLamp(ctx, 785, 268, state.lampsLit.has('mouthLamp'), 'MOUTH LAMP');
  drawLamp(ctx, 520, 392, state.lampsLit.has('channelLampA'), 'CHANNEL LAMP');
  drawLamp(ctx, 340, 265, state.lampsLit.has('archLamp'), 'ARCH LAMP');
  drawLamp(ctx, 599, 350, state.lampsLit.has('wellLamp'), 'WELL LAMP');
  ctx.fillStyle = '#44403c'; rounded(ctx, 40, 300, 110, 120, 16); ctx.fill();
  ctx.fillStyle = '#1c1917'; ctx.beginPath(); ctx.arc(95, 372, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#facc15'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'center'; ctx.fillText('OLD KILN', 95, 434);
  ctx.fillStyle = '#78350f'; rounded(ctx, 330, 360, 118, 76, 14); ctx.fill();
  ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4; for (let i = 0; i < 5; i += 1) { ctx.beginPath(); ctx.moveTo(350 + i * 18, 430); ctx.lineTo(365 + i * 18, 370); ctx.stroke(); }
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 14px Arial'; ctx.fillText('REED BASKET', 389, 452);
  drawChannel(ctx, 448);
  ctx.fillStyle = '#451a03'; rounded(ctx, 832, 250, 96, 190, 12); ctx.fill(); ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(852, 345, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.arc(113, 205, 34, Math.PI, 0); ctx.fill(); ctx.fillRect(104, 205, 18, 42);
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 13px Arial'; ctx.fillText('DAWN BELL', 113, 264);
}

function drawClock(ctx, state) {
  sky(ctx, '#172554', '#334155', '#1c1209');
  ctx.fillStyle = '#292524'; ctx.fillRect(0, 360, 960, 180);
  ctx.fillStyle = '#44403c'; for (let x = 0; x < 960; x += 80) ctx.fillRect(x, 360, 3, 180);
  ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.ellipse(485, 350, 120, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.ellipse(485, state.flags.bowlRead ? 352 : 330, 58, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 18px Arial'; ctx.textAlign = 'center'; ctx.fillText(state.flags.bowlRead ? 'SAFE MINUTE READ' : 'FENJAAN BOWL', 485, 408);
  ctx.fillStyle = '#1e3a8a'; rounded(ctx, 600, 170, 170, 150, 18); ctx.fill();
  ctx.strokeStyle = '#facc15'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(685, 245, 52, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(685, 245); ctx.lineTo(685, 205); ctx.moveTo(685, 245); ctx.lineTo(720, 262); ctx.stroke();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 15px Arial'; ctx.fillText('MEASURE • WITNESS • TURN', 685, 362);
  ctx.fillStyle = '#57534e'; rounded(ctx, 150, 320, 150, 112, 14); ctx.fill();
  ctx.fillStyle = state.flags.sealStamped ? '#22c55e' : '#f59e0b'; ctx.beginPath(); ctx.arc(225, 376, 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111827'; ctx.font = 'bold 13px Arial'; ctx.fillText(state.flags.sealStamped ? 'SEALED' : 'SEAL PRESS', 225, 381);
  drawLamp(ctx, 863, 268, state.lampsLit.has('clockLamp'), 'CLOCK LAMP');
  drawLamp(ctx, 600, 392, state.lampsLit.has('clockLampB'), 'DIAL LAMP');
  drawLamp(ctx, 209, 194, state.lampsLit.has('stairLamp'), 'STAIR LAMP');
  drawApprentice(ctx, 740, 396);
  drawChannel(ctx, 452);
}

function drawSluice(ctx, x, y, open, label) {
  ctx.fillStyle = '#292524'; rounded(ctx, x - 66, y - 66, 132, 132, 18); ctx.fill();
  ctx.strokeStyle = open ? '#7dd3fc' : '#d9a441'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 46, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 6; for (let i = 0; i < 4; i += 1) { const a = i * Math.PI / 2 + (open ? 0.5 : 0); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 46, y + Math.sin(a) * 46); ctx.stroke(); }
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'center'; ctx.fillText(label, x, y + 88);
  ctx.fillText(open ? 'FREE' : 'LOCKED', x, y + 106);
}

function drawGallery(ctx, state) {
  sky(ctx, '#111827', '#1f2937', '#120d08');
  ctx.fillStyle = '#292524'; ctx.fillRect(0, 350, 960, 190);
  ctx.fillStyle = '#44403c'; for (let x = 40; x < 960; x += 120) { rounded(ctx, x, 120, 44, 300, 12); ctx.fill(); }
  drawLamp(ctx, 500, 414, state.lampsLit.has('channelLampB'), 'CHANNEL LAMP');
  drawSluice(ctx, 186, 316, state.sluicesOpen.has('sluiceA'), 'NORTH SLUICE');
  drawSluice(ctx, 480, 304, state.sluicesOpen.has('sluiceB'), 'MIDDLE SLUICE');
  drawSluice(ctx, 774, 316, state.sluicesOpen.has('sluiceC'), 'SOUTH SLUICE');
  ctx.fillStyle = '#292524'; rounded(ctx, 836, 398, 84, 84, 14); ctx.fill();
  ctx.strokeStyle = state.sluicesOpen.has('sluiceD') ? '#7dd3fc' : '#d9a441'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(878, 440, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 11px Arial'; ctx.textAlign = 'center'; ctx.fillText('EAST SLUICE', 878, 498);
  ctx.fillText(state.sluicesOpen.has('sluiceD') ? 'FREE' : 'LOCKED', 878, 512);
  drawLamp(ctx, 331, 246, state.lampsLit.has('galleryLampA'), 'GALLERY LAMP');
  drawLamp(ctx, 629, 232, state.lampsLit.has('galleryLampB'), 'HIGH LAMP');
  drawLamp(ctx, 248, 410, state.lampsLit.has('galleryLampC'), 'LOW LAMP');
  drawLamp(ctx, 678, 410, state.lampsLit.has('gateLamp'), 'GATE LAMP');
  ctx.fillStyle = '#57534e'; rounded(ctx, 20, 180, 90, 90, 12); ctx.fill();
  drawChannel(ctx, 448);
}

function drawDawn(ctx, state) {
  sky(ctx, '#f59e0b', '#fde68a', '#7dd3fc'); drawMountains(ctx); drawChannel(ctx, 448);
  ctx.fillStyle = 'rgba(255,247,230,.94)'; rounded(ctx, 210, 96, 540, 340, 22); ctx.fill();
  ctx.strokeStyle = '#92400e'; ctx.lineWidth = 4; rounded(ctx, 210, 96, 540, 340, 22); ctx.stroke();
  ctx.fillStyle = '#451a03'; ctx.font = 'bold 30px Georgia'; ctx.textAlign = 'center'; ctx.fillText('DAWN RECEIPT', 480, 178);
  ctx.font = 'bold 19px Arial'; ctx.textAlign = 'left';
  const elapsed = state.finishedAt ? Math.max(1, Math.round((state.finishedAt - state.startedAt) / 1000)) : 0;
  const left = Math.max(0, Math.floor(state.dawnSeconds));
  const clues = (state.flags.clue1 ? 1 : 0) + (state.flags.clue2 ? 1 : 0) + (state.flags.clue3 ? 1 : 0);
  const lines = [
    `Lamps lit: ${state.lampsLit.size}/12  ×120 = ${state.lampsLit.size * 120}`,
    `Sluices free: ${state.sluicesOpen.size}/4  ×180 = ${state.sluicesOpen.size * 180}`,
    `Witness marks: ${state.marks}/20  ×40 = ${state.marks * 40}`,
    `Clues found: ${clues}/3   Dial 7-2-3: ${state.flags.dialSolved ? 'solved' : 'open'}`,
    `Hints used: ${state.hints}   Clicks: ${state.clicks}`,
    `Time used: ${elapsed}s   Dawn left: ${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`,
    `Final score: ${scoreState(state)}`,
  ];
  lines.forEach((line, index) => ctx.fillText(line, 250, 208 + index * 32));
  drawKeeper(ctx, 150, 356);
  drawLamp(ctx, 820, 330, true, 'DAWN LAMP');
}

function drawParticles(ctx, state, dt) {
  state.particles = state.particles.filter((particle) => particle.life < particle.maxLife);
  for (const particle of state.particles) {
    particle.life += dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 55 * dt;
    ctx.globalAlpha = Math.max(0, 1 - particle.life / particle.maxLife);
    ctx.fillStyle = particle.color;
    ctx.beginPath(); ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawGame(ctx, state, dt = 0) {
  const scene = sceneById(state.sceneId);
  ctx.clearRect(0, 0, 960, 540);
  if (state.sceneId === 'clock') drawClock(ctx, state);
  else if (state.sceneId === 'gallery') drawGallery(ctx, state);
  else if (state.sceneId === 'dawn') drawDawn(ctx, state);
  else drawMouth(ctx, state);
  drawPlayer(ctx, state);
  drawHotspots(ctx, state, scene);
  drawParticles(ctx, state, dt);
  ctx.fillStyle = 'rgba(18,13,8,.82)'; rounded(ctx, 14, 14, 360, 54, 14); ctx.fill();
  ctx.fillStyle = '#ffe9ad'; ctx.font = 'bold 17px Arial'; ctx.textAlign = 'left';
  ctx.fillText(scene.name, 28, 38);
  ctx.font = 'bold 14px Arial'; ctx.fillText(`Lamps ${state.lampsLit.size}/12 • Sluices ${state.sluicesOpen.size}/4 • Marks ${state.marks}/20`, 28, 60);
}
