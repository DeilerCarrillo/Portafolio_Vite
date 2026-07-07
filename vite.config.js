import { defineConfig } from "vite";
import path, { resolve } from "node:path";
import * as glob from "glob";

import HtmlCssPurgePlugin from "vite-plugin-purgecss";

function obtenerHtmlFiles() {
  return Object.fromEntries(
    glob
      .sync("./**/*.html", {
        ignore: ["./docs/**", "./dist/**", "./node_modules/**"],
      })
      .map((file) => {
        return [
          file.slice(0, file.length - path.extname(file).length),
          resolve(process.cwd(), file),
        ];
      }),
  );
}

export default defineConfig({
  base: process.env.DEPLOY_BASE_URL ?? "/",
  appType: "mpa",
  build: {
    outDir: "docs",
    emptyOutDir: true,
    minify: true,
    cssMinify: true,
    rolldownOptions: {
      input: obtenerHtmlFiles(),
    },
  },
  plugins: [HtmlCssPurgePlugin()],
});
