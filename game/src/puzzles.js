import { addItem, burstParticles, hasItem, removeItem, scoreState, setDialogue, showToast } from './state.js';
import { lookText, talkToKeeper } from './dialogue.js';

function lightLamp(state, lampId, x, y) {
  if (!hasItem(state, 'oilFlask')) {
    setDialogue(state, 'Narrator', 'The lamp needs oil before it needs courage.');
    return;
  }
  if (!hasItem(state, 'reedWick') && lampId !== 'mouthLamp') {
    setDialogue(state, 'Narrator', 'The old wick is ash. A reed wick would take the oil properly.');
    return;
  }
  if (lampId === 'galleryLampB' && !hasItem(state, 'wetRope')) {
    setDialogue(state, 'Narrator', 'The high niche is too close to the dry winch rope. Wet rope would make this safe.');
    return;
  }
  if (!state.lampsLit.has(lampId)) {
    state.lampsLit.add(lampId);
    state.marks = Math.min(12, state.marks + 1);
    burstParticles(state, x, y, '#ffd166', 24);
    showToast(state, `Lamp lit ${state.lampsLit.size}/7`);
    setDialogue(state, 'Narrator', `Oil, wick, flame. Lamp ${state.lampsLit.size} of 7 answers the dark.`);
  } else {
    setDialogue(state, 'Narrator', 'That lamp already burns cleanly.');
  }
}

function openSluice(state, sluiceId, x, y) {
  if (!state.flags.bowlRead) {
    setDialogue(state, 'Narrator', 'Turning now could tear the gate. The fenjaan bowl must name the safe minute first.');
    return;
  }
  if (!state.flags.sealStamped) {
    setDialogue(state, 'Narrator', 'The lock respects a witnessed seal. Stamp the clay seal in the clock room.');
    return;
  }
  if (!hasItem(state, 'brassKey')) {
    setDialogue(state, 'Narrator', 'The wheel lock wants the brass key.');
    return;
  }
  if (!state.sluicesOpen.has(sluiceId)) {
    state.sluicesOpen.add(sluiceId);
    state.marks = Math.min(12, state.marks + 2);
    burstParticles(state, x, y, '#7dd3fc', 28);
    showToast(state, `Sluice free ${state.sluicesOpen.size}/3`);
    setDialogue(state, 'Narrator', 'Key, seal, safe minute: the wheel turns without tearing the gate.');
  } else {
    setDialogue(state, 'Narrator', 'That sluice already runs clear.');
  }
}

