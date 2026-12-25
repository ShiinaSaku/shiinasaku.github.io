import * as fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import astroTakumi from "astro-takumi";
import { renderOgImage } from "./src/lib/ogRenderer.tsx";

import svelte from "@astrojs/svelte";

// @ts-ignore
const fontFile = (path) => fs.readFileSync(fileURLToPath(import.meta.resolve(path)));

export default defineConfig({
  site: "https://shiina.xyz",
  output: "static",
  trailingSlash: "ignore",

  fonts: [
    {
      provider: fontProviders.local(),
      name: "Ciruela",
      cssVariable: "--font-ciruela",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/CiruelaDEMO-Regular.otf"],
            weight: 400,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/CiruelaDEMO-Medium.otf"],
            weight: 500,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/CiruelaDEMO-Bold.otf"],
            weight: 700,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/CiruelaDEMO-ExtraBold.otf"],
            weight: 800,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/CiruelaDEMO-Black.otf"],
            weight: 900,
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Zen Maru Gothic",
      cssVariable: "--font-zen-maru-gothic",
      optimizedFallbacks: false,
      fallbacks: ["sans-serif"],
      unicodeRange: ["U+3000-30FF, U+3041-30FC, U+4E00-9FFF, U+FF00-FF9F"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/sitejp-400.woff2"],
            weight: 400,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/sitejp-700.woff2"],
            weight: 700,
            style: "normal",
          },
        ],
      },
    },
  ],

  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/404"),
      serialize(item) {
        const url = new URL(item.url);
        const slug = url.pathname.replace(/\/$/, "").split("/").pop() ?? "";
        const blogDir = path.join(process.cwd(), "src/content/blog");
        const candidates = [`${slug}.mdx`, `${slug}.md`];
        for (const file of candidates) {
          const full = path.join(blogDir, file);
          if (!fs.existsSync(full)) continue;
          const match = fs.readFileSync(full, "utf8").match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
          if (match) {
            item.lastmod = new Date(`${match[1]}T00:00:00.000Z`);
            return item;
          }
        }
        item.lastmod = new Date();
        return item;
      },
    }),
    astroTakumi({
      options: {
        fonts: [
          {
            name: "Ciruela",
            weight: 700,
            data: fs.readFileSync("src/assets/fonts/CiruelaDEMO-Bold.otf"),
          },
          {
            name: "Ciruela",
            weight: 800,
            data: fs.readFileSync("src/assets/fonts/CiruelaDEMO-ExtraBold.otf"),
          },
          {
            name: "Zen Maru Gothic",
            weight: 400,
            data: fontFile(
              "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-400-normal.woff2",
            ),
          },
          {
            name: "Zen Maru Gothic",
            weight: 700,
            data: fontFile(
              "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal.woff2",
            ),
          },
        ],
        fontFamilies: ["Ciruela", "Zen Maru Gothic"],
        images: [
          {
            src: "avatar",
            data: fs.readFileSync("public/avatar-512.png"),
          },
        ],
        format: "png",
        quality: 85,
      },
      render: renderOgImage,
    }),
    svelte(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    shikiConfig: {
      themes: {
        light: "vitesse-light",
        dark: "vitesse-dark",
      },
    },
  },
});
