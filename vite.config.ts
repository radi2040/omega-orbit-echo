import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
    allowedHosts: ["workspace-0yy2nkpk.v0.build"],
  },
  plugins: [
    tanstackStart({
      server: { entry: "server" },
    }),
    // Lovable uses build:dev and deploys dist/; production stays on Vercel.
    nitro({ preset: mode === "development" ? "cloudflare-pages" : "vercel" }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
}));
