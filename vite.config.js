import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        about: resolve(process.cwd(), 'about.html'),
        cart: resolve(process.cwd(), 'addToCart.html'),
        checkout: resolve(process.cwd(), 'checkout.html'),
        contact: resolve(process.cwd(), 'contact.html'),
        product: resolve(process.cwd(), 'product-detail.html'),
        confirmation: resolve(process.cwd(), 'order-confirmation.html')
      }
    }
  }
});