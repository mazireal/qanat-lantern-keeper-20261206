import { addItem, hasItem, setDialogue, showToast } from './state.js';

export function talkToKeeper(state) {
  state.flags.metKeeper = true;
  if (!hasItem(state, 'copperCup') && !state.flags.cupReturned) {
    addItem(state, 'copperCup');
    setDialogue(state, 'Keeper Nima', 'The lower lamps drank their oil and went dark. Take my copper cup: measure the flow, read the fenjaan bowl, and bring the cup back. I remember a returned cup.', [
      { label: 'Why seven lamps?', action: 'keeperWhy' },
      { label: 'I will return it.', action: 'keeperPromise' },
    ]);
    showToast(state, 'Took copper cup');
    return;
  }
  if (state.flags.cupReturned && !state.flags.sealStamped) {
    setDialogue(state, 'Keeper Nima', 'You brought the cup back, so I trust your hands. Stamp the clay seal in the clock room; the sluice locks respect a witnessed seal.', [
      { label: 'What did the bowl say?', action: 'keeperBowl' },
    ]);
    return;
  }
  if (state.lampsLit.size >= 4 && state.sluicesOpen.size >= 1) {
    setDialogue(state, 'Keeper Nima', 'Four lamps and a free sluice already change the sound of the water. Keep going; dawn is a receipt, not a rumor.', [
      { label: 'Nearly there.', action: 'keeperNearly' },
    ]);
    return;
  }
  setDialogue(state, 'Keeper Nima', 'Oil first, wick second, flame last. A dry wick only smokes, and a locked wheel only complains.', [
    { label: 'Tell me about the bowl.', action: 'keeperBowl' },
  ]);
}

export function keeperChoice(state, action) {
  if (action === 'keeperWhy') {
    setDialogue(state, 'Keeper Nima', 'Seven lamps mark seven safe turns. Miss one and the crew walks by memory; memory is a poor lantern.', []);
    state.marks = Math.min(12, state.marks + 1);
    return;
  }
  if (action === 'keeperPromise') {
    setDialogue(state, 'Keeper Nima', 'Good. Fill it at the bright channel, not the dark one. The bowl sinks when the minute is safe.', []);
    return;
  }
  if (action === 'keeperBowl') {
    setDialogue(state, 'Keeper Nima', 'The fenjaan bowl floats, fills, and sinks. When it sinks cleanly, the sluice wheels may turn without tearing the gate.', []);
    return;
  }
  if (action === 'keeperNearly') {
    setDialogue(state, 'Keeper Nima', 'Then ring the dawn bell only when every lamp answers. A receipt with a dark corner is just an apology.', []);
  }
}

export function lookText(hotspotId, state) {
  const lines = {
    keeper: 'Keeper Nima watches the water the way other people watch weather.',
    winch: 'The winch rope is dry enough to spark. Wet rope would be safer near oil.',
    mouthLamp: state.lampsLit.has('mouthLamp') ? 'The mouth lamp burns with a steady sesame flame.' : 'The mouth lamp is dark; its wick is curled and thirsty.',
    channelLampA: state.lampsLit.has('channelLampA') ? 'The channel lamp doubles itself in the water.' : 'A low lamp by the bright channel; oil and wick would wake it.',
    reedBasket: 'Reeds, twine, and one clean wick are folded in the basket.',
    channel: 'The channel is bright here. A cup filled now will tell the truth.',
    clockDoor: 'A cedar door leads to the water-clock room.',
    dawnBell: 'The dawn bell is silent until the water road is lit.',
    fenjaan: state.flags.bowlRead ? 'The bowl sank cleanly: the safe minute is marked in blue glaze.' : 'A copper bowl floats in a basin. It sinks when its minute fills.',
    mosaicDial: 'The mosaic dial repeats one lesson: measure, witness, then turn.',
    sealPress: 'The seal press waits for clay, pressure, and a witnessed errand.',
    clockLamp: state.lampsLit.has('clockLamp') ? 'The clock lamp makes the mosaic dial readable.' : 'The clock lamp is dark, but its niche is within reach.',
    clockLampB: state.lampsLit.has('clockLampB') ? 'The dial lamp steadies the bowl’s shadow.' : 'A second lamp guards the dial; it wants a fresh wick.',
    sluiceA: state.sluicesOpen.has('sluiceA') ? 'The north sluice runs clear and even.' : 'The north wheel is locked and stiff with silt.',
    sluiceB: state.sluicesOpen.has('sluiceB') ? 'The middle sluice sings in a low, even note.' : 'The middle wheel needs the safe minute and a key.',
    sluiceC: state.sluicesOpen.has('sluiceC') ? 'The south sluice carries dawn-colored water.' : 'The south wheel is chained by habit more than iron.',
    galleryLampA: state.lampsLit.has('galleryLampA') ? 'The gallery lamp shows every wet footprint.' : 'This lamp needs oil and a fresh wick.',
    galleryLampB: state.lampsLit.has('galleryLampB') ? 'The high lamp turns the gallery into a road.' : 'The high lamp is reachable only with a safe rope.',
    channelLampB: state.lampsLit.has('channelLampB') ? 'The last channel lamp closes the dark gap.' : 'A low lamp at the gallery channel; the crew needs this light.',
    darkChannel: 'The dark channel is not evil; it is simply unlit and unmeasured.',
    receiptBoard: 'The board lists lamps, sluices, marks, clicks, hints, and the final score.',
  };
  return lines[hotspotId] ?? 'It looks usable, and the scene rewards a closer look.';
}
