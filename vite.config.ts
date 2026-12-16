import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages serves the site at /paperwrite-site/, and `npm run preview` does too;
// `npm run dev` serves it at the root.
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === "serve" && !isPreview ? "/" : "/paperwrite-site/",
}));
