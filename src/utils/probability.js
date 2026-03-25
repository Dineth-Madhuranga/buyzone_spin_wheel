// Segment layout (6 segments, 60° each, starting from top going CW)
// Indices: 0=Green, 1=Red, 2=Green, 3=Red, 4=Green, 5=Red
export const SEGMENTS = [
  { label: ['WIN'], isWin: true, color: '#db2777', rim: '#f472b6', text: '#ffffff' }, // Pink
  { label: ['GAME', 'OVER'], isWin: false, color: '#4b5563', rim: '#9ca3af', text: '#ffffff' }, // Gray
  { label: ['WIN'], isWin: true, color: '#be185d', rim: '#f472b6', text: '#ffffff' }, // Pink dark
  { label: ['GAME', 'OVER'], isWin: false, color: '#374151', rim: '#9ca3af', text: '#ffffff' }, // Gray dark
  { label: ['WIN'], isWin: true, color: '#9d174d', rim: '#f9a8d4', text: '#ffffff' }, // Pink darker
  { label: ['GAME', 'OVER'], isWin: false, color: '#1f2937', rim: '#d1d5db', text: '#ffffff' }, // Gray darker
];

export const SEG_COUNT = SEGMENTS.length;        // 6
export const SEG_DEG = 360 / SEG_COUNT;        // 60°

/** Center angle of segment idx from top, going clockwise */
export function segCenterDeg(idx) {
  return idx * SEG_DEG + SEG_DEG / 2;
}

/**
 * Pre-determined outcome engine.
 * R in [0,100]:  R <= 40 → Win (green),  R > 40 → Loss (red)
 * Returns { isWin, segIdx, targetAngleDeg }
 */
export function determineOutcome() {
  const R = Math.random() * 100;
  const isWin = R <= 40;

  const candidates = SEGMENTS
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => s.isWin === isWin)
    .map(({ i }) => i);

  const segIdx = candidates[Math.floor(Math.random() * candidates.length)];

  // Random landing within segment — keep 5° margin from edges
  const margin = 5;
  const offset = (Math.random() - 0.5) * (SEG_DEG - margin * 2);
  const targetAngleDeg = segCenterDeg(segIdx) + offset;

  return { isWin, segIdx, targetAngleDeg };
}

/**
 * Given current cumulative rotation (degrees) and desired target angle,
 * compute the new cumulative rotation to land pointer (top = 0°) on target.
 *
 * Total Rotation = currentRotation + extraSpins×360 + correction
 */
export function computeNewRotation(currentRotation, targetAngleDeg, extraSpins = 6) {
  // Wheel needs to rotate so targetAngleDeg is under the pointer.
  // The pointer is at 0 degrees (top).
  // If we want angle A to be at the top after spinning clockwise,
  // the total rotation needed from 0 is 360 - A.
  // We add this to our base rotation (current + extra spins) aligned to 0.

  const currentBase = currentRotation - (currentRotation % 360);
  const targetRotation = currentBase + (extraSpins * 360) + (360 - targetAngleDeg);

  return targetRotation;
}

