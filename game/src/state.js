export const ITEMS = {
  brassKey: { id: 'brassKey', name: 'Brass key', icon: '⚿', blurb: 'A heavy key for sluice locks.' },
  oilFlask: { id: 'oilFlask', name: 'Oil flask', icon: '◍', blurb: 'Sesame oil for dry lamp wicks.' },
  reedWick: { id: 'reedWick', name: 'Reed wick', icon: '≋', blurb: 'A fresh wick cut from channel reeds.' },
  copperCup: { id: 'copperCup', name: 'Copper cup', icon: '◡', blurb: 'Keeper Nima’s measuring cup.' },
  claySeal: { id: 'claySeal', name: 'Clay seal', icon: '⬢', blurb: 'A stamped permit for the lower gallery.' },
  wetRope: { id: 'wetRope', name: 'Wet rope', icon: '∿', blurb: 'Rope that will not burn near lamp oil.' },
};

export function createState() {
  return {
    sceneId: 'mouth',
    verb: 'look',
    selectedItem: null,
    inventory: ['brassKey', 'oilFlask'],
    player: { x: 430, y: 408, targetX: 430, targetY: 408, facing: 1, walkPhase: 0 },
    lampsLit: new Set(),
    sluicesOpen: new Set(),
    marks: 0,
    clicks: 0,
    hints: 0,
    dawnSeconds: 14 * 60,
    flags: {
      metKeeper: false,
      cupFilled: false,
      cupReturned: false,
      sealStamped: false,
      bowlRead: false,
      ropeTaken: false,
      wickTaken: false,
      ending: false,
    },
    dialogue: {
      speaker: 'Narrator',
      text: 'Dusk settles over the qanat mouth. Seven lamps should guide the water crew home.',
      choices: [],
    },
    toast: '',
    toastUntil: 0,
    particles: [],
    hoverHotspot: null,
    pendingAction: null,
    startedAt: performance.now(),
    finishedAt: null,
  };
}

export function addItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function scoreState(state) {
  const lampPoints = state.lampsLit.size * 120;
  const sluicePoints = state.sluicesOpen.size * 180;
  const markPoints = state.marks * 40;
  const hintPenalty = state.hints * 15;
  const clickPenalty = Math.max(0, state.clicks - 40) * 2;
  return Math.max(0, lampPoints + sluicePoints + markPoints - hintPenalty - clickPenalty);
}

export function questLines(state) {
  const lines = [];
  lines.push(state.flags.metKeeper ? 'Keeper Nima trusts your errand.' : 'Ask Keeper Nima about the dark lamps.');
  lines.push(state.flags.cupReturned ? 'The copper cup is back in Nima’s hand.' : 'Return Nima’s copper cup after measuring the flow.');
  lines.push(state.flags.bowlRead ? 'The water-clock bowl shows the safe minute.' : 'Read the fenjaan bowl in the clock room.');
  lines.push(`Lamps lit: ${state.lampsLit.size}/7. Sluices free: ${state.sluicesOpen.size}/3.`);
  return lines;
}

export function questText(state) {
  if (state.flags.ending) return 'Dawn receipt complete: the crew can follow the lit water road.';
  if (!state.flags.metKeeper) return 'Ask Keeper Nima why the lower lamps went dark.';
  if (!state.flags.cupReturned) return 'Fill the copper cup at the channel, read the bowl, then return the cup.';
  if (!state.flags.sealStamped) return 'Stamp the clay seal in the clock room before opening locked sluices.';
  if (state.lampsLit.size < 7) return 'Oil and wick the lamp niches; wet rope makes the high niches safe.';
  if (state.sluicesOpen.size < 3) return 'Use the brass key and the bowl’s safe minute on the sluice wheels.';
  return 'Return to the qanat mouth and ring the dawn bell.';
}

export function setDialogue(state, speaker, text, choices = []) {
  state.dialogue = { speaker, text, choices };
}

export function showToast(state, text) {
  state.toast = text;
  state.toastUntil = performance.now() + 2600;
}

export function burstParticles(state, x, y, color, count = 18) {
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * (18 + (i % 5) * 7),
      vy: Math.sin(angle) * (14 + (i % 4) * 6) - 18,
      life: 0,
      maxLife: 0.7 + (i % 4) * 0.12,
      color,
      size: 2 + (i % 3),
    });
  }
}
