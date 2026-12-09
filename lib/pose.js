// Shared "pose" of the watch. Pages only change `target`;
// WatchCanvas smoothly chases it every frame (so nothing ever jumps).
export const TAU = Math.PI * 2;

export const DEFAULT_POSE = {
  rotX: 0.12, rotY: -0.5, rotZ: 0,   // rotation (radians)
  x: 0, y: 0, scale: 1,              // position / size in the 3D scene
  camZ: 8.5,                         // camera distance (smaller = zoom in)
  sweep: -1.4, glow: 0,              // display light sweep + glow
  float: 1, shadow: 1, fade: 1,      // idle floating, shadow strength, opacity
  tiltX: 0, tiltY: 0, zoom: 1,       // mouse hover effects (Buy page)
};

export const target = { ...DEFAULT_POSE };
export const current = { ...DEFAULT_POSE };

// strap colour persists across pages; focus = which part glows
export const style = { strap: '#17171b', focus: 'none' };

export const BG = {
  dark: { '--c1': '#08080a', '--c2': '#1b1814' },
  champagne: { '--c1': '#cdb68f', '--c2': '#efe3cc' },
};

export function setPose(p = {}) {
  Object.assign(target, DEFAULT_POSE, p);
  // take the shortest way round so the watch never spins 360° by accident
  current.rotY += Math.round((target.rotY - current.rotY) / TAU) * TAU;
  style.focus = 'none';
}
