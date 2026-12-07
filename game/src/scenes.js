export const SCENES = {
  mouth: {
    id: 'mouth',
    name: 'Qanat Mouth at Dusk',
    walkY: 408,
    hotspots: [
      { id: 'keeper', label: 'Keeper Nima', verb: 'talk', x: 150, y: 300, w: 92, h: 150, walkX: 250, walkY: 410 },
      { id: 'winch', label: 'Rope winch', verb: 'use', x: 612, y: 252, w: 150, h: 128, walkX: 640, walkY: 412 },
      { id: 'mouthLamp', label: 'Mouth lamp', verb: 'use', x: 742, y: 210, w: 86, h: 118, walkX: 720, walkY: 410 },
      { id: 'channelLampA', label: 'Channel lamp', verb: 'use', x: 478, y: 340, w: 84, h: 104, walkX: 520, walkY: 412 },
      { id: 'archLamp', label: 'Arch lamp', verb: 'use', x: 300, y: 210, w: 80, h: 110, walkX: 330, walkY: 412 },
      { id: 'wellLamp', label: 'Well lamp', verb: 'use', x: 560, y: 300, w: 78, h: 100, walkX: 590, walkY: 414 },
      { id: 'oldKiln', label: 'Old kiln', verb: 'use', x: 40, y: 300, w: 110, h: 120, walkX: 120, walkY: 414 },
      { id: 'reedBasket', label: 'Reed basket', verb: 'look', x: 330, y: 360, w: 118, h: 76, walkX: 390, walkY: 414 },
      { id: 'channel', label: 'Water channel', verb: 'use', x: 430, y: 438, w: 360, h: 54, walkX: 560, walkY: 416 },
      { id: 'clockDoor', label: 'Clock-room door', verb: 'use', x: 832, y: 250, w: 96, h: 190, walkX: 800, walkY: 412, exit: 'clock' },
      { id: 'dawnBell', label: 'Dawn bell', verb: 'use', x: 70, y: 150, w: 86, h: 110, walkX: 150, walkY: 410 },
    ],
  },
  clock: {
    id: 'clock',
    name: 'Water-Clock Room',
    walkY: 414,
    hotspots: [
      { id: 'fenjaan', label: 'Fenjaan bowl', verb: 'use', x: 390, y: 286, w: 190, h: 112, walkX: 480, walkY: 416 },
      { id: 'mosaicDial', label: 'Mosaic dial', verb: 'use', x: 600, y: 170, w: 170, h: 150, walkX: 660, walkY: 414 },
      { id: 'apprentice', label: 'Apprentice Sara', verb: 'talk', x: 700, y: 330, w: 80, h: 130, walkX: 700, walkY: 416 },
      { id: 'stairLamp', label: 'Stair lamp', verb: 'use', x: 170, y: 140, w: 78, h: 108, walkX: 210, walkY: 416 },
      { id: 'sealPress', label: 'Seal press', verb: 'use', x: 150, y: 320, w: 150, h: 112, walkX: 240, walkY: 416 },
      { id: 'clockLamp', label: 'Clock lamp', verb: 'use', x: 822, y: 210, w: 82, h: 116, walkX: 790, walkY: 414 },
      { id: 'clockLampB', label: 'Dial lamp', verb: 'use', x: 558, y: 340, w: 84, h: 104, walkX: 600, walkY: 414 },
      { id: 'mouthDoor', label: 'Qanat mouth', verb: 'use', x: 36, y: 250, w: 88, h: 190, walkX: 130, walkY: 414, exit: 'mouth' },
      { id: 'galleryDoor', label: 'Sluice gallery', verb: 'use', x: 850, y: 300, w: 84, h: 150, walkX: 810, walkY: 414, exit: 'gallery' },
    ],
  },
  gallery: {
    id: 'gallery',
    name: 'Sluice Gallery',
    walkY: 416,
    hotspots: [
      { id: 'sluiceA', label: 'North sluice wheel', verb: 'use', x: 120, y: 250, w: 132, h: 132, walkX: 190, walkY: 416 },
      { id: 'sluiceB', label: 'Middle sluice wheel', verb: 'use', x: 414, y: 238, w: 132, h: 132, walkX: 480, walkY: 416 },
      { id: 'sluiceC', label: 'South sluice wheel', verb: 'use', x: 708, y: 250, w: 132, h: 132, walkX: 770, walkY: 416 },
      { id: 'sluiceD', label: 'East sluice wheel', verb: 'use', x: 860, y: 380, w: 84, h: 84, walkX: 830, walkY: 418 },
      { id: 'galleryLampA', label: 'Gallery lamp', verb: 'use', x: 292, y: 190, w: 78, h: 112, walkX: 330, walkY: 416 },
      { id: 'galleryLampB', label: 'High lamp', verb: 'use', x: 590, y: 176, w: 78, h: 112, walkX: 620, walkY: 416 },
      { id: 'channelLampB', label: 'Channel lamp', verb: 'use', x: 458, y: 378, w: 84, h: 72, walkX: 500, walkY: 416 },
      { id: 'galleryLampC', label: 'Low lamp', verb: 'use', x: 210, y: 360, w: 76, h: 100, walkX: 250, walkY: 418 },
      { id: 'gateLamp', label: 'Gate lamp', verb: 'use', x: 640, y: 360, w: 76, h: 100, walkX: 670, walkY: 418 },
      { id: 'toolNiche', label: 'Tool niche', verb: 'use', x: 20, y: 180, w: 90, h: 90, walkX: 90, walkY: 416 },
      { id: 'darkChannel', label: 'Dark channel', verb: 'look', x: 350, y: 438, w: 300, h: 54, walkX: 500, walkY: 418 },
      { id: 'clockReturn', label: 'Clock room', verb: 'use', x: 36, y: 300, w: 84, h: 150, walkX: 120, walkY: 416, exit: 'clock' },
    ],
  },
  dawn: {
    id: 'dawn',
    name: 'Dawn Receipt',
    walkY: 408,
    hotspots: [
      { id: 'receiptBoard', label: 'Dawn receipt', verb: 'look', x: 300, y: 150, w: 360, h: 250, walkX: 480, walkY: 410 },
      { id: 'restartBell', label: 'Ring again', verb: 'use', x: 760, y: 300, w: 120, h: 120, walkX: 760, walkY: 410 },
    ],
  },
};

export function sceneById(sceneId) {
  return SCENES[sceneId] ?? SCENES.mouth;
}

export function hotspotAt(scene, x, y) {
  return scene.hotspots.find((hotspot) => x >= hotspot.x && x <= hotspot.x + hotspot.w && y >= hotspot.y && y <= hotspot.y + hotspot.h) ?? null;
}

export function lampIdsForScene(sceneId) {
  if (sceneId === 'mouth') return ['mouthLamp', 'channelLampA', 'archLamp', 'wellLamp'];
  if (sceneId === 'clock') return ['clockLamp', 'clockLampB', 'stairLamp'];
  if (sceneId === 'gallery') return ['galleryLampA', 'galleryLampB', 'channelLampB', 'galleryLampC', 'gateLamp'];
  return [];
}

export function allLampIds() {
  return ['mouthLamp', 'channelLampA', 'archLamp', 'wellLamp', 'clockLamp', 'clockLampB', 'stairLamp', 'galleryLampA', 'galleryLampB', 'channelLampB', 'galleryLampC', 'gateLamp'];
}

/* Cold lamps: their wicks sat unlit for a season and need a struck flint. */
export const COLD_LAMPS = new Set(['archLamp', 'wellLamp', 'stairLamp', 'galleryLampC', 'gateLamp']);
