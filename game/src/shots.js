import { addItem, setDialogue } from './state.js';

function stageCover(state) {
  state.sceneId = 'mouth';
  state.flags.metKeeper = true;
  state.flags.cupFilled = true;
  state.flags.bowlRead = true;
  state.flags.cupReturned = true;
  state.flags.sealStamped = true;
  state.flags.wickTaken = true;
  state.flags.ropeTaken = true;
  addItem(state, 'reedWick');
  addItem(state, 'wetRope');
  addItem(state, 'claySeal');
  state.lampsLit = new Set(['mouthLamp', 'channelLampA', 'clockLamp', 'galleryLampA']);
  state.sluicesOpen = new Set(['sluiceB']);
  state.marks = 8;
  state.clicks = 23;
  state.dawnSeconds = 12 * 60 + 40;
  state.player.x = 560;
  state.player.targetX = 560;
  state.player.y = 408;
  state.player.targetY = 408;
  state.hoverHotspot = { id: 'winch', label: 'Rope winch', x: 612, y: 252, w: 150, h: 128 };
  setDialogue(state, 'Keeper Nima', 'Four lamps answer, one sluice runs clear, and the cup came back. Finish the water road before dawn.');
}

function stageClock(state) {
  state.sceneId = 'clock';
  state.flags.metKeeper = true;
  state.flags.cupFilled = true;
  state.flags.bowlRead = true;
  addItem(state, 'copperCup');
  addItem(state, 'reedWick');
  state.lampsLit = new Set(['mouthLamp', 'clockLamp']);
  state.marks = 6;
  state.clicks = 17;
  state.dawnSeconds = 11 * 60 + 5;
  state.player.x = 360;
  state.player.targetX = 360;
  state.hoverHotspot = { id: 'fenjaan', label: 'Fenjaan bowl', x: 390, y: 286, w: 190, h: 112 };
  setDialogue(state, 'Narrator', 'The fenjaan bowl sinks cleanly: measure, witness, then turn. The seal press waits for Nima’s returned cup.');
}

function stageGallery(state) {
  state.sceneId = 'gallery';
  state.flags.metKeeper = true;
  state.flags.cupReturned = true;
  state.flags.bowlRead = true;
  state.flags.sealStamped = true;
  addItem(state, 'reedWick');
  addItem(state, 'wetRope');
  addItem(state, 'claySeal');
  state.lampsLit = new Set(['mouthLamp', 'channelLampA', 'clockLamp', 'galleryLampA', 'galleryLampB']);
  state.sluicesOpen = new Set(['sluiceA', 'sluiceB']);
  state.marks = 10;
  state.clicks = 31;
  state.dawnSeconds = 6 * 60 + 20;
  state.player.x = 620;
  state.player.targetX = 620;
  state.hoverHotspot = { id: 'sluiceC', label: 'South sluice wheel', x: 708, y: 250, w: 132, h: 132 };
  setDialogue(state, 'Narrator', 'Key, seal, safe minute: two sluices sing, five lamps burn, and the south wheel is ready.');
}

function stageDawn(state) {
  state.sceneId = 'dawn';
  state.flags.metKeeper = true;
  state.flags.cupReturned = true;
  state.flags.bowlRead = true;
  state.flags.sealStamped = true;
  state.flags.ending = true;
  state.lampsLit = new Set(['mouthLamp', 'channelLampA', 'clockLamp', 'clockLampB', 'galleryLampA', 'galleryLampB', 'channelLampB']);
  state.sluicesOpen = new Set(['sluiceA', 'sluiceB', 'sluiceC']);
  state.marks = 12;
  state.clicks = 38;
  state.hints = 1;
  state.dawnSeconds = 0;
  state.startedAt = performance.now() - 184000;
  state.finishedAt = performance.now();
  state.player.x = 730;
  state.player.targetX = 730;
  setDialogue(state, 'Dawn receipt', 'The bell rings over lit water: 7 lamps, 3 sluices, 12 witness marks, and a crew that can walk home by light.');
}

export function stageShot(name, state) {
  if (name === 'cover') stageCover(state);
  else if (name === 'clock') stageClock(state);
  else if (name === 'gallery') stageGallery(state);
  else if (name === 'dawn') stageDawn(state);
  window.__SHOT_READY = true;
}
