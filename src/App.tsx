import { useState } from "react";
import { products, type Product } from "./products";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";

function Logo() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="#5b9bd5" />
      <path
        d="M6 7h2l1.6 7.2a1 1 0 0 0 1 .8h5.6a1 1 0 0 0 1-.76L18.5 9H9"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="18" r="1.2" fill="#fff" />
      <circle cx="16" cy="18" r="1.2" fill="#fff" />
    </svg>
  );
}

export default function App() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <>
      <header className="header">
        <div className="brand">
          <Logo />
          <h1>Fresh Market</h1>
        </div>
        <p>Свежие продукты каждый день. Нажмите на товар, чтобы рассмотреть его в 3D.</p>
      </header>

      <main className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={setSelected} />
        ))}
      </main>

      <footer className="footer">© Fresh Market</footer>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
