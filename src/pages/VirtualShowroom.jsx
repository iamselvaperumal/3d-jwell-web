import { Component, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Html } from "@react-three/drei";
import * as THREE from "three";
import CharacterController from "../components/CharacterController";
import FollowCamera, { EYE_HEIGHT } from "../components/FollowCamera";
import Joystick from "../components/Joystick";
import LookController from "../components/LookController";
import ProductHotspot from "../components/ProductHotspot";
import ProductInfoPanel from "../components/ProductInfoPanel";
import Showroom from "../components/Showroom";
import { INITIAL_CHARACTER_POSITION } from "../store/movementStore";

function SceneFallback() {
  return (
    <Html center>
      <div className="showroom-loader">Loading showroom</div>
    </Html>
  );
}

class ShowroomErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <Html center>
          <div className="showroom-loader showroom-loader--error">
            Unable to load showroom model
          </div>
        </Html>
      );
    }

    return this.props.children;
  }
}

function VirtualShowroom() {
  const [resetSignal, setResetSignal] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const initialCameraPosition = [
    INITIAL_CHARACTER_POSITION[0],
    INITIAL_CHARACTER_POSITION[1] + EYE_HEIGHT,
    INITIAL_CHARACTER_POSITION[2],
  ];

  return (
    <main className="virtual-showroom">
      <Canvas
        className="showroom-canvas"
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 2]}
        camera={{ position: initialCameraPosition, fov: 62, near: 0.1, far: 120 }}
      >
        <color attach="background" args={["#090806"]} />
        <ambientLight intensity={0.8} />
        <directionalLight
          castShadow
          position={[4, 8, 5]}
          intensity={2.1}
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-3, 2.8, 2]} intensity={12} color="#ffd3a0" />
        <pointLight position={[3, 2.6, -3]} intensity={10} color="#ffc27a" />
        <pointLight position={[0, 3.2, -7]} intensity={8} color="#ffe0b5" />
        <ShowroomErrorBoundary>
          <Suspense fallback={<SceneFallback />}>
            <Showroom />
            <CharacterController resetSignal={resetSignal} />
            <FollowCamera />
            <LookController />
            <ProductHotspot onSelect={setSelectedProduct} />
            <Environment preset="apartment" background={false} />
          </Suspense>
        </ShowroomErrorBoundary>
      </Canvas>

      <ProductInfoPanel
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <Joystick />

      <button
        className="showroom-reset"
        type="button"
        onClick={() => setResetSignal((signal) => signal + 1)}
      >
        Reset View
      </button>
    </main>
  );
}

export default VirtualShowroom;
