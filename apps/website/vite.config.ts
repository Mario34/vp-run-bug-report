import { defineConfig, mergeConfig } from "vite-plus";
import utils from "utils";

export default mergeConfig(
  {},
  defineConfig({
    pack: {
      dts: {
        tsgo: true,
      },
      exports: true,
    },
    plugins: [utils()],
    lint: {
      options: {
        typeAware: true,
        typeCheck: true,
      },
    },
    fmt: {},
  }),
);
