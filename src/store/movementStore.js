import { create } from "zustand";

const INITIAL_CHARACTER_POSITION = [30, 0, 2.55];
const INITIAL_CHARACTER_ROTATION = Math.PI;

const useMovementStore = create((set) => ({
  movement: { x: 0, y: 0 },
  moveTarget: null,
  viewYawOffset: 0,
  isMoving: false,
  characterPosition: INITIAL_CHARACTER_POSITION,
  characterRotation: INITIAL_CHARACTER_ROTATION,
  setMovement: (movement) =>
    set((state) => {
      const isMoving = Math.hypot(movement.x, movement.y) > 0.08;

      return {
        movement,
        moveTarget: isMoving ? null : state.moveTarget,
        isMoving,
      };
    }),
  setMoveTarget: (moveTarget) =>
    set({
      moveTarget,
      movement: { x: 0, y: 0 },
      isMoving: Boolean(moveTarget),
    }),
  clearMoveTarget: () => set({ moveTarget: null, isMoving: false }),
  setCharacterTransform: (position, rotation) =>
    set({
      characterPosition: [position.x, position.y, position.z],
      characterRotation: rotation,
    }),
  turnCharacter: (yawDelta) =>
    set((state) => ({
      characterRotation: state.characterRotation + yawDelta,
      viewYawOffset: 0,
    })),
  setViewYawOffset: (viewYawOffset) => set({ viewYawOffset }),
  resetMovement: () =>
    set({
      movement: { x: 0, y: 0 },
      moveTarget: null,
      viewYawOffset: 0,
      isMoving: false,
      characterPosition: INITIAL_CHARACTER_POSITION,
      characterRotation: INITIAL_CHARACTER_ROTATION,
    }),
}));

export {
  INITIAL_CHARACTER_POSITION,
  INITIAL_CHARACTER_ROTATION,
  useMovementStore,
};
