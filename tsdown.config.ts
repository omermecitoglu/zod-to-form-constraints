import { defineConfig } from "tsdown";

export default defineConfig({
  outDir: "dist",
  entry: [
    "src/index.ts",
  ],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
});
