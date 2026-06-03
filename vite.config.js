import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from 'path';
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  server: { // Configuración para ver la web des de otro dispositivo
    host: true  // o también puedes poner '0.0.0.0'
  },
  plugins: [
    vue(), 
    tailwindcss()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  }
});
