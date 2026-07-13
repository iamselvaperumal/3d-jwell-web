import { useRef, useState } from "react";
import { useMovementStore } from "../store/movementStore";

const MAX_DRAG = 48;
const DEAD_ZONE = 0.08;

function easeStrength(value) {
  return value * value * (3 - 2 * value);
}

function normalizeDrag(x, y) {
  const distance = Math.min(1, Math.hypot(x, y) / MAX_DRAG);

  if (distance < DEAD_ZONE) {
    return { x: 0, y: 0 };
  }

  const easedDistance = easeStrength((distance - DEAD_ZONE) / (1 - DEAD_ZONE));
  const angle = Math.atan2(y, x);

  return {
    x: Math.cos(angle) * easedDistance,
    y: Math.sin(angle) * easedDistance,
  };
}

function Joystick() {
  const setMovement = useMovementStore((state) => state.setMovement);
  const panelRef = useRef(null);
  const pointerIdRef = useRef(null);
  const [stickOffset, setStickOffset] = useState({ x: 0, y: 0 });

  const updateStick = (clientX, clientY) => {
    const bounds = panelRef.current.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const rawX = clientX - centerX;
    const rawY = clientY - centerY;
    const distance = Math.min(MAX_DRAG, Math.hypot(rawX, rawY));
    const angle = Math.atan2(rawY, rawX);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    setStickOffset({ x, y });
    setMovement(normalizeDrag(x, y));
  };

  const releaseStick = (event) => {
    if (pointerIdRef.current !== event.pointerId) {
      return;
    }

    pointerIdRef.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
    setStickOffset({ x: 0, y: 0 });
    setMovement({ x: 0, y: 0 });
  };

  return (
    <div
      ref={panelRef}
      className="showroom-joystick-panel"
      onPointerDown={(event) => {
        pointerIdRef.current = event.pointerId;
        event.currentTarget.setPointerCapture(event.pointerId);
        updateStick(event.clientX, event.clientY);
      }}
      onPointerMove={(event) => {
        if (pointerIdRef.current === event.pointerId) {
          updateStick(event.clientX, event.clientY);
        }
      }}
      onPointerUp={releaseStick}
      onPointerCancel={releaseStick}
      role="application"
      aria-label="Walk movement controller"
    >
      <div
        className="showroom-joystick-stick"
        style={{
          transform: `translate(${stickOffset.x}px, ${stickOffset.y}px)`,
        }}
      />
    </div>
  );
}

export default Joystick;
