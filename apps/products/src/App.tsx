import { useMemo, useState } from "react";
import { type Product, formatUsd } from "@mfe/contracts";
import ProductsPage from "./ProductsPage";

export default function App() {
  const [subtotal, setSubtotal] = useState(0);

  const onAddToCart = (product: Product) => {
    setSubtotal((current) => current + product.price);
  };

  const message = useMemo(() => `Standalone subtotal: ${formatUsd(subtotal)}`, [subtotal]);

  return (
    <main className="standalone">
      <h1>Products Standalone</h1>
      <p>{message}</p>
      <ProductsPage onAddToCart={onAddToCart} />
    </main>
  );
}
