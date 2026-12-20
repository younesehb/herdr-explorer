// The image window of a Cmd-clicked link (link.js): sized to the image once it is loaded, then − and + in its header
// make it smaller or bigger (Herdr windows cannot be resized with the mouse). Pure.
export const HEADER = 42, PAD = 32, STEP = 1.25;
const MIN = { w: 320, h: 220 }, ROOM = { w: 1100, h: 800 }, MAX = { w: 2400, h: 1600 };
const clamp = (v, lo, hi) => Math.round(Math.min(hi, Math.max(lo, v)));

// { width, height } of the window for an image of width × height at `scale` (1: the image fits in about 1100 × 800 and is
// never shown above its own size).
export function windowFor(width, height, scale = 1) {
  if (!(width > 0 && height > 0)) return null;
  const s = Math.min(1, (ROOM.w - PAD) / width, (ROOM.h - HEADER - PAD) / height) * scale;
  return { width: clamp(width * s + PAD, MIN.w, MAX.w), height: clamp(height * s + HEADER + PAD, MIN.h, MAX.h) };
}
