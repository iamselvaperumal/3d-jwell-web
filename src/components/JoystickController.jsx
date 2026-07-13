import { useRef, useState } from "react";

const MAX_DRAG = 44;

function JoystickController({ onMove }) {
  const baseRef = useRef(null);
  const activePointerRef = useRef(null);
  const [stick, setStick] = useState({ x: 0, y: 0 });

  const updateStick = (clientX, clientY) => {
    const bounds = baseRef.current.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const rawX = clientX - centerX;
    const rawY = clientY - centerY;
    const distance = Math.min(Math.hypot(rawX, rawY), MAX_DRAG);
    const angle = Math.atan2(rawY, rawX);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    const direction = { x: x / MAX_DRAG, y: y / MAX_DRAG };

    setStick({ x, y });
    onMove(direction);
  };

  const releaseStick = (event) => {
    if (activePointerRef.current !== event.pointerId) {
      return;
    }

    activePointerRef.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
    setStick({ x: 0, y: 0 });
    onMove({ x: 0, y: 0 });
  };

  return (
    <div
      ref={baseRef}
      className="showroom-joystick"
      onPointerDown={(event) => {
        activePointerRef.current = event.pointerId;
        event.currentTarget.setPointerCapture(event.pointerId);
        updateStick(event.clientX, event.clientY);
      }}
      onPointerMove={(event) => {
        if (activePointerRef.current === event.pointerId) {
          updateStick(event.clientX, event.clientY);
        }
      }}
      onPointerUp={releaseStick}
      onPointerCancel={releaseStick}
      role="application"
      aria-label="Movement joystick"
    >
      <div
        className="showroom-joystick__stick"
        style={{ transform: `translate(${stick.x}px, ${stick.y}px)` }}
      />
    </div>
  );
}

export default JoystickController;
