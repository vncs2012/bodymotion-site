import assert from "node:assert/strict";
import test from "node:test";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import { buildSentryPluginOptions } from "./sentry-plugin-options.js";

test("preserva as opções de release e source maps do Rustrak sem executar hooks", () => {
  const options = buildSentryPluginOptions({
    releaseName: "bodymotion-site@compat-probe",
    authToken: undefined,
  });

  assert.deepEqual(options, {
    url: "https://logs.bodymotion.pro",
    org: "bodymotion",
    project: "bodymotion-site",
    authToken: undefined,
    telemetry: false,
    release: {
      name: "bodymotion-site@compat-probe",
      create: false,
      finalize: false,
      setCommits: false,
      deploy: false,
    },
    sourcemaps: { delete: true },
  });

  const plugins = sentryVitePlugin(options);
  assert.ok(plugins.some((plugin) => plugin.name === "sentry-vite-plugin"));
});
