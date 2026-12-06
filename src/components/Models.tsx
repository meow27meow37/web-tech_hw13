import { useMemo } from "react";
import * as THREE from "three";
import type { ProductId } from "../products";

// Все 3D-модели собраны из примитивов three.js — внешние файлы не нужны.

function Apple() {
  return (
    <group>
      <mesh scale={[1, 0.9, 1]}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial color="#d42a2a" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.95, 0]} rotation={[0, 0, 0.15]}>
        <cylinderGeometry args={[0.05, 0.06, 0.4, 12]} />
        <meshStandardMaterial color="#5b3a1a" />
      </mesh>
      <mesh position={[0.28, 1.1, 0]} rotation={[0, 0, -0.5]} scale={[1, 0.15, 0.5]}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color="#3c9a3c" />
      </mesh>
    </group>
  );
}

function Milk() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.2, 1.8, 1.2]} />
        <meshStandardMaterial color="#f7f9fc" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.22, 0.7, 1.22]} />
        <meshStandardMaterial color="#3b82d6" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[1.2, 0.5, 0.6]} />
        <meshStandardMaterial color="#f7f9fc" roughness={0.5} />
      </mesh>
      <mesh position={[0.3, 1.5, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.14, 24]} />
        <meshStandardMaterial color="#3b82d6" />
      </mesh>
    </group>
  );
}

function Bread() {
  const cuts = [-0.55, 0, 0.55];
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]} scale={[0.9, 1, 1]}>
        <capsuleGeometry args={[0.65, 1.3, 12, 32]} />
        <meshStandardMaterial color="#c68642" roughness={0.8} />
      </mesh>
      {cuts.map((x) => (
        <mesh key={x} position={[x, 0.55, 0]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.08, 0.05, 0.9]} />
          <meshStandardMaterial color="#8a5a24" />
        </mesh>
      ))}
    </group>
  );
}

function Carrot() {
  const leaves: [number, number][] = [
    [0, 0],
    [0.25, 0.3],
    [-0.25, -0.3],
  ];
  return (
    <group>
      <mesh rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.5, 2.4, 32]} />
        <meshStandardMaterial color="#f07f1a" roughness={0.6} />
      </mesh>
      {leaves.map(([rx, rz], i) => (
        <mesh key={i} position={[rx * 0.5, 1.6, rz * 0.5]} rotation={[rz, 0, -rx]}>
          <coneGeometry args={[0.12, 0.9, 12]} />
          <meshStandardMaterial color="#3c9a3c" />
        </mesh>
      ))}
    </group>
  );
}

function Cheese() {
  // Цельный клин: сектор круга, выдавленный по высоте (все стороны закрыты)
  const shape = useMemo(() => {
    const r = 1.4;
    const angle = (80 * Math.PI) / 180;
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.lineTo(r, 0);
    sh.absarc(0, 0, r, 0, angle, false);
    sh.lineTo(0, 0);
    return sh;
  }, []);

  const holes: [number, number, number, number][] = [
    [0.75, -0.27, 0.12, 0.41],
    [0.57, -0.82, 0.09, 0.41],
    [0.35, -0.3, 0.07, 0.41],
  ];

  return (
    <group rotation={[0, -0.6, 0]}>
      <group position={[-0.5, 0, 0.4]}>
        <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <extrudeGeometry args={[shape, { depth: 0.8, bevelEnabled: false, curveSegments: 48 }]} />
          <meshStandardMaterial color="#f6c93b" roughness={0.5} />
        </mesh>
        {holes.map(([x, z, r, y], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[r, 16, 16]} />
            <meshStandardMaterial color="#d6a21c" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function ProductModel({ id }: { id: ProductId }) {
  switch (id) {
    case "apple":
      return <Apple />;
    case "milk":
      return <Milk />;
    case "bread":
      return <Bread />;
    case "carrot":
      return <Carrot />;
    case "cheese":
      return <Cheese />;
  }
}