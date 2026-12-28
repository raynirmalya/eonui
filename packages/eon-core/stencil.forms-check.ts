import type { Config } from "@stencil/core";
export const config: Config = {
  namespace: "eon",
  srcDir: "src",
  globalStyle: "src/global.scss",
  outputTargets: [{ type: "dist" }],
};
