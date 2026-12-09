// Tells IndexNow engines (Bing, and through it Copilot and ChatGPT search,
// plus Yandex, Seznam, Naver) that the site's pages changed, so they
// recrawl now instead of on their own schedule.
//
// Run after a production deploy:
//   pnpm --filter web indexnow
// or for specific URLs:
//   pnpm --filter web indexnow https://frescari.com.br/para-produtores
//
// With no URLs it submits every <loc> in the live sitemap. The key is
// public by design: the engines check it against the file at
// https://frescari.com.br/<key>.txt (apps/web/public).

const HOST = "frescari.com.br";
const KEY = "b53bc0ba38e224822b6279e20e4099a3";
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function sitemapUrls() {
  const response = await fetch(`https://${HOST}/sitemap.xml`);

  if (!response.ok) {
    throw new Error(`sitemap.xml answered ${response.status}`);
  }

  const xml = await response.text();

  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].trim(),
  );
}

async function main() {
  const urlList =
    process.argv.length > 2 ? process.argv.slice(2) : await sitemapUrls();
  const foreign = urlList.filter((url) => new URL(url).host !== HOST);

  if (foreign.length > 0) {
    throw new Error(`URLs outside ${HOST}: ${foreign.join(", ")}`);
  }

  if (urlList.length === 0) {
    throw new Error("no URLs to submit");
  }

  const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`);

  if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
    throw new Error(
      `key file https://${HOST}/${KEY}.txt is not live yet: deploy first`,
    );
  }

  const response = await fetch(ENDPOINT, {
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList,
    }),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    method: "POST",
  });

  // 200 = accepted, 202 = accepted, key validation pending.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(
      `IndexNow answered ${response.status}: ${await response.text()}`,
    );
  }

  console.log(
    `IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`,
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
