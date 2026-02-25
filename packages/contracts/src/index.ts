export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Supplements" | "Equipment" | "Apparel";
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
}

export interface MiniCartProps {
  items: CartItem[];
  onRemoveOne: (productId: string) => void;
  onCheckout: () => void;
}

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2
});

export function formatUsd(value: number): string {
  return usdFormatter.format(value);
}
