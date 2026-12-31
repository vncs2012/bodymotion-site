export function buildSentryPluginOptions({ releaseName, authToken }) {
  return {
    url: "https://logs.bodymotion.pro",
    org: "bodymotion",
    project: "bodymotion-site",
    authToken,
    telemetry: false,
    release: {
      name: releaseName || undefined,
      create: false,
      finalize: false,
      setCommits: false,
      deploy: false,
    },
    sourcemaps: { delete: true },
  };
}
