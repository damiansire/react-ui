import { dirname, join } from "node:path";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import dts from "rollup-plugin-dts";
import packageJson from "./package.json" with { type: "json" };
import postcss from "rollup-plugin-postcss";

// React y sus subpaths viven en la app consumidora (peerDependencies); deben
// quedar `external` para no inlinear React en el bundle (evita "Invalid hook
// call" por dos instancias de React en runtime).
// @tanstack/react-virtual es una `dependencies` real (no peer) pero también
// queda `external`: es código de terceros que npm ya instala en el árbol de
// la app consumidora, e inlinearlo triplicaba el presupuesto de bundle
// (10 KB → ~19 KB gzip) sin necesidad — el mismo criterio que React.
const external = (id) =>
  id === "react" ||
  id === "react-dom" ||
  id.startsWith("react/") ||
  id.startsWith("react-dom/") ||
  id === "@tanstack/react-virtual" ||
  id.startsWith("@tanstack/react-virtual/");

// One build per format, not one build with two outputs: the declarations go next
// to each bundle, and @rollup/plugin-typescript 12 rejects a `declarationDir`
// outside the directory of the output.
const library = (file, format) => ({
  input: "src/index.ts",
  external,
  output: { file, format },
  plugins: [
    resolve(),
    commonjs(),
    typescript({
      tsconfig: "./tsconfig.json",
      declarationDir: join(dirname(file), "types"),
    }),
    postcss({
      plugins: [],
    }),
  ],
});

export default [
  library(packageJson.main, "cjs"),
  library(packageJson.module, "esm"),
  {
    input: "dist/esm/types/index.d.ts",
    output: [{ file: "dist/index.d.ts", format: "esm" }],
    plugins: [dts()],
    external: [/\.(css|less|scss)$/],
  },
];