export function useHotspot(state, hotspot) {
  const x = hotspot.x + hotspot.w / 2;
  const y = hotspot.y + hotspot.h / 2;
  if (hotspot.exit) {
    state.sceneId = hotspot.exit;
    state.player.x = hotspot.exit === 'mouth' ? 760 : 150;
    state.player.targetX = state.player.x;
    setDialogue(state, 'Narrator', `You step into the ${hotspot.label.toLowerCase()}.`);
    return;
  }
  switch (hotspot.id) {
    case 'keeper':
      talkToKeeper(state);
      break;
    case 'reedBasket':
      if (!state.flags.wickTaken) {
        state.flags.wickTaken = true;
        addItem(state, 'reedWick');
        state.marks = Math.min(12, state.marks + 1);
        showToast(state, 'Took reed wick');
        setDialogue(state, 'Narrator', 'You take a clean reed wick. It smells faintly of river mud and patience.');
      } else setDialogue(state, 'Narrator', lookText(hotspot.id, state));
      break;
    case 'channel':
      if (hasItem(state, 'copperCup')) {
        state.flags.cupFilled = true;
        showToast(state, 'Copper cup filled');
        setDialogue(state, 'Narrator', 'You fill the copper cup at the bright channel. Now the fenjaan bowl can tell its minute.');
      } else setDialogue(state, 'Narrator', 'The channel runs bright and cold. A measuring cup would make it speak.');
      break;
    case 'winch':
      if (!state.flags.ropeTaken) {
        state.flags.ropeTaken = true;
        addItem(state, 'wetRope');
        showToast(state, 'Took wet rope');
        setDialogue(state, 'Narrator', 'You wet the spare rope in the channel. It will not spark near lamp oil.');
      } else setDialogue(state, 'Narrator', lookText(hotspot.id, state));
      break;
    case 'fenjaan':
      if (state.flags.cupFilled) {
        state.flags.bowlRead = true;
        state.marks = Math.min(12, state.marks + 2);
        burstParticles(state, x, y, '#7dd3fc', 20);
        setDialogue(state, 'Narrator', 'The bowl fills, hesitates, and sinks cleanly. The safe minute is marked: turn sluices only after this witness.');
      } else setDialogue(state, 'Narrator', 'The bowl floats empty. Fill Nima’s cup at the bright channel first.');
      break;
    case 'sealPress':
      if (state.flags.cupReturned) {
        state.flags.sealStamped = true;
        addItem(state, 'claySeal');
        state.marks = Math.min(12, state.marks + 2);
        showToast(state, 'Clay seal stamped');
        setDialogue(state, 'Narrator', 'The press stamps the clay seal. Nima’s trust is now a thing the locks can read.');
      } else setDialogue(state, 'Narrator', 'The press will not stamp an unwitnessed errand. Return the copper cup first.');
      break;
    case 'mouthLamp':
    case 'channelLampA':
    case 'clockLamp':
    case 'clockLampB':
    case 'galleryLampA':
    case 'galleryLampB':
    case 'channelLampB':
      lightLamp(state, hotspot.id, x, y);
      break;
    case 'sluiceA':
    case 'sluiceB':
    case 'sluiceC':
      openSluice(state, hotspot.id, x, y);
      break;
    case 'dawnBell':
      if (state.lampsLit.size >= 7 && state.sluicesOpen.size >= 3 && state.flags.cupReturned) {
        state.flags.ending = true;
        state.sceneId = 'dawn';
        state.finishedAt = performance.now();
        setDialogue(state, 'Dawn receipt', `The bell rings over lit water. Final score ${scoreState(state)}: lamps ${state.lampsLit.size}/7, sluices ${state.sluicesOpen.size}/3, marks ${state.marks}/12.`);
      } else {
        setDialogue(state, 'Narrator', `The bell waits for proof: lamps ${state.lampsLit.size}/7, sluices ${state.sluicesOpen.size}/3, and Nima’s cup ${state.flags.cupReturned ? 'returned' : 'still out'}.`);
      }
      break;
    case 'restartBell':
      setDialogue(state, 'Dawn receipt', 'The receipt remains. Refresh the page to walk the water road again.');
      break;
    default:
      setDialogue(state, 'Narrator', lookText(hotspot.id, state));
  }
}

export function giveItemToHotspot(state, hotspot) {
  if (hotspot.id === 'keeper' && state.selectedItem === 'copperCup') {
    if (!state.flags.bowlRead) {
      setDialogue(state, 'Keeper Nima', 'Not yet. A returned cup should carry a measured minute, not just good intentions.');
      return;
    }
    state.flags.cupReturned = true;
    removeItem(state, 'copperCup');
    state.marks = Math.min(12, state.marks + 2);
    showToast(state, 'Cup returned');
    setDialogue(state, 'Keeper Nima', 'There. A cup returned is a promise kept. Stamp the seal; the locks will know your hands now.');
    return;
  }
  if (hotspot.id.includes('Lamp') && (state.selectedItem === 'oilFlask' || state.selectedItem === 'reedWick')) {
    useHotspot(state, hotspot);
    return;
  }
  if (hotspot.id.startsWith('sluice') && state.selectedItem === 'brassKey') {
    useHotspot(state, hotspot);
    return;
  }
  setDialogue(state, 'Narrator', 'That pairing tells no story. Try the object where the scene has already hinted it belongs.');
}

export function applyVerb(state, hotspot) {
  if (!hotspot) {
    setDialogue(state, 'Narrator', 'The painted scene answers best where the cursor brightens.');
    return;
  }
  if (state.verb === 'look') {
    setDialogue(state, 'Narrator', lookText(hotspot.id, state));
    return;
  }
  if (state.verb === 'talk') {
    if (hotspot.id === 'keeper') talkToKeeper(state);
    else setDialogue(state, 'Narrator', 'It does not answer in words, but its wear tells a story.');
    return;
  }
  if (state.verb === 'give') {
    giveItemToHotspot(state, hotspot);
    return;
  }
  useHotspot(state, hotspot);
}
