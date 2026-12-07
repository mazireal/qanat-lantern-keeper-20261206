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
  state.flags.flintTaken = true;
  state.flags.clue1 = true;
  state.flags.clue2 = true;
  state.flags.clue3 = true;
  state.flags.tabletGiven = true;
  state.flags.saraMet = true;
  addItem(state, 'reedWick');
  addItem(state, 'wetRope');
  addItem(state, 'claySeal');
  addItem(state, 'flintStone');
  addItem(state, 'waxTablet');
  addItem(state, 'reedKey');
  state.lampsLit = new Set(['mouthLamp', 'channelLampA', 'archLamp', 'wellLamp', 'clockLamp', 'galleryLampA', 'galleryLampC']);
  state.sluicesOpen = new Set(['sluiceA', 'sluiceB']);
  state.marks = 14;
  state.clicks = 31;
  state.dawnSeconds = 12 * 60 + 40;
  state.player.x = 560;
  state.player.targetX = 560;
  state.player.y = 408;
  state.player.targetY = 408;
  state.hoverHotspot = { id: 'archLamp', label: 'Arch lamp', x: 300, y: 210, w: 80, h: 110 };
  setDialogue(state, 'Keeper Nima', 'Seven lamps answer, two sluices run clear, the dial’s three clues are found, and the cup came back. Finish the water road before dawn.');
}

function stageClock(state) {
  state.sceneId = 'clock';
  state.flags.metKeeper = true;
  state.flags.cupFilled = true;
  state.flags.bowlRead = true;
  state.flags.saraMet = true;
  state.flags.tabletGiven = true;
  state.flags.clue1 = true;
  state.flags.clue2 = true;
  addItem(state, 'copperCup');
  addItem(state, 'reedWick');
  addItem(state, 'waxTablet');
  addItem(state, 'flintStone');
  state.lampsLit = new Set(['mouthLamp', 'clockLamp', 'stairLamp']);
  state.marks = 9;
  state.clicks = 24;
  state.dawnSeconds = 11 * 60 + 5;
  state.player.x = 360;
  state.player.targetX = 360;
  state.hoverHotspot = { id: 'mosaicDial', label: 'Mosaic dial', x: 600, y: 170, w: 170, h: 150 };
  setDialogue(state, 'Apprentice Sara', 'Your tablet holds my mark. The dial wants the kiln’s ash and the bowl’s minute beside it: 7-2-3.');
}

function stageGallery(state) {
  state.sceneId = 'gallery';
  state.flags.metKeeper = true;
  state.flags.cupReturned = true;
  state.flags.bowlRead = true;
  state.flags.sealStamped = true;
  state.flags.dialSolved = true;
  state.flags.clue1 = true;
  state.flags.clue2 = true;
  state.flags.clue3 = true;
  addItem(state, 'reedWick');
  addItem(state, 'wetRope');
  addItem(state, 'claySeal');
  addItem(state, 'flintStone');
  addItem(state, 'waxTablet');
  addItem(state, 'reedKey');
  state.lampsLit = new Set(['mouthLamp', 'channelLampA', 'archLamp', 'wellLamp', 'clockLamp', 'clockLampB', 'stairLamp', 'galleryLampA', 'galleryLampB', 'galleryLampC']);
  state.sluicesOpen = new Set(['sluiceA', 'sluiceB', 'sluiceC']);
  state.marks = 17;
  state.clicks = 44;
  state.dawnSeconds = 6 * 60 + 20;
  state.player.x = 620;
  state.player.targetX = 620;
  state.hoverHotspot = { id: 'sluiceD', label: 'East sluice wheel', x: 860, y: 380, w: 84, h: 84 };
  setDialogue(state, 'Narrator', 'Key, seal, safe minute, dial 7-2-3: three sluices sing, ten lamps burn, and the east wheel waits for the reed key.');
}

function stageDawn(state) {
  state.sceneId = 'dawn';
  state.flags.metKeeper = true;
  state.flags.cupReturned = true;
  state.flags.bowlRead = true;
  state.flags.sealStamped = true;
  state.flags.dialSolved = true;
  state.flags.clue1 = true;
  state.flags.clue2 = true;
  state.flags.clue3 = true;
  state.flags.ending = true;
  addItem(state, 'brassKey');
  addItem(state, 'oilFlask');
  addItem(state, 'reedWick');
  addItem(state, 'wetRope');
  addItem(state, 'claySeal');
  addItem(state, 'flintStone');
  addItem(state, 'waxTablet');
  addItem(state, 'reedKey');
  state.lampsLit = new Set(['mouthLamp', 'channelLampA', 'archLamp', 'wellLamp', 'clockLamp', 'clockLampB', 'stairLamp', 'galleryLampA', 'galleryLampB', 'channelLampB', 'galleryLampC', 'gateLamp']);
  state.sluicesOpen = new Set(['sluiceA', 'sluiceB', 'sluiceC', 'sluiceD']);
  state.marks = 20;
  state.clicks = 52;
  state.hints = 1;
  state.dawnSeconds = 3 * 60 + 12;
  state.startedAt = performance.now() - 184000;
  state.finishedAt = performance.now();
  state.player.x = 730;
  state.player.targetX = 730;
  setDialogue(state, 'Dawn receipt', 'The bell rings over lit water: 12 lamps, 4 sluices, 3 clues, dial 7-2-3, 20 witness marks, and a crew that can walk home by light.');
}

export function stageShot(name, state) {
  if (name === 'cover') stageCover(state);
  else if (name === 'clock') stageClock(state);
  else if (name === 'gallery') stageGallery(state);
  else if (name === 'dawn') stageDawn(state);
  window.__SHOT_READY = true;
}
