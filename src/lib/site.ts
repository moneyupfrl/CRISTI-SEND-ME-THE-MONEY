export const SITE_NAME = "BrainPower";
export const SITE_DESCRIPTION =
  "An independent publication for practical answers, clear tool guides, and step-by-step help across work, tech, money, and home.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://brainpower-virid.vercel.app"
).replace(/\/+$/, "");

export const CATEGORIES = [
  "AI & Tech",
  "Make Money",
  "Gaming",
  "How-To",
  "Personal Finance",
  "Career & Study",
] as const;
