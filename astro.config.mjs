import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import { comprobarLegal } from "./src/lib/legal.js";

// Mientras quede un [PENDIENTE: …] en legal/negocio.json, la compilación de producción de Vercel
// (VERCEL_ENV=production) se detiene a propósito. Fuera de producción solo avisa.
const guardiaLegal = () => ({
  name: "guardia-legal",
  hooks: {
    "astro:build:start": ({ logger }) => {
      const datos = JSON.parse(readFileSync(new URL("./legal/negocio.json", import.meta.url), "utf8"));
      const faltan = comprobarLegal(datos, process.env);
      if (faltan.length) logger.warn(`Faltan datos legales en legal/negocio.json (${faltan.join(", ")}): solo se permite fuera de producción.`);
    },
  },
});

export default defineConfig({
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [guardiaLegal()],
});
