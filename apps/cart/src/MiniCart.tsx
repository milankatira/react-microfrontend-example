import { type MiniCartProps, formatUsd } from "@mfe/contracts";

export default function MiniCart({ items, onRemoveOne, onCheckout }: MiniCartProps) {
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <section className="mini-cart" aria-label="Shopping cart">
      {items.length === 0 ? <p>Your cart is empty.</p> : null}

      {items.length > 0 ? (
        <ul>
          {items.map((item) => (
            <li key={item.product.id}>
              <div>
                <strong>{item.product.name}</strong>
                <span>
                  {item.quantity} x {formatUsd(item.product.price)}
                </span>
              </div>
              <button type="button" onClick={() => onRemoveOne(item.product.id)}>
                Remove 1
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <footer>
        <p>
          <span>Subtotal</span>
          <strong>{formatUsd(subtotal)}</strong>
        </p>
        <button type="button" onClick={onCheckout} disabled={items.length === 0}>
          Checkout
        </button>
      </footer>
    </section>
  );
}
