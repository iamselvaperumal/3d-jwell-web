import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useMovementStore } from "../store/movementStore";

const WALK_SPEED = 3.1;
const ACCELERATION = 7.5;
const STOP_DAMPING = 12;
const SHOWROOM_BOUNDS = {
  minX: 20,
  maxX: 36,
  minZ: -9.2,
  maxZ: 7.8,
};

function clampToShowroom(position) {
  position.x = THREE.MathUtils.clamp(
    position.x,
    SHOWROOM_BOUNDS.minX,
    SHOWROOM_BOUNDS.maxX,
  );
  position.z = THREE.MathUtils.clamp(
    position.z,
    SHOWROOM_BOUNDS.minZ,
    SHOWROOM_BOUNDS.maxZ,
  );

  return position;
}

function moveWithinShowroom(character, velocity, delta) {
  const nextPosition = character.position.clone();

  nextPosition.x += velocity.x * delta;
  nextPosition.z += velocity.z * delta;
  clampToShowroom(nextPosition);
  character.position.copy(nextPosition);
}

function useCharacterMovement() {
  const velocityRef = useRef(new THREE.Vector3());
  const targetPosition = useMemo(() => new THREE.Vector3(), []);

  const moveCharacter = (character, movement, delta) => {
    const velocity = velocityRef.current;
    const inputLength = Math.hypot(movement.x, movement.y);

    if (!character || inputLength <= 0.08) {
      velocity.lerp(new THREE.Vector3(), 1 - Math.exp(-STOP_DAMPING * delta));

      if (character && velocity.lengthSq() > 0.0001) {
        moveWithinShowroom(character, velocity, delta);
      }

      return false;
    }

    const currentRotation = character.rotation.y;
    const forward = new THREE.Vector3(
      Math.sin(currentRotation),
      0,
      Math.cos(currentRotation),
    );
    const right = new THREE.Vector3(forward.z, 0, -forward.x);
    const direction = new THREE.Vector3()
      .addScaledVector(right, movement.x)
      .addScaledVector(forward, movement.y)
      .normalize();
    const targetVelocity = direction.clone().multiplyScalar(WALK_SPEED);
    velocity.lerp(targetVelocity, 1 - Math.exp(-ACCELERATION * delta));

    moveWithinShowroom(character, velocity, delta);
    return true;
  };

  const moveCharacterToTarget = (character, target, delta) => {
    if (!character || !target) {
      return false;
    }

    targetPosition.fromArray(target);
    clampToShowroom(targetPosition);

    const toTarget = targetPosition.clone().sub(character.position);
    toTarget.y = 0;

    if (toTarget.length() <= 0.2) {
      velocityRef.current.set(0, 0, 0);
      character.position.copy(targetPosition);
      useMovementStore.getState().clearMoveTarget();
      return false;
    }

    const velocity = velocityRef.current;
    const direction = toTarget.normalize();
    const targetVelocity = direction.multiplyScalar(WALK_SPEED * 1.2);
    velocity.lerp(targetVelocity, 1 - Math.exp(-ACCELERATION * delta));
    moveWithinShowroom(character, velocity, delta);

    if (character.position.distanceTo(targetPosition) <= 0.2) {
      velocity.set(0, 0, 0);
      character.position.copy(targetPosition);
      useMovementStore.getState().clearMoveTarget();
    }

    return true;
  };

  return { moveCharacter, moveCharacterToTarget };
}

export default useCharacterMovement;
