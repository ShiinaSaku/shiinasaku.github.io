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
    summary: "The modern anime discovery engine, broadcast radar, and theme song player.",
    href: "https://yozora.moe",
    repo: "https://github.com/ShiinaSaku/yozora",
    tags: ["Astro", "Svelte", "Cloudflare"],
    featured: true,
  },
  {
    name: "Hayate",
    nameJa: "疾風",
    summary: "Encrypted, compressed LAN file transfer — one binary, no cloud, no accounts, no SSH.",
    href: "https://hayate.shiina.xyz",
    repo: "https://github.com/ShiinaSaku/Hayate",
    tags: ["Rust", "QUIC", "CLI"],
    featured: true,
  },
  {
    name: "GitHub Card",
    summary:
      "Beautiful, blazing-fast GitHub profile cards. Live SVG cards for a README — stars, commits, languages.",
    href: "https://card.shiina.xyz",
    repo: "https://github.com/ShiinaSaku/Github-Card",
    tags: ["Bun", "Elysia", "TypeScript"],
    featured: true,
  },
  {
    name: "kura",
    nameJa: "蔵",
    summary: "A self-hosted fork of github-readme-stats built on a more stable web stack.",
    href: "https://kura.typeflu.workers.dev",
    repo: "https://github.com/ShiinaSaku/kura",
    tags: ["TypeScript", "Workers"],
  },
  {
    name: "fastcast",
    summary:
      "Programmatically modify JavaScript and TypeScript source codes with a simplified, elegant, and familiar syntax.",
    href: "https://github.com/ShiinaSaku/fastcast",
    repo: "https://github.com/ShiinaSaku/fastcast",
    tags: ["TypeScript"],
  },
  {
    name: "kakehashi",
    nameJa: "架け橋",
    summary: "A CORS proxy for the nightly.link build on Cloudflare Workers and Hono.",
    href: "https://kakehashi.typeflu.workers.dev",
    repo: "https://github.com/ShiinaSaku/kakehashi",
    tags: ["Hono", "Workers"],
  },
];
