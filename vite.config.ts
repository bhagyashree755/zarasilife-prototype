import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project site: https://bhagyashree755.github.io/zarasilife-prototype/
export default defineConfig({
  plugins: [react()],
  base: "/zarasilife-prototype/",
});
