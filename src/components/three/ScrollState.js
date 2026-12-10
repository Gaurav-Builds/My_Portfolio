// Shared scroll state read directly inside R3F useFrame at 60-120fps without React re-renders.
export const scrollState = {
  targetProgress: 0, // 0..1 from Lenis / window scroll
  progress: 0, // Damped progress for silky 3D motion
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
};

// Map 0..1 progress cleanly to the 6 chapters & 6 tunnel projects
export function getActiveChapter(progress) {
  if (progress < 0.12) return 'intro';
  if (progress < 0.26) return 'billboard';
  if (progress < 0.61) return 'projects';
  if (progress < 0.75) return 'stack';
  if (progress < 0.91) return 'resume';
  return 'finale';
}

export function getActiveProjectIndex(progress) {
  // Projects span 0.26 .. 0.61 across 6 episodes
  if (progress < 0.25 || progress > 0.62) return -1;
  const local = (progress - 0.26) / 0.35;
  const idx = Math.floor(local * 6);
  return Math.max(0, Math.min(5, idx));
}
