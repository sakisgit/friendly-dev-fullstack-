import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiC,
  SiChartdotjs,
  SiClaude,
  SiCloudinary,
  SiCplusplus,
  SiCss3,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLeaflet,
  SiMapbox,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiStrapi,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
} from "react-icons/si";
// Not available (or not legible at 14px) in Simple Icons, so taken from other react-icons sets.
import { VscVscode } from "react-icons/vsc";
import { FaJava } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { TbSql } from "react-icons/tb";
import CursorIcon from "~/components/CursorIcon";

export type TechIcon = { icon: IconType; color: string };

// Official brand colours. Dark logos use white, and a few very dark brand
// colours use a lighter tint of the same hue so they stay visible on the dark theme.
const WHITE = "#FFFFFF";

const TECH_ICONS: Record<string, TechIcon> = {
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  html: { icon: SiHtml5, color: "#E34F26" },
  css: { icon: SiCss3, color: "#1572B6" },
  react: { icon: SiReact, color: "#61DAFB" },
  reactnative: { icon: SiReact, color: "#61DAFB" },
  next: { icon: SiNextdotjs, color: WHITE },
  reactrouter: { icon: SiReactrouter, color: "#CA4245" },
  tanstackquery: { icon: SiReactquery, color: "#FF4154" },
  tailwind: { icon: SiTailwindcss, color: "#06B6D4" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3" },
  chart: { icon: SiChartdotjs, color: "#FF6384" },
  framermotion: { icon: SiFramer, color: "#0055FF" },
  node: { icon: SiNodedotjs, color: "#5FA04E" },
  express: { icon: SiExpress, color: WHITE },
  strapi: { icon: SiStrapi, color: "#8E8BFF" }, // brand #4945FF, lightened
  mongodb: { icon: SiMongodb, color: "#47A248" },
  mongoose: { icon: SiMongoose, color: "#E05A5A" }, // brand #880000, lightened
  mysql: { icon: GrMysql, color: "#4FB3D9" }, // brand #4479A1, lightened
  sql: { icon: TbSql, color: "#60A5FA" },
  supabase: { icon: SiSupabase, color: "#3FCF8E" },
  git: { icon: SiGit, color: "#F05032" },
  github: { icon: SiGithub, color: WHITE },
  // No dedicated GitHub Desktop logo in react-icons: octocat in the app icon's purple.
  githubdesktop: { icon: SiGithub, color: "#A371F7" },
  vscode: { icon: VscVscode, color: "#007ACC" },
  npm: { icon: SiNpm, color: "#CB3837" },
  vite: { icon: SiVite, color: "#646CFF" },
  vitest: { icon: SiVitest, color: "#6E9F18" },
  vercel: { icon: SiVercel, color: WHITE },
  cloudinary: { icon: SiCloudinary, color: "#7B93F0" }, // brand #3448C5, lightened
  mapbox: { icon: SiMapbox, color: WHITE },
  leaflet: { icon: SiLeaflet, color: "#199900" },
  claude: { icon: SiClaude, color: "#D97757" },
  cursor: { icon: CursorIcon, color: WHITE },
  c: { icon: SiC, color: "#A8B9CC" },
  "c++": { icon: SiCplusplus, color: "#4F9BE0" }, // brand #00599C, lightened
  java: { icon: FaJava, color: "#F89820" },
};

// Alternative spellings that normalise to a different key.
const ALIASES: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  html5: "html",
  css3: "css",
  reactquery: "tanstackquery",
  tailwindcss: "tailwind",
  framer: "framermotion",
  motion: "framermotion",
  mongo: "mongodb",
  visualstudiocode: "vscode",
  cpp: "c++",
};

/**
 * Normalises a technology name so that case, spacing, punctuation and common
 * suffixes don't matter: "Express.js" → "express", "Tailwind CSS" → "tailwind",
 * "Strapi CMS" → "strapi", "VS Code" → "vscode".
 */
function normalize(name: string): string {
  let key = name.trim().toLowerCase();
  key = key.replace(/\s+(cms|css)$/, "");
  const withoutJs = key.replace(/\.?js$/, "");
  if (withoutJs.length > 1) key = withoutJs;
  return key.replace(/[^a-z0-9+#]/g, "");
}

export function getTechIcon(name: string): TechIcon | undefined {
  const key = normalize(name);
  return TECH_ICONS[key] ?? TECH_ICONS[ALIASES[key]];
}
