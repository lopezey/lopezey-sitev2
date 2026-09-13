export type RotationState = {
  visible: boolean;
  paused: boolean;
  hidden: boolean;
  reducedMotion: boolean;
};

export function shouldRotate(state: RotationState) {
  return (
    state.visible &&
    !state.paused &&
    !state.hidden &&
    !state.reducedMotion
  );
}

export function wrappedIndex(index: number, delta: number, count: number) {
  if (count <= 0) return -1;
  return (index + delta + count) % count;
}
