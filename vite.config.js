import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyTarget = env.VITE_API_PROXY_TARGET || "https://superapi.openresume.pro";

  return {
    plugins: [react()],
    server: {
      proxy: {
        "^/(auth|profiles|summaries|experiences|projects|educations|skills|achievements|certifications|settings|portfolio|uploads)(/|$)": {
          target: proxyTarget,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
