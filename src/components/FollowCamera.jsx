import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { useMovementStore } from "../store/movementStore";

const EYE_HEIGHT = 10.35;
const LOOK_DISTANCE = 5;
const LOOK_DIP = 0.58;

function FollowCamera() {
  const { camera } = useThree();
  const desiredPosition = useMemo(() => new THREE.Vector3(), []);
  const lookAtTarget = useMemo(() => new THREE.Vector3(), []);
  const forward = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const { characterPosition, characterRotation, viewYawOffset } =
      useMovementStore.getState();
    const [x, y, z] = characterPosition;
    const cameraYaw = characterRotation + viewYawOffset;

    forward.set(Math.sin(cameraYaw), 0, Math.cos(cameraYaw));

    desiredPosition.set(x, y + EYE_HEIGHT, z);

    camera.position.lerp(desiredPosition, 1 - Math.exp(-12 * delta));
    lookAtTarget.copy(desiredPosition).addScaledVector(forward, LOOK_DISTANCE);
    lookAtTarget.y -= LOOK_DIP;
    camera.lookAt(lookAtTarget);
  });

  return null;
}

export default FollowCamera;
export { EYE_HEIGHT };
