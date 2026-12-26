export const SITE_NAME = "BrainPower";
export const SITE_DESCRIPTION =
  "Practical, clear guides on AI, technology, making money, gaming, and the everyday how-tos that help you do more.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://brainpower-virid.vercel.app"
).replace(/\/+$/, "");

export const CATEGORIES = [
  "AI & Tech",
  "Make Money",
  "Gaming",
  "How-To",
] as const;
