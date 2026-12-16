const DEFAULT_API_URL = "https://friendly-dev-backend-eepv.onrender.com/api";

export function getApiUrl(): string {
  const envUrl = import.meta.env.VITE_API_URL;
  if (typeof envUrl === "string" && envUrl.trim().length > 0) {
    return envUrl.trim().replace(/\/+$/, "");
  }
  return DEFAULT_API_URL;
}


const FALLBACK_IMAGE = "/images/no-image.png";

// Old Strapi media records still point at the previous Cloudinary cloud name.
const LEGACY_CLOUDINARY_CLOUD = "/duix09urz/";
const CLOUDINARY_CLOUD = "/sakis-dev/";

export function getImageUrl(url?: string | null): string {
  if (!url) return FALLBACK_IMAGE;
  return url.replace(LEGACY_CLOUDINARY_CLOUD, CLOUDINARY_CLOUD);
}

// "React, Node.js, MongoDB" -> ["React", "Node.js", "MongoDB"]
export function parseTechStack(value?: string | null): string[] {
  if (!value) return [];
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

// One highlight per line; leading "-" / "•" bullets are stripped.
export function parseHighlights(value?: string | null): string[] {
  if (!value) return [];
  return value
    .split(/\r?\n/)
    .map((s) => s.replace(/^\s*[-•*]\s*/, "").trim())
    .filter(Boolean);
}

/** Image for social previews: Cloudinary "large" format if present, otherwise the original. */
export function getOgImageUrl(image?: {
  url: string;
  formats?: { large?: { url: string } };
} | null): string {
  return getImageUrl(image?.formats?.large?.url ?? image?.url);
}
