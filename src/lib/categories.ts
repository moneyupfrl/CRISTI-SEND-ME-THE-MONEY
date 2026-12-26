import type { Category } from "@/lib/posts";

export type CategoryHub = {
  category: Category;
  slug: string;
  title: string;
  description: string;
  intro: string;
};

export const CATEGORY_HUBS = [
  {
    category: "AI & Tech",
    slug: "ai-tech",
    title: "AI & Tech Guides: Practical Tools, Privacy, and How-Tos",
    description:
      "Practical AI and technology guides: compare tools, protect your data, troubleshoot devices, and follow clear step-by-step workflows.",
    intro:
      "Technology should make the next task easier, not add another layer of guesswork. Explore grounded guides to AI tools, software, privacy, and digital workflows. Each article starts with a real question, explains tradeoffs in plain language, and gives you a way to check the result before you rely on it.",
  },
  {
    category: "Make Money",
    slug: "make-money",
    title: "Make Money Guides: Freelancing, Digital Products, and Pricing",
    description:
      "Realistic guides to freelancing and digital products, including pricing, platform costs, first-client portfolios, and practical business basics.",
    intro:
      "Starting a small online business takes more than a clever idea. These guides help you scope a service, make a digital product worth paying for, understand platform costs, and test demand without promising easy income. Expect practical steps, honest limits, and reminders to check rules that change by platform and location.",
  },
  {
    category: "Gaming",
    slug: "gaming",
    title: "Gaming Guides: Fix Lag, Tune Settings, and Play More Smoothly",
    description:
      "Hands-on PC and home-network gaming guides for lower latency, smoother recording, and responsive controls without risky tweaks.",
    intro:
      "A stutter, dropped packet, or delayed button press can have several causes. Start with these PC and network guides to isolate the problem, make reversible changes, and compare results under the same conditions. We favor official settings and measured troubleshooting over miracle apps and random registry tweaks.",
  },
  {
    category: "How-To",
    slug: "how-to",
    title: "How-To Guides: Clear Steps for Everyday Tech and Home Problems",
    description:
      "Step-by-step how-to guides for common Windows, PDF, appliance, and everyday problems—with safety notes and clear next steps.",
    intro:
      "When something stops working, you need an answer you can follow—not a list of vague suggestions. Browse clear instructions for everyday software, documents, devices, and home tasks. Each guide calls out the important precautions, explains when steps vary, and tells you when it is safer to stop and get qualified help.",
  },
] satisfies readonly CategoryHub[];

export function getCategoryHub(slug: string) {
  return CATEGORY_HUBS.find((hub) => hub.slug === slug);
}

export function getCategoryHubForCategory(category: Category) {
  return CATEGORY_HUBS.find((hub) => hub.category === category);
}
