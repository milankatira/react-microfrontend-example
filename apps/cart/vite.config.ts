import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "cart",
      filename: "remoteEntry.js",
      exposes: {
        "./MiniCart": "./src/MiniCart.tsx"
      },
      shared: {
        react: { requiredVersion: "^18.2.0" },
        "react-dom": { requiredVersion: "^18.2.0" }
      }
    })
  ],
  server: {
    host: "127.0.0.1",
    port: 5175,
    strictPort: true,
    cors: true
  },
  preview: {
    host: "127.0.0.1",
    port: 5175,
    strictPort: true
  },
  build: {
    target: "esnext"
  }
});
