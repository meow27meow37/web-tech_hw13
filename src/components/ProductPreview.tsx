import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ProductId } from "../products";
import { ProductModel } from "./Models";

// Поза и масштаб модели для превью на карточке
const poses: Record<ProductId, { rotation: [number, number, number]; scale: number }> = {
  apple: { rotation: [0.2, -0.6, 0], scale: 1 },
  milk: { rotation: [0.2, -0.7, 0], scale: 0.95 },
  bread: { rotation: [0.35, -0.5, 0], scale: 1 },
  carrot: { rotation: [0.1, -0.5, -0.9], scale: 0.85 },
  cheese: { rotation: [0.45, -0.3, 0], scale: 1.05 },
};

// Готовые картинки хранятся здесь, чтобы не рендерить повторно
const cache: Partial<Record<ProductId, string>> = {};

function Capture({ id, onCapture }: { id: ProductId; onCapture: (url: string) => void }) {
  const gl = useThree((s) => s.gl);
  const frames = useRef(0);

  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) {
      const url = gl.domElement.toDataURL("image/png");
      cache[id] = url;
      onCapture(url);
    }
  });
  return null;
}

interface Props {
  id: ProductId;
  name: string;
}

export default function ProductPreview({ id, name }: Props) {
  const [url, setUrl] = useState<string | null>(cache[id] ?? null);

  if (url) {
    return <img className="preview-img" src={url} alt={name} draggable={false} />;
  }

  const pose = poses[id];
  return (
    <div className="preview-canvas">
      <Canvas
        dpr={2}
        camera={{ position: [0, 1, 5.2], fov: 40 }}
        gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 5]} intensity={1.3} />
        <directionalLight position={[-4, 2, -3]} intensity={0.45} />
        <group rotation={pose.rotation} scale={pose.scale}>
          <ProductModel id={id} />
        </group>
        <Capture id={id} onCapture={setUrl} />
      </Canvas>
    </div>
  );
}
