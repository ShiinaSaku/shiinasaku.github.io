export const site = {
  name: "Saku Shiina",
  nameJa: "椎名 朔",
  nameKana: "さくしいな",
  role: "Full-Stack Engineer",
  roleJa: "フルスタックエンジニア",
  url: "https://shiina.xyz",
  email: "sakushiina@proton.me",
  github: "https://github.com/ShiinaSaku",
  x: "https://x.com/saku_shiina",
  xHandle: "@saku_shiina",
  orcid: "https://orcid.org/0009-0006-0290-6190",
  yozora: "https://yozora.moe",
  locale: "en_US",
  localeAlt: "ja_JP",
  tagline: "Quiet interfaces. Sharp logic.",
  taglineJa: "静寂なUIに、鋭利なロジックを隠して。",
  bio: "Saku Shiina is a full-stack engineer building calm, fast web products with Astro, TypeScript, Rust, and Go.",
  description:
    "Saku Shiina (椎名 朔) is a full-stack engineer building calm, fast web products with Astro, TypeScript, Rust, and Go.",
  keywords:
    "Saku Shiina, 椎名 朔, 椎名朔, さくしいな, Shiina Saku, full-stack engineer, フルスタックエンジニア, Astro developer, Rust, TypeScript",
} as const;

export const sameAs = [site.github, site.x, site.orcid, site.yozora] as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Writing", href: "/blog/" },
  { label: "Friends", href: "/friends/" },
] as const;

export const socials = [
  { label: "GitHub", href: site.github, icon: "i-simple-icons-github" },
  { label: "X", href: site.x, icon: "i-simple-icons-x" },
  { label: "Email", href: `mailto:${site.email}`, icon: "i-lucide-mail" },
] as const;

export const tools = [
  { icon: "i-simple-icons-typescript", name: "TypeScript" },
  { icon: "i-simple-icons-javascript", name: "JavaScript" },
  { icon: "i-simple-icons-rust", name: "Rust" },
  { icon: "i-simple-icons-go", name: "Go" },
  { icon: "i-simple-icons-python", name: "Python" },
  { icon: "i-simple-icons-react", name: "React" },
  { icon: "i-simple-icons-vuedotjs", name: "Vue" },
  { icon: "i-simple-icons-nextdotjs", name: "Next.js" },
  { icon: "i-simple-icons-nuxt", name: "Nuxt" },
  { icon: "i-simple-icons-astro", name: "Astro" },
  { icon: "i-simple-icons-svelte", name: "Svelte" },
  { icon: "i-simple-icons-bun", name: "Bun" },
  { icon: "i-simple-icons-tailwindcss", name: "Tailwind CSS" },
] as const;
