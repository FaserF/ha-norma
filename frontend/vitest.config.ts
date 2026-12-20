import { defineConfig } from "vitest/config";
import { haRepoMetaPlugin } from "@faserf/ha-ui/vite-repo-meta";

export default defineConfig({
  plugins: [haRepoMetaPlugin()],
  test: {
    environment: "happy-dom",
    server: {
      deps: {
        inline: ["@faserf/ha-ui", "@faserf/ui-core"],
      },
    },
  },
});
