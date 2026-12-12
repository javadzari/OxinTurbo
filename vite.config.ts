import { defineConfig, type Plugin } from "vite";
import { nitro } from "nitro/vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const bundleAnalysis = (): Plugin => ({
  name: "oxinturbo-bundle-analysis",
  generateBundle(_options, bundle) {
    const chunks = Object.values(bundle)
      .filter((output) => output.type === "chunk")
      .map((chunk) => ({
        file: chunk.fileName,
        bytes: chunk.code.length,
        modules: Object.entries(chunk.modules).map(([id, info]) => ({
          id,
          renderedBytes: info.renderedLength,
          originalBytes: info.originalLength,
        })),
      }));

    this.emitFile({
      type: "asset",
      fileName: "bundle-analysis.json",
      source: JSON.stringify(chunks, null, 2),
    });
  },
});

export default defineConfig({
  plugins: [
    tanstackStart({ server: { entry: "server" } }),
    nitro({ preset: "node-server" }),
    viteReact(),
    tailwindcss(),
    tsconfigPaths(),
    bundleAnalysis(),
  ],
});
