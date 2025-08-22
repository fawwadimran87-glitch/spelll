import React, { useState } from "react";
import Spell from "./Spell";

export default function Player() {
  const [spells, setSpells] = useState([]);

  const castSpell = () => {
    setSpells([...spells, { id: Date.now(), position: [0, 1, 0] }]);
  };

  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="blue" />
      </mesh>
      <button
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          padding: "10px 20px",
          background: "blue",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
        onClick={castSpell}
      >
        Cast Spell
      </button>
      {spells.map((spell) => (
        <Spell key={spell.id} startPosition={spell.position} />
      ))}
    </group>
  );
}