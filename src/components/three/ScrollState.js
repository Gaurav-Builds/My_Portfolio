export const scrollState = {
  targetProgress: 0,
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
};

export function getActiveChapter(progress) {
  if (progress < 0.12) return 'intro';
  if (progress < 0.26) return 'billboard';
  if (progress < 0.63) return 'projects';
  if (progress < 0.76) return 'stack';
  if (progress < 0.91) return 'resume';
  return 'finale';
}

export function getActiveProjectIndex(progress) {
  if (progress < 0.25 || progress > 0.63) return -1;
  const local = (progress - 0.26) / 0.36;
  const idx = Math.floor(local * 8);
  return Math.max(0, Math.min(7, idx));
}
