import { useState } from "react";
import { type CartItem } from "@mfe/contracts";
import MiniCart from "./MiniCart";

const seedItems: CartItem[] = [
  {
    product: {
      id: "seed-1",
      name: "Creatine Monohydrate",
      description: "",
      category: "Supplements",
      price: 18.5
    },
    quantity: 2
  }
];

export default function App() {
  const [items, setItems] = useState<CartItem[]>(seedItems);

  return (
    <main className="standalone">
      <h1>Cart Standalone</h1>
      <MiniCart
        items={items}
        onRemoveOne={(productId) => {
          setItems((currentItems) =>
            currentItems
              .map((item) =>
                item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item
              )
              .filter((item) => item.quantity > 0)
          );
        }}
        onCheckout={() => setItems([])}
      />
    </main>
  );
}
