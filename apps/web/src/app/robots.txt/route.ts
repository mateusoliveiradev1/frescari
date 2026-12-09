import { CATALOG_REVALIDATE_SECONDS } from "@/lib/catalog-public";
import { getSiteUrl } from "@/lib/catalog-seo";

export const revalidate = 3600;

// Policy chosen by the owner: AI search and AI answers may use the site
// (search, ai-input), model training may not (ai-train=no).
// Content-Signal states the preference; crawlers that only collect
// training data are also disallowed outright, since not all of them read
// Content-Signal. Search and user-triggered agents (OAI-SearchBot,
// ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Googlebot,
// Bingbot) stay allowed through the * group.
const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "CCBot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Bytespider",
  // Google-Extended controls Gemini training and grounding use; it does not
  // affect Google Search crawling or ranking (that is Googlebot).
  "Google-Extended",
] as const;

export async function GET(): Promise<Response> {
  const siteUrl = getSiteUrl();
  const trainingGroups = AI_TRAINING_CRAWLERS.map(
    (agent) => `User-agent: ${agent}\nDisallow: /\n`,
  ).join("\n");
  const body = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/

${trainingGroups}
Sitemap: ${siteUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": `public, s-maxage=${CATALOG_REVALIDATE_SECONDS}, stale-while-revalidate=${CATALOG_REVALIDATE_SECONDS}`,
    },
  });
}
