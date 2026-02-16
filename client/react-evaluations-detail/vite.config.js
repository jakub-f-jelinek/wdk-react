import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const widgetName = "react-evaluations-detail";

export default defineConfig({
  root: __dirname,
  plugins: [react()],
  build: {
    outDir: path.resolve(__dirname, "../../plugin/client/dist/assets"),
    emptyOutDir: false,
    rollupOptions: {
      input: path.resolve(__dirname, "index.jsx"),
      output: {
        format: "iife",
        name: "EvaluationsDetailWidget",
        entryFileNames: "react-evaluations-detail.js",
        chunkFileNames: "react-evaluations-detail-[name].js",
        assetFileNames: () => {
          return "react-evaluations-detail-[name].[ext]";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@shared": path.resolve(__dirname, "../shared"),
      react: path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
    },
  },
  server: {
    proxy: {
      "/wp-json": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});
