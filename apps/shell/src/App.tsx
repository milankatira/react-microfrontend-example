import { lazy, useCallback, useMemo, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { type CartItem, type Product, formatUsd } from "@mfe/contracts";
import { RemoteBoundary } from "./components/RemoteBoundary";

const ProductsPage = lazy(() => import("products/ProductsPage"));
const MiniCart = lazy(() => import("cart/MiniCart"));

function Home({ totalItems, subtotal }: { totalItems: number; subtotal: number }) {
  return (
    <section className="panel">
      <h2>Micro Frontend Shell</h2>
      <p>
        The shell controls routing and shared state. Product catalog and cart UI are loaded from separate deployable
        React applications.
      </p>
      <ul>
        <li>Independent remotes: products and cart are isolated apps.</li>
        <li>Typed contracts: shared interfaces live in <code>@mfe/contracts</code>.</li>
        <li>Failure isolation: each remote is wrapped with loading and error boundaries.</li>
      </ul>
      <div className="summary-grid">
        <article>
          <h3>Total Items</h3>
          <p>{totalItems}</p>
        </article>
        <article>
          <h3>Subtotal</h3>
          <p>{formatUsd(subtotal)}</p>
        </article>
      </div>
    </section>
  );
}

export default function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [notice, setNotice] = useState<string>("Choose a product to start.");

  const addToCart = useCallback((product: Product) => {
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.product.id === product.id);

      if (existing) {
        return currentItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });

    setNotice(`${product.name} added to cart.`);
  }, []);

  const removeOne = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems
        .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [items]
  );
  const totalItems = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);

  const checkout = useCallback(() => {
    setNotice("Checkout is intentionally left for a backend integration.");
  }, []);

  return (
    <main className="shell-layout">
      <header className="header panel">
        <h1>Commerce Shell</h1>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Products</NavLink>
        </nav>
      </header>

      <aside className="panel">
        <h2>Cart Remote</h2>
        <RemoteBoundary
          loadingLabel="Loading cart remote..."
          remoteName="Cart"
          startCommand="yarn dev:cart"
        >
          <MiniCart items={items} onRemoveOne={removeOne} onCheckout={checkout} />
        </RemoteBoundary>
      </aside>

      <section className="content">
        <p className="notice" aria-live="polite">
          {notice}
        </p>
        <Routes>
          <Route path="/" element={<Home subtotal={subtotal} totalItems={totalItems} />} />
          <Route
            path="/products"
            element={
              <RemoteBoundary
                loadingLabel="Loading products remote..."
                remoteName="Products"
                startCommand="yarn dev:products"
              >
                <ProductsPage onAddToCart={addToCart} />
              </RemoteBoundary>
            }
          />
        </Routes>
      </section>
    </main>
  );
}
