import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
      manifest: {
        name: "Catchcup",
        short_name: "Catchcup",
        description: "Le temps d’un café à côté.",
        theme_color: "#A9BFA8",
        background_color: "#F7F4EF",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        icons: [
          {
            src: "/CatchCup-AppIcon.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/CatchCup-AppIcon-Dark.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/splash-screen.png",
            sizes: "1024x1024",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
});
