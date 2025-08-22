import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Player from "./components/Player";
import Enemy from "./components/Enemy";

export default function App() {
  return (
    <Canvas camera={{ position: [0, 2, 5], fov: 60 }}>
      <ambientLight />
      <directionalLight position={[5, 5, 5]} />
      <Player />
      <Enemy position={[0, 0, -5]} />
      <OrbitControls />
    </Canvas>
  );
}