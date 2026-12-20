const explicitSiteUrl = process.env.SITE_URL?.trim();
const publicIndexing = process.env.INDEX_SITE === "true";
if (publicIndexing && !explicitSiteUrl) {
  throw new Error("Set SITE_URL to the final HTTPS origin before enabling INDEX_SITE.");
}
const url = new URL(explicitSiteUrl || process.env.CF_PAGES_URL || "http://localhost:4321");
if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
  throw new Error("SITE_URL must be an origin without credentials, path, query or fragment.");
}
if (publicIndexing && (url.protocol !== "https:" || url.hostname.endsWith(".pages.dev") || url.hostname === "localhost")) {
  throw new Error("Use a final custom HTTPS domain when enabling INDEX_SITE.");
}
const siteOrigin = url.origin;

export { publicIndexing as p, siteOrigin as s };
