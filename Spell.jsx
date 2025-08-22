import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

export default function Spell({ startPosition }) {
  const ref = useRef();

  useEffect(() => {
    if (ref.current) {
      ref.current.position.set(...startPosition);
    }
  }, [startPosition]);

  useFrame(() => {
    if (ref.current) {
      ref.current.position.z -= 0.1;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial color="cyan" />
    </mesh>
  );
}