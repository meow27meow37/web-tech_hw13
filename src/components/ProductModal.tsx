import { useEffect, useRef, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { TrackballControls } from "@react-three/drei";
import type { Product } from "../products";
import { ProductModel } from "./Models";

interface Props {
  product: Product;
  onClose: () => void;
}

// Медленное автовращение, пока пользователь не взял модель
function AutoSpin({ stopped, children }: { stopped: MutableRefObject<boolean>; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!stopped.current && ref.current) ref.current.rotation.y += delta * 0.6;
  });
  return <group ref={ref}>{children}</group>;
}

export default function ProductModal({ product, onClose }: Props) {
  const stopped = useRef(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Закрыть">
          ✕
        </button>

        <div className="viewer">
          <Canvas camera={{ position: [0, 1.5, 5], fov: 45 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 6, 5]} intensity={1.3} />
            <directionalLight position={[-4, 2, -3]} intensity={0.45} />
            <AutoSpin stopped={stopped}>
              <ProductModel id={product.id} />
            </AutoSpin>
            <TrackballControls
              noPan
              minDistance={3}
              maxDistance={9}
              rotateSpeed={3}
              dynamicDampingFactor={0.12}
              onStart={() => {
                stopped.current = true;
              }}
            />
          </Canvas>
          <p className="hint">Крутите в любую сторону на 360° · колесо — приближение</p>
        </div>

        <div className="info">
          <span className="tag">Продукты</span>
          <h2>{product.name}</h2>
          <p className="price big">
            {product.price} сом <small>{product.unit}</small>
          </p>
          <p className="desc">{product.description}</p>
          <button className="buy">В корзину</button>
        </div>
      </div>
    </div>
  );
}