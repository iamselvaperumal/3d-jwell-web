import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

const GIRL_MODEL_PATH = "/models/girl.glb";

function findAction(actions, preferredName) {
  const exact = actions[preferredName];

  if (exact) {
    return exact;
  }

  const lowerPreferredName = preferredName.toLowerCase();
  const matchingName = Object.keys(actions).find((name) =>
    name.toLowerCase().includes(lowerPreferredName.toLowerCase()),
  );

  return matchingName ? actions[matchingName] : null;
}

function Character({ isMoving }) {
  const groupRef = useRef(null);
  const { scene, animations } = useGLTF(GIRL_MODEL_PATH);
  const { actions } = useAnimations(animations, groupRef);

  const characterScene = useMemo(() => {
    const clonedScene = clone(scene);

    clonedScene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return clonedScene;
  }, [scene]);

  useEffect(() => {
    const idleAction = findAction(actions, "Idle");
    const walkingAction = findAction(actions, "Walking");
    const activeAction = isMoving ? walkingAction : idleAction;
    const inactiveAction = isMoving ? idleAction : walkingAction;

    if (!activeAction) {
      return;
    }

    activeAction.reset().fadeIn(0.22).play();

    if (inactiveAction && inactiveAction !== activeAction) {
      inactiveAction.fadeOut(0.22);
    }

    return () => {
      activeAction.fadeOut(0.16);
    };
  }, [actions, isMoving]);

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={characterScene} />
    </group>
  );
}

useGLTF.preload(GIRL_MODEL_PATH);

export default Character;
