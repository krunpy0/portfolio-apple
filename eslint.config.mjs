import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

export default defineConfig([
  ...next,
  ...typescript,
  { files: ["src/motion/moment.js"], rules: { "import/no-anonymous-default-export": "off" } },
  globalIgnores([".next/**", "out/**", "next-env.d.ts", ".taste-skill/**", "test-results/**", "playwright-report/**"]),
]);
