import { addItem, burstParticles, clueCount, hasItem, removeItem, scoreState, setDialogue, showToast } from './state.js';
import { COLD_LAMPS } from './scenes.js';
import { lookText, talkToApprentice, talkToKeeper } from './dialogue.js';

function lightLamp(state, lampId, x, y) {
  if (!hasItem(state, 'oilFlask')) {
    setDialogue(state, 'Narrator', 'The lamp needs oil before it needs courage.');
    return;
  }
  if (!hasItem(state, 'reedWick') && lampId !== 'mouthLamp') {
    setDialogue(state, 'Narrator', 'The old wick is ash. A reed wick would take the oil properly.');
    return;
  }
  if (COLD_LAMPS.has(lampId) && !hasItem(state, 'flintStone')) {
    setDialogue(state, 'Narrator', 'This wick sat cold all season. Oil alone will not wake it; a struck flint would. The old kiln holds one.');
    return;
  }
  if (lampId === 'galleryLampB' && !hasItem(state, 'wetRope')) {
    setDialogue(state, 'Narrator', 'The high niche is too close to the dry winch rope. Wet rope would make this safe.');
    return;
  }
  if (!state.lampsLit.has(lampId)) {
    state.lampsLit.add(lampId);
    state.marks = Math.min(20, state.marks + 1);
    burstParticles(state, x, y, '#ffd166', 24);
    showToast(state, `Lamp lit ${state.lampsLit.size}/12`);
    setDialogue(state, 'Narrator', `Oil, wick, flame. Lamp ${state.lampsLit.size} of 12 answers the dark.`);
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
  if (sluiceId === 'sluiceD') {
    if (!state.flags.dialSolved) {
      setDialogue(state, 'Narrator', 'The east wheel is small and proud: it turns only when the mosaic dial is set to 7-2-3.');
      return;
    }
    if (!hasItem(state, 'reedKey')) {
      setDialogue(state, 'Narrator', 'The east lock is too light for brass. A reed key from the tool niche would fit it.');
      return;
    }
  } else if (!hasItem(state, 'brassKey')) {
    setDialogue(state, 'Narrator', 'The wheel lock wants the brass key.');
    return;
  }
  if (!state.sluicesOpen.has(sluiceId)) {
    state.sluicesOpen.add(sluiceId);
    state.marks = Math.min(20, state.marks + 2);
    burstParticles(state, x, y, '#7dd3fc', 28);
    showToast(state, `Sluice free ${state.sluicesOpen.size}/4`);
    setDialogue(state, 'Narrator', 'Key, seal, safe minute: the wheel turns without tearing the gate.');
  } else {
    setDialogue(state, 'Narrator', 'That sluice already runs clear.');
  }
}

function solveDial(state) {
  const missing = [];
  if (!state.flags.clue1) missing.push('Sara’s tablet mark');
  if (!state.flags.clue2) missing.push('the bowl’s minute mark');
  if (!state.flags.clue3) missing.push('the kiln’s ash mark');
  if (missing.length > 0) {
    setDialogue(state, 'Narrator', `The mosaic dial waits for three marks. Still missing: ${missing.join(', ')}.`);
    return;
  }
  if (!hasItem(state, 'waxTablet')) {
    setDialogue(state, 'Narrator', 'The three marks are known, but the dial wants them pressed in wax. Sara’s tablet holds them.');
    return;
  }
  if (!state.flags.dialSolved) {
    state.flags.dialSolved = true;
    state.marks = Math.min(20, state.marks + 2);
    burstParticles(state, 685, 245, '#facc15', 30);
    showToast(state, 'Dial set: 7-2-3');
    setDialogue(state, 'Narrator', 'Kiln seven, bowl two, tablet three: the mosaic dial turns, and the east wheel’s lock answers.');
  } else {
    setDialogue(state, 'Narrator', 'The dial rests at 7-2-3, its three marks in a row.');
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
    case 'apprentice':
      talkToApprentice(state);
      break;
    case 'mosaicDial':
      solveDial(state);
      break;
    case 'oldKiln':
      if (!state.flags.flintTaken) {
        state.flags.flintTaken = true;
        addItem(state, 'flintStone');
        state.flags.clue3 = true;
        state.marks = Math.min(20, state.marks + 2);
        showToast(state, 'Took flint stone — clue 3 of 3');
        setDialogue(state, 'Narrator', 'In the kiln’s ash: a flint stone, and one grey mark pressed deep — the third clue, a seven.');
      } else setDialogue(state, 'Narrator', lookText(hotspot.id, state));
      break;
    case 'toolNiche':
      if (!state.flags.reedKeyTaken) {
        state.flags.reedKeyTaken = true;
        addItem(state, 'reedKey');
        state.marks = Math.min(20, state.marks + 1);
        showToast(state, 'Took reed key');
        setDialogue(state, 'Narrator', 'From the tool niche, a light reed key. It fits a lock too small for brass.');
      } else setDialogue(state, 'Narrator', lookText(hotspot.id, state));
      break;
    case 'reedBasket':
      if (!state.flags.wickTaken) {
        state.flags.wickTaken = true;
        addItem(state, 'reedWick');
        state.marks = Math.min(20, state.marks + 1);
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
        state.marks = Math.min(20, state.marks + 2);
        burstParticles(state, x, y, '#7dd3fc', 20);
        setDialogue(state, 'Narrator', 'The bowl fills, hesitates, and sinks cleanly. The safe minute is marked: turn sluices only after this witness.');
      } else setDialogue(state, 'Narrator', 'The bowl floats empty. Fill Nima’s cup at the bright channel first.');
      break;
    case 'sealPress':
      if (state.flags.cupReturned) {
        state.flags.sealStamped = true;
        addItem(state, 'claySeal');
        state.marks = Math.min(20, state.marks + 2);
        showToast(state, 'Clay seal stamped');
        setDialogue(state, 'Narrator', 'The press stamps the clay seal. Nima’s trust is now a thing the locks can read.');
      } else setDialogue(state, 'Narrator', 'The press will not stamp an unwitnessed errand. Return the copper cup first.');
      break;
    case 'mouthLamp':
    case 'channelLampA':
    case 'archLamp':
    case 'wellLamp':
    case 'clockLamp':
    case 'clockLampB':
    case 'stairLamp':
    case 'galleryLampA':
    case 'galleryLampB':
    case 'channelLampB':
    case 'galleryLampC':
    case 'gateLamp':
      lightLamp(state, hotspot.id, x, y);
      break;
    case 'sluiceA':
    case 'sluiceB':
    case 'sluiceC':
    case 'sluiceD':
      openSluice(state, hotspot.id, x, y);
      break;
    case 'dawnBell':
      if (state.lampsLit.size >= 12 && state.sluicesOpen.size >= 4 && state.flags.cupReturned && state.flags.dialSolved) {
        state.flags.ending = true;
        state.sceneId = 'dawn';
        state.finishedAt = performance.now();
        setDialogue(state, 'Dawn receipt', `The bell rings over lit water. Final score ${scoreState(state)}: lamps ${state.lampsLit.size}/12, sluices ${state.sluicesOpen.size}/4, clues ${clueCount(state)}/3, marks ${state.marks}/20.`);
      } else {
        setDialogue(state, 'Narrator', `The bell waits for proof: lamps ${state.lampsLit.size}/12, sluices ${state.sluicesOpen.size}/4, clues ${clueCount(state)}/3, dial ${state.flags.dialSolved ? 'set' : 'unset'}, and Nima’s cup ${state.flags.cupReturned ? 'returned' : 'still out'}.`);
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
    state.marks = Math.min(20, state.marks + 2);
    showToast(state, 'Cup returned');
    setDialogue(state, 'Keeper Nima', 'There. A cup returned is a promise kept. Stamp the seal; the locks will know your hands now.');
    return;
  }
  if (hotspot.id === 'apprentice' && state.selectedItem === 'reedWick') {
    if (state.flags.tabletGiven) {
      setDialogue(state, 'Apprentice Sara', 'You already gave the wick, and the tablet is yours. The dial wants all three marks now.');
      return;
    }
    state.flags.tabletGiven = true;
    state.flags.clue1 = true;
    addItem(state, 'waxTablet');
    state.marks = Math.min(20, state.marks + 2);
    showToast(state, 'Wax tablet — clue 1 of 3');
    setDialogue(state, 'Apprentice Sara', 'A clean wick, as promised — she presses her mark into wax and hands the wick back. The first clue, a three. The kiln and the bowl hold the other two.');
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
    if (hotspot.id === 'mosaicDial' && state.flags.bowlRead && !state.flags.clue2) {
      state.flags.clue2 = true;
      state.marks = Math.min(20, state.marks + 1);
      showToast(state, 'Clue 2 of 3: the bowl’s minute');
      setDialogue(state, 'Narrator', 'Looking closely at the dial, the bowl’s sinking minute shows as a second mark: a two, pressed in blue glaze.');
      return;
    }
    setDialogue(state, 'Narrator', lookText(hotspot.id, state));
    return;
  }
  if (state.verb === 'talk') {
    if (hotspot.id === 'keeper') talkToKeeper(state);
    else if (hotspot.id === 'apprentice') talkToApprentice(state);
    else setDialogue(state, 'Narrator', 'It does not answer in words, but its wear tells a story.');
    return;
  }
  if (state.verb === 'give') {
    giveItemToHotspot(state, hotspot);
    return;
  }
  useHotspot(state, hotspot);
}
