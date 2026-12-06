import type { Product } from "../products";
import ProductPreview from "./ProductPreview";

interface Props {
  product: Product;
  onOpen: (product: Product) => void;
}

export default function ProductCard({ product, onOpen }: Props) {
  return (
    <button className="card" onClick={() => onOpen(product)}>
      <div className="card-image">
        <ProductPreview id={product.id} name={product.name} />
        <span className="badge">3D</span>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">
          {product.price} сом <small>{product.unit}</small>
        </p>
        <span className="hint-link">Рассмотреть в 3D →</span>
      </div>
    </button>
  );
}
