import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const SHOWROOM_MODEL_PATH = "/models/outlayer.glb";

function Showroom() {
  const { scene } = useGLTF(SHOWROOM_MODEL_PATH);

  const showroom = useMemo(() => {
    const clonedScene = scene.clone(true);

    clonedScene.traverse((child) => {
      if (!child.isMesh) {
        return;
      }

      child.castShadow = true;
      child.receiveShadow = true;

      if (child.material) {
        child.material.side = THREE.FrontSide;
        child.material.needsUpdate = true;
      }
    });

    return clonedScene;
  }, [scene]);

  return <primitive object={showroom} />;
}

useGLTF.preload(SHOWROOM_MODEL_PATH);

export default Showroom;
