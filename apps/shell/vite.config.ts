import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

const productsRemoteUrl = process.env.VITE_PRODUCTS_REMOTE_URL ?? "http://127.0.0.1:5174/assets/remoteEntry.js";
const cartRemoteUrl = process.env.VITE_CART_REMOTE_URL ?? "http://127.0.0.1:5175/assets/remoteEntry.js";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      remotes: {
        products: productsRemoteUrl,
        cart: cartRemoteUrl
      },
      shared: {
        react: { requiredVersion: "^18.2.0" },
        "react-dom": { requiredVersion: "^18.2.0" },
        "react-router-dom": { requiredVersion: "^6.26.1" }
      }
    })
  ],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    cors: true
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true
  },
  build: {
    target: "esnext"
  }
});
