import { type Product, type ProductsPageProps, formatUsd } from "@mfe/contracts";

const catalog: Product[] = [
  {
    id: "whey-1",
    name: "Whey Protein Isolate",
    description: "High-protein powder with low carbs for recovery-focused athletes.",
    price: 54.99,
    category: "Supplements"
  },
  {
    id: "band-2",
    name: "Resistance Band Kit",
    description: "5-level resistance set with door anchor and travel pouch.",
    price: 29.0,
    category: "Equipment"
  },
  {
    id: "shirt-3",
    name: "Performance T-Shirt",
    description: "Breathable training tee with moisture-wicking fabric.",
    price: 24.5,
    category: "Apparel"
  }
];

export default function ProductsPage({ onAddToCart }: ProductsPageProps) {
  return (
    <section className="products">
      <h2>Products Remote</h2>
      <p>This UI ships from the products app and is loaded by the shell at runtime.</p>
      <ul className="product-list">
        {catalog.map((product) => (
          <li key={product.id} className="card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>{formatUsd(product.price)}</dd>
              </div>
            </dl>
            <button type="button" onClick={() => onAddToCart(product)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
