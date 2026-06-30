import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        login: resolve(__dirname, "src/pages/auth/login/login.html"),
        registro: resolve(__dirname, "src/pages/auth/registro/registro.html"),
        adminPanel: resolve(__dirname, "src/pages/admin/adminPanel.html"),
        home: resolve(__dirname, "src/pages/store/home/home.html"),
        cart: resolve(__dirname, "src/pages/store/cart/cart.html"),
        pedidos: resolve(__dirname, "src/pages/client/orders/pedidos.html"),
      },
    },
  },
  base: "./",
});
