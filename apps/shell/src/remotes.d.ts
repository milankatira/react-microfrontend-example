declare module "products/ProductsPage" {
  import { type ComponentType } from "react";
  import { type ProductsPageProps } from "@mfe/contracts";

  const ProductsPage: ComponentType<ProductsPageProps>;
  export default ProductsPage;
}

declare module "cart/MiniCart" {
  import { type ComponentType } from "react";
  import { type MiniCartProps } from "@mfe/contracts";

  const MiniCart: ComponentType<MiniCartProps>;
  export default MiniCart;
}
