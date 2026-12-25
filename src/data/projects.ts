export interface Project {
  name: string;
  nameJa?: string;
  summary: string;
  href: string;
  repo: string;
  tags: string[];
  featured?: boolean;
}

/** Real public work from github.com/ShiinaSaku — descriptions taken from each repo. */
export const projects: Project[] = [
  {
    name: "Yozora",
    nameJa: "夜空",
    summary:
      "Anime discovery engine with a live broadcast radar, seasonal catalog, creditless theme-song player, and personal watchlists. Built with Astro and Svelte on Cloudflare Workers.",
    href: "https://yozora.moe",
    repo: "https://github.com/ShiinaSaku/yozora",
    tags: ["Astro", "Svelte", "Cloudflare"],
    featured: true,
  },
  {
    name: "Hayate",
    nameJa: "疾風",
    summary:
      "Encrypted, compressed LAN file transfer in one binary — no cloud, no accounts, no SSH. QUIC transport, 4-word pairing phrases, and a local web dashboard.",
    href: "https://hayate.shiina.xyz",
    repo: "https://github.com/ShiinaSaku/Hayate",
    tags: ["Rust", "QUIC", "CLI"],
    featured: true,
  },
  {
    name: "GitHub Card",
    summary:
      "Live SVG GitHub profile cards for READMEs. Stars, commits, and languages refresh automatically. Built with Bun and Elysia, served from card.shiina.xyz.",
    href: "https://card.shiina.xyz",
    repo: "https://github.com/ShiinaSaku/Github-Card",
    tags: ["Bun", "Elysia", "TypeScript"],
    featured: true,
  },
  {
    name: "kura",
    nameJa: "蔵",
    summary:
      "A self-hosted fork of github-readme-stats on a more stable web stack, serving profile stats from Cloudflare Workers.",
    href: "https://kura.typeflu.workers.dev",
    repo: "https://github.com/ShiinaSaku/kura",
    tags: ["TypeScript", "Workers"],
  },
  {
    name: "fastcast",
    summary:
      "A TypeScript library for programmatically modifying JavaScript and TypeScript source with a simplified, familiar syntax.",
    href: "https://github.com/ShiinaSaku/fastcast",
    repo: "https://github.com/ShiinaSaku/fastcast",
    tags: ["TypeScript"],
  },
  {
    name: "kakehashi",
    nameJa: "架け橋",
    summary: "A CORS proxy for nightly.link builds, running on Cloudflare Workers and Hono.",
    href: "https://kakehashi.typeflu.workers.dev",
    repo: "https://github.com/ShiinaSaku/kakehashi",
    tags: ["Hono", "Workers"],
  },
];
