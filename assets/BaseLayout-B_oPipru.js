import { c as createAstro, a as createComponent, b as renderTemplate, d as addAttribute, f as renderSlot, g as renderHead, u as unescapeHTML } from './astro/server-BuzdJ34U.js';
import 'piccolore';
import 'clsx';
import { p as publicIndexing } from './site-BuiUXoZV.js';
/* empty css                         */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://au.rockhoundmaps.com");
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const { title, description, schema, image: ogFile = "/images/og-australia.jpg", crumbs, modified, noindex = false, ogType = "website" } = Astro2.props;
  const imageAlt = Astro2.props.imageAlt ?? "Illustration of Australian mineral specimens";
  const canonical = new URL(Astro2.url.pathname, Astro2.site).href;
  const image = new URL(ogFile, Astro2.site).href;
  const nav = [
    { href: "/map/", label: "Map" },
    { href: "/states/", label: "States" },
    { href: "/locations/", label: "Locations" },
    { href: "/near/", label: "Near you" },
    { href: "/materials/", label: "Materials" },
    { href: "/rocks/", label: "Minerals" },
    { href: "/fee-digs/", label: "Fee digs" },
    { href: "/licence-checker/", label: "Licence checker" },
    { href: "/beginners/", label: "Beginners" }
  ];
  const footerHubs = [
    { href: "/map/", label: "Interactive map" },
    { href: "/states/", label: "State guides" },
    { href: "/licence-checker/", label: "Licence checker" },
    { href: "/trip-planner/", label: "Trip planner" },
    { href: "/locations/", label: "Location guides" },
    { href: "/near/", label: "Near-city day trips" },
    { href: "/materials/", label: "Find a material" },
    { href: "/rocks/", label: "Mineral profiles" },
    { href: "/fee-digs/", label: "Fee digs & tours" },
    { href: "/clubs/", label: "Clubs" },
    { href: "/shows/", label: "Shows" },
    { href: "/museums/", label: "Museums" },
    { href: "/identify/", label: "Identify finds" },
    { href: "/beginners/", label: "Beginners" },
    { href: "/safety/", label: "Safety" },
    { href: "/tools/", label: "Tools" },
    { href: "/techniques/", label: "Techniques" },
    { href: "/gold/", label: "Gold" },
    { href: "/fossils/", label: "Fossils" },
    { href: "/itineraries/", label: "Itineraries" }
  ];
  const network = [
    { href: "https://rockhoundmaps.com", label: "USA" },
    { href: "https://ca.rockhoundmaps.com", label: "Canada" },
    { href: "https://shop.rockhoundmaps.com", label: "Shop" }
  ];
  const footerTrust = [
    { href: "/about/", label: "About" },
    { href: "/about/verification/", label: "Verification method" },
    { href: "/corrections/", label: "Corrections" },
    { href: "/sources/", label: "Sources" },
    { href: "/contact/", label: "Contact" },
    { href: "/privacy/", label: "Privacy" },
    { href: "/terms/", label: "Terms & disclaimer" },
    { href: "/sitemap/", label: "Sitemap" }
  ];
  const org = {
    "@type": "Organization",
    name: "Rockhound Maps Australia",
    url: new URL("/", Astro2.site).href,
    logo: new URL("/images/rockhoundmaps-mark.webp", Astro2.site).href
  };
  const graph = Array.isArray(schema) ? [org, ...schema] : schema ? [org, schema] : [org];
  const structured = { "@context": "https://schema.org", "@graph": graph };
  return renderTemplate(_a || (_a = __template(['<html lang="en-AU"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>', '</title><meta name="description"', ">", '<link rel="canonical"', '><link rel="alternate" hreflang="en-AU"', '><link rel="alternate" hreflang="x-default"', ">", '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta name="theme-color" content="#1c1917"><meta property="og:type"', '><meta property="og:site_name" content="Rockhound Maps Australia"><meta property="og:locale" content="en_AU"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:url"', '><meta property="og:image"', '><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"', '><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', '><meta name="twitter:image:alt"', '><script type="application/ld+json">', "<\/script>", '</head> <body> <a class="skip" href="#main">Skip to content</a> <header class="site-header"> <div class="wrap header-inner"> <a class="brand" href="/" aria-label="Rockhound Maps Australia home"> <img class="brand-mark" src="/images/rockhoundmaps-mark.webp" width="182" height="110" alt=""> <span>Rockhound<span class="brand-accent"> Maps</span> <span class="brand-ca">Australia</span></span> </a> <nav aria-label="Main" class="desktop-nav">', '</nav> <nav aria-label="Rockhound Maps network" class="desktop-nav network-nav">', '</nav> <a class="header-cta" href="/map/">Open map <span aria-hidden="true">\u2197</span></a> <details class="mobile-menu"> <summary>Menu <span aria-hidden="true">+</span></summary> <nav aria-label="Mobile">', "", '</nav> </details> </div> </header> <main id="main"> ', " ", ' </main> <footer class="site-footer"> <div class="wrap footer-inner"> <div> <a class="brand" href="/" aria-label="Rockhound Maps Australia home"><img class="brand-mark" src="/images/rockhoundmaps-mark.webp" width="182" height="110" alt=""><span>Rockhound<span class="brand-accent"> Maps</span> <span class="brand-ca">Australia</span></span></a> <p>Fossicking (rockhounding) guides for every Australian state and territory, with dated access status, official sources and honest odds. A map pin is an area reference \u2014 never permission to collect.</p> </div> <nav aria-label="Sections">', '</nav> <nav aria-label="Trust" class="footer-trust">', '</nav> <nav aria-label="Rockhound Maps network" class="footer-trust">', '</nav> <p class="footer-rule">Rules, fees and access change. Confirm with the land manager, operator or official title system before you travel. General information only, not legal advice.</p> <p class="footer-copy">\xA9 2026 Rockhound Maps Australia \xB7 <a href="/sitemap/">Sitemap</a></p> </div> </footer> </body></html>'])), title, addAttribute(description, "content"), (!publicIndexing || noindex) && renderTemplate`<meta name="robots" content="noindex, follow">`, addAttribute(canonical, "href"), addAttribute(canonical, "href"), addAttribute(canonical, "href"), modified && renderTemplate`<meta property="article:modified_time"${addAttribute(modified, "content")}>`, addAttribute(ogType, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(canonical, "content"), addAttribute(image, "content"), addAttribute(imageAlt, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(image, "content"), addAttribute(imageAlt, "content"), unescapeHTML(JSON.stringify(structured).replaceAll("<", "\\u003c")), renderHead(), nav.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), network.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), nav.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), network.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), crumbs && renderTemplate`<nav class="wrap breadcrumbs" aria-label="Breadcrumb"><ol>${crumbs.map((c) => renderTemplate`<li>${c.href ? renderTemplate`<a${addAttribute(c.href, "href")}>${c.name}</a>` : renderTemplate`<span aria-current="page">${c.name}</span>`}</li>`)}</ol></nav>`, renderSlot($$result, $$slots["default"]), footerHubs.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), footerTrust.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), network.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label === "Shop" ? "Rockhound Maps Shop" : `Rockhound Maps ${l.label}`}</a>`));
}, "/home/hatch/workspace/rockhoundmaps-au/site/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
