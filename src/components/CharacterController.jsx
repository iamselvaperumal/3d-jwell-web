import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import useCharacterMovement from "../hooks/useCharacterMovement";
import {
  INITIAL_CHARACTER_POSITION,
  INITIAL_CHARACTER_ROTATION,
  useMovementStore,
} from "../store/movementStore";

function CharacterController({ resetSignal }) {
  const characterRef = useRef(null);
  const movement = useMovementStore((state) => state.movement);
  const moveTarget = useMovementStore((state) => state.moveTarget);
  const setCharacterTransform = useMovementStore(
    (state) => state.setCharacterTransform,
  );
  const resetMovement = useMovementStore((state) => state.resetMovement);
  const { moveCharacter, moveCharacterToTarget } = useCharacterMovement();

  useEffect(() => {
    if (!characterRef.current) {
      return;
    }

    characterRef.current.position.fromArray(INITIAL_CHARACTER_POSITION);
    characterRef.current.rotation.y = INITIAL_CHARACTER_ROTATION;
    resetMovement();
  }, [resetMovement, resetSignal]);

  useFrame((_, delta) => {
    if (!characterRef.current) {
      return;
    }

    const safeDelta = Math.min(delta, 0.05);
    characterRef.current.rotation.y =
      useMovementStore.getState().characterRotation;
    if (moveTarget) {
      moveCharacterToTarget(characterRef.current, moveTarget, safeDelta);
    } else {
      moveCharacter(characterRef.current, movement, safeDelta);
    }
    setCharacterTransform(
      characterRef.current.position,
      characterRef.current.rotation.y,
    );
  });

  return <group ref={characterRef} visible={false} />;
}

export default CharacterController;
