import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["cocon-logo.png"],
      manifest: {
        name: "COCON",
        short_name: "COCON",
        description: "Soyez-vous chez vous",
        theme_color: "#0B1220",
        background_color: "#0B1220",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/cocon-logo.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/cocon-logo.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
