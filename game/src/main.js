import { ITEMS, createState, questLines, questText, scoreState } from './state.js';
import { hotspotAt, sceneById } from './scenes.js';
import { apprenticeChoice, keeperChoice } from './dialogue.js';
import { applyVerb } from './puzzles.js';
import { drawGame } from './render.js';
import { stageShot } from './shots.js';
import { playBell, playChime, playClick, playWater } from './audio.js';

const canvas = document.querySelector('#stage');
const ctx = canvas.getContext('2d');
const state = createState();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) stageShot(shot, state);

const els = {
  lampMeter: document.querySelector('#lampMeter'),
  sluiceMeter: document.querySelector('#sluiceMeter'),
  markMeter: document.querySelector('#markMeter'),
  dawnMeter: document.querySelector('#dawnMeter'),
  scoreMeter: document.querySelector('#scoreMeter'),
  questText: document.querySelector('#questText'),
  questList: document.querySelector('#questList'),
  speakerName: document.querySelector('#speakerName'),
  dialogueText: document.querySelector('#dialogueText'),
  choices: document.querySelector('#choices'),
  inventoryItems: document.querySelector('#inventoryItems'),
  cursorTag: document.querySelector('#cursorTag'),
  toast: document.querySelector('#toast'),
  verbHint: document.querySelector('#verbHint'),
};

function formatDawn(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

function renderInventory() {
  els.inventoryItems.innerHTML = '';
  for (const itemId of state.inventory) {
    const item = ITEMS[itemId];
    const button = document.createElement('button');
    button.className = `item${state.selectedItem === itemId ? ' selected' : ''}`;
    button.innerHTML = `<span class="item-icon">${item.icon}</span><span>${item.name}</span>`;
    button.title = item.blurb;
    button.addEventListener('click', () => {
      state.selectedItem = state.selectedItem === itemId ? null : itemId;
      if (state.selectedItem) state.verb = 'give';
      playClick();
      syncUi();
    });
    els.inventoryItems.append(button);
  }
}

function renderChoices() {
  els.choices.innerHTML = '';
  for (const choice of state.dialogue.choices) {
    const button = document.createElement('button');
    button.className = 'choice';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      if (choice.action.startsWith('sara')) apprenticeChoice(state, choice.action);
      else keeperChoice(state, choice.action);
      playClick();
      syncUi();
    });
    els.choices.append(button);
  }
}

function syncUi() {
  els.lampMeter.textContent = `Lamps ${state.lampsLit.size}/12`;
  els.sluiceMeter.textContent = `Sluices ${state.sluicesOpen.size}/4`;
  els.markMeter.textContent = `Marks ${state.marks}/20`;
  els.dawnMeter.textContent = `Dawn ${formatDawn(state.dawnSeconds)}`;
  els.scoreMeter.textContent = `Score ${scoreState(state)}`;
  els.questText.textContent = questText(state);
  els.questList.innerHTML = questLines(state).map((line) => `<li>${line}</li>`).join('');
  els.speakerName.textContent = state.dialogue.speaker;
  els.dialogueText.textContent = state.dialogue.text;
  document.querySelectorAll('.verb[data-verb]').forEach((button) => {
    button.classList.toggle('active', button.dataset.verb === state.verb);
  });
  els.verbHint.textContent = state.selectedItem
    ? `Selected ${ITEMS[state.selectedItem].name}: click the hotspot it belongs to.`
    : 'Click a glowing hotspot. Select an object, then click where it belongs.';
  els.toast.textContent = state.toast;
  els.toast.classList.toggle('show', performance.now() < state.toastUntil);
  renderInventory();
  renderChoices();
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
    clientX: event.clientX - rect.left,
    clientY: event.clientY - rect.top,
  };
}

function walkThen(hotspot) {
  state.player.targetX = hotspot.walkX ?? hotspot.x + hotspot.w / 2;
  state.player.targetY = hotspot.walkY ?? sceneById(state.sceneId).walkY;
  state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
  state.pendingAction = hotspot;
}

canvas.addEventListener('mousemove', (event) => {
  const point = canvasPoint(event);
  const hotspot = hotspotAt(sceneById(state.sceneId), point.x, point.y);
  state.hoverHotspot = hotspot;
  if (hotspot) {
    els.cursorTag.textContent = `${state.verb === 'give' && state.selectedItem ? `Use ${ITEMS[state.selectedItem].name} on` : hotspot.verb} ${hotspot.label}`;
    els.cursorTag.style.left = `${point.clientX}px`;
    els.cursorTag.style.top = `${point.clientY}px`;
    els.cursorTag.style.opacity = '1';
    canvas.style.cursor = 'pointer';
  } else {
    els.cursorTag.style.opacity = '0';
    canvas.style.cursor = 'crosshair';
  }
});

canvas.addEventListener('click', (event) => {
  const point = canvasPoint(event);
  const hotspot = hotspotAt(sceneById(state.sceneId), point.x, point.y);
  state.clicks += 1;
  playClick();
  if (hotspot) walkThen(hotspot);
  else {
    state.player.targetX = Math.max(60, Math.min(900, point.x));
    state.player.targetY = sceneById(state.sceneId).walkY;
    state.pendingAction = null;
  }
  syncUi();
});

document.querySelectorAll('.verb[data-verb]').forEach((button) => {
  button.addEventListener('click', () => {
    state.verb = button.dataset.verb;
    playClick();
    syncUi();
  });
});

document.querySelector('#hintButton').addEventListener('click', () => {
  state.hints += 1;
  state.dialogue = { speaker: 'Hint', text: questText(state), choices: [] };
  playChime();
  syncUi();
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'l') state.verb = 'look';
  if (key === 'u') state.verb = 'use';
  if (key === 't') state.verb = 'talk';
  if (key === 'g') state.verb = 'give';
  if (key === 'arrowleft') state.player.targetX = Math.max(60, state.player.x - 60);
  if (key === 'arrowright') state.player.targetX = Math.min(900, state.player.x + 60);
  syncUi();
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot && !state.flags.ending) state.dawnSeconds = Math.max(0, state.dawnSeconds - dt);
  const dx = state.player.targetX - state.player.x;
  const dy = state.player.targetY - state.player.y;
  const distance = Math.hypot(dx, dy);
  if (distance > 4) {
    const speed = 260 * dt;
    state.player.x += (dx / distance) * Math.min(speed, distance);
    state.player.y += (dy / distance) * Math.min(speed, distance);
    state.player.walkPhase += dt * 12;
  } else if (state.pendingAction) {
    const hotspot = state.pendingAction;
    state.pendingAction = null;
    const beforeScene = state.sceneId;
    applyVerb(state, hotspot);
    if (state.sceneId !== beforeScene) playWater();
    else if (hotspot.id === 'dawnBell') playBell();
    else playChime();
    syncUi();
  }
  drawGame(ctx, state, dt);
  if (performance.now() < state.toastUntil || els.toast.classList.contains('show')) syncUi();
  requestAnimationFrame(frame);
}

syncUi();
drawGame(ctx, state, 0);
window.__SHOT_READY = true;
requestAnimationFrame(frame);
