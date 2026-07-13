import { useEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMovementStore } from "../store/movementStore";

const DOUBLE_TAP_MS = 320;
const DRAG_THRESHOLD = 8;
const LOOK_SENSITIVITY = 0.006;
const MAX_LOOK_ANGLE = Math.PI * 0.72;

function LookController() {
  const { camera, gl } = useThree();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointer = useMemo(() => new THREE.Vector2(), []);
  const floorPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const floorPoint = useMemo(() => new THREE.Vector3(), []);
  const lastTapTimeRef = useRef(0);
  const activePointerRef = useRef(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const yawOffsetRef = useRef(0);
  const didDragRef = useRef(false);

  useEffect(() => {
    const canvas = gl.domElement;

    const getFloorPoint = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      if (!raycaster.ray.intersectPlane(floorPlane, floorPoint)) {
        return null;
      }

      return [floorPoint.x, 0, floorPoint.z];
    };

    const onPointerDown = (event) => {
        const now = window.performance.now();
        const isDoubleTap = now - lastTapTimeRef.current <= DOUBLE_TAP_MS;
        lastTapTimeRef.current = now;

        if (!isDoubleTap) {
          return;
        }

        activePointerRef.current = event.pointerId;
        startXRef.current = event.clientX;
        startYRef.current = event.clientY;
        yawOffsetRef.current = 0;
        didDragRef.current = false;
        canvas.setPointerCapture(event.pointerId);
      };

    const onPointerMove = (event) => {
        if (activePointerRef.current !== event.pointerId) {
          return;
        }

        const dragX = event.clientX - startXRef.current;
        const dragY = event.clientY - startYRef.current;
        didDragRef.current =
          didDragRef.current || Math.hypot(dragX, dragY) > DRAG_THRESHOLD;

        const yawOffset = dragX * LOOK_SENSITIVITY;
        yawOffsetRef.current = Math.max(
          -MAX_LOOK_ANGLE,
          Math.min(MAX_LOOK_ANGLE, yawOffset),
        );
        useMovementStore.getState().setViewYawOffset(yawOffsetRef.current);
      };

    const onPointerUp = (event) => {
      if (activePointerRef.current !== event.pointerId) {
        return;
      }

      activePointerRef.current = null;
      canvas.releasePointerCapture(event.pointerId);

      if (didDragRef.current) {
        useMovementStore.getState().turnCharacter(yawOffsetRef.current);
      } else {
        useMovementStore.getState().setViewYawOffset(0);
        useMovementStore.getState().setMoveTarget(getFloorPoint(event));
      }

      yawOffsetRef.current = 0;
      didDragRef.current = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [camera, floorPlane, floorPoint, gl, pointer, raycaster]);

  return null;
}

export default LookController;
