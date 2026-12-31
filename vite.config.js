import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import { buildSentryPluginOptions } from "./scripts/sentry-plugin-options.js";
import rustrakRelease from "./rustrak-release.json" with { type: "json" };

export default defineConfig(({ mode, command, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const sha = env.VERCEL_GIT_COMMIT_SHA;
  const release = sha
    ? `${rustrakRelease.package}@${sha.slice(0, rustrakRelease.shaLength)}`
    : env.VITE_RUSTRAK_RELEASE || "";
  const mapas = command === "build" && mode === "production" && !isSsrBuild && !!env.RUSTRAK_SOURCEMAP_TOKEN;
  return {
    define: { "import.meta.env.VITE_RUSTRAK_RELEASE": JSON.stringify(release) },
    plugins: [react(), mapas && sentryVitePlugin(buildSentryPluginOptions({
      releaseName: release,
      authToken: env.RUSTRAK_SOURCEMAP_TOKEN,
    }))],
    build: {
      // Alvos de JavaScript. Os requisitos de CSS do Tailwind 4 estão no README.
      target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
      sourcemap: mapas ? "hidden" : false,
    },
    server: {
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://127.0.0.1:8000",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});
