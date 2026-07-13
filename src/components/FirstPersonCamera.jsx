import { useCallback, useEffect, useMemo, useRef } from "react";
import { PointerLockControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CAMERA_HEIGHT = 1.7;
const WALK_SPEED = 4.25;
const START_POSITION = new THREE.Vector3(0, CAMERA_HEIGHT, 7);
const START_TARGET = new THREE.Vector3(0, CAMERA_HEIGHT - 0.1, 0);
const ROOM_LIMITS = {
  minX: -8,
  maxX: 8,
  minZ: -10,
  maxZ: 8,
};

function FirstPersonCamera({ movement, resetSignal }) {
  const { camera } = useThree();
  const controlsRef = useRef(null);
  const velocity = useMemo(() => new THREE.Vector3(), []);
  const forward = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  const desiredVelocity = useMemo(() => new THREE.Vector3(), []);

  const resetCamera = useCallback(() => {
    camera.position.copy(START_POSITION);
    camera.lookAt(START_TARGET);
    velocity.set(0, 0, 0);

    if (controlsRef.current) {
      controlsRef.current.getObject().position.copy(START_POSITION);
    }
  }, [camera, velocity]);

  useEffect(() => {
    resetCamera();
  }, [resetCamera]);

  useEffect(() => {
    resetCamera();
  }, [resetCamera, resetSignal]);

  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    right.crossVectors(forward, camera.up).normalize();

    desiredVelocity
      .set(0, 0, 0)
      .addScaledVector(forward, -movement.y)
      .addScaledVector(right, movement.x);

    if (desiredVelocity.lengthSq() > 1) {
      desiredVelocity.normalize();
    }

    desiredVelocity.multiplyScalar(WALK_SPEED);
    velocity.lerp(desiredVelocity, 1 - Math.pow(0.001, safeDelta));

    camera.position.addScaledVector(velocity, safeDelta);
    camera.position.x = THREE.MathUtils.clamp(
      camera.position.x,
      ROOM_LIMITS.minX,
      ROOM_LIMITS.maxX,
    );
    camera.position.y = CAMERA_HEIGHT;
    camera.position.z = THREE.MathUtils.clamp(
      camera.position.z,
      ROOM_LIMITS.minZ,
      ROOM_LIMITS.maxZ,
    );
  });

  return <PointerLockControls ref={controlsRef} selector=".showroom-canvas" />;
}

export { START_POSITION };
export default FirstPersonCamera;
