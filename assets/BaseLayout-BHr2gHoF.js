import { a as createComponent, b as renderTemplate, m as maybeRenderHead, c as createAstro, d as addAttribute, r as renderComponent, f as renderSlot, g as renderHead, u as unescapeHTML } from './astro/server-BuzdJ34U.js';
import 'piccolore';
import { p as publicIndexing } from './site-BuiUXoZV.js';
/* empty css                         */
import 'clsx';

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$AdsterraAds = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<section class="ad-wrap wrap no-print" aria-label="Advertisement"> <p class="ad-label">Advertisement</p> <div class="ad-slot ad-slot-native" data-ad-slot="native"> <div id="container-e5296bc61ebc91b185c7cc7ed90febff"></div> </div> <div class="ad-slot ad-slot-banner" data-ad-slot="banner"></div> </section> <script>\n  (function () {\n    var loaded = {};\n    function loadScript(src) {\n      if (loaded[src]) return;\n      loaded[src] = true;\n      var s = document.createElement("script");\n      s.async = true;\n      s.dataset.cfasync = "false";\n      s.src = src;\n      document.body.appendChild(s);\n    }\n    function collapseIfEmpty(slot) {\n      setTimeout(function () {\n        if (!slot.querySelector("iframe, img, a, ins") && slot.textContent.trim() === "") {\n          slot.classList.add("ad-empty");\n        }\n      }, 6000);\n    }\n    function loadSlot(slot) {\n      var kind = slot.getAttribute("data-ad-slot");\n      if (kind === "native") {\n        loadScript("https://bauval.org/21/e5296bc61ebc91b185c7cc7ed90febff");\n      } else if (kind === "banner") {\n        window.atOptions = {\n          key: "1acba85dc33a0c52fdf8fd1109532f5f",\n          format: "iframe",\n          height: 250,\n          width: 300,\n          params: {},\n        };\n        var s = document.createElement("script");\n        s.async = true;\n        s.dataset.cfasync = "false";\n        s.src = "https://bauval.org/22/1acba85dc33a0c52fdf8fd1109532f5f";\n        slot.appendChild(s);\n      }\n      collapseIfEmpty(slot);\n    }\n    var slots = document.querySelectorAll("[data-ad-slot]");\n    if ("IntersectionObserver" in window) {\n      var io = new IntersectionObserver(\n        function (entries) {\n          entries.forEach(function (e) {\n            if (e.isIntersecting) {\n              io.unobserve(e.target);\n              loadSlot(e.target);\n            }\n          });\n        },\n        { rootMargin: "600px 0px" }\n      );\n      slots.forEach(function (slot) { io.observe(slot); });\n    } else {\n      slots.forEach(loadSlot);\n    }\n    // Popunder + social bar: after load, at idle, never on data-saver.\n    function loadAmbient() {\n      var conn = navigator.connection || {};\n      if (conn.saveData || /^(slow-2g|2g)$/.test(conn.effectiveType || "")) return;\n      loadScript("https://abscloud.org/1/6c8f8359cc146c2a46b4492ab9fbcc81");\n      loadScript("https://bauval.org/14/4d3f012176d170505bd0b3e3df492dfb");\n    }\n    function scheduleAmbient() {\n      if ("requestIdleCallback" in window) {\n        requestIdleCallback(loadAmbient, { timeout: 4000 });\n      } else {\n        setTimeout(loadAmbient, 2500);\n      }\n    }\n    if (document.readyState === "complete") scheduleAmbient();\n    else window.addEventListener("load", scheduleAmbient, { once: true });\n  })();\n<\/script>'])), maybeRenderHead());
}, "/home/hatch/workspace/rockhoundmaps-au/site/src/components/AdsterraAds.astro", void 0);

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
  const showAds = !["/privacy/", "/terms/", "/contact/", "/corrections/"].includes(Astro2.url.pathname);
  return renderTemplate(_a || (_a = __template(['<html lang="en-AU"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>', '</title><meta name="description"', ">", '<link rel="canonical"', '><link rel="alternate" hreflang="en-AU"', '><link rel="alternate" hreflang="x-default"', ">", '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta name="theme-color" content="#1c1917">', "", '<meta property="og:type"', '><meta property="og:site_name" content="Rockhound Maps Australia"><meta property="og:locale" content="en_AU"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:url"', '><meta property="og:image"', '><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"', '><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', '><meta name="twitter:image:alt"', '><script type="application/ld+json">', "<\/script>", '</head> <body> <a class="skip" href="#main">Skip to content</a> <header class="site-header"> <div class="wrap header-inner"> <a class="brand" href="/" aria-label="Rockhound Maps Australia home"> <img class="brand-mark" src="/images/rockhoundmaps-mark.webp" width="182" height="110" alt=""> <span>Rockhound<span class="brand-accent"> Maps</span> <span class="brand-ca">Australia</span></span> </a> <nav aria-label="Main" class="desktop-nav">', '</nav> <nav aria-label="Rockhound Maps network" class="desktop-nav network-nav">', '</nav> <a class="header-cta" href="/map/">Open map <span aria-hidden="true">\u2197</span></a> <details class="mobile-menu"> <summary>Menu <span aria-hidden="true">+</span></summary> <nav aria-label="Mobile">', "", '</nav> </details> </div> </header> <main id="main"> ', " ", " ", ' </main> <footer class="site-footer"> <div class="wrap footer-inner"> <div> <a class="brand" href="/" aria-label="Rockhound Maps Australia home"><img class="brand-mark" src="/images/rockhoundmaps-mark.webp" width="182" height="110" alt=""><span>Rockhound<span class="brand-accent"> Maps</span> <span class="brand-ca">Australia</span></span></a> <p>Fossicking (rockhounding) guides for every Australian state and territory, with dated access status, official sources and honest odds. A map pin is an area reference \u2014 never permission to collect.</p> </div> <nav aria-label="Sections">', '</nav> <nav aria-label="Trust" class="footer-trust">', '</nav> <nav aria-label="Rockhound Maps network" class="footer-trust">', '</nav> <p class="footer-rule">Rules, fees and access change. Confirm with the land manager, operator or official title system before you travel. General information only, not legal advice.</p> <p class="footer-copy">\xA9 2026 Rockhound Maps Australia \xB7 <a href="/sitemap/">Sitemap</a></p> </div> </footer> </body></html>'])), title, addAttribute(description, "content"), (!publicIndexing || noindex) && renderTemplate`<meta name="robots" content="noindex, follow">`, addAttribute(canonical, "href"), addAttribute(canonical, "href"), addAttribute(canonical, "href"), modified && renderTemplate`<meta property="article:modified_time"${addAttribute(modified, "content")}>`, showAds && renderTemplate`<link rel="dns-prefetch" href="https://bauval.org">`, showAds && renderTemplate`<link rel="dns-prefetch" href="https://abscloud.org">`, addAttribute(ogType, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(canonical, "content"), addAttribute(image, "content"), addAttribute(imageAlt, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(image, "content"), addAttribute(imageAlt, "content"), unescapeHTML(JSON.stringify(structured).replaceAll("<", "\\u003c")), renderHead(), nav.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), network.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), nav.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), network.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), crumbs && renderTemplate`<nav class="wrap breadcrumbs" aria-label="Breadcrumb"><ol>${crumbs.map((c) => renderTemplate`<li>${c.href ? renderTemplate`<a${addAttribute(c.href, "href")}>${c.name}</a>` : renderTemplate`<span aria-current="page">${c.name}</span>`}</li>`)}</ol></nav>`, renderSlot($$result, $$slots["default"]), showAds && renderTemplate`${renderComponent($$result, "AdsterraAds", $$AdsterraAds, {})}`, footerHubs.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), footerTrust.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label}</a>`), network.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label === "Shop" ? "Rockhound Maps Shop" : `Rockhound Maps ${l.label}`}</a>`));
}, "/home/hatch/workspace/rockhoundmaps-au/site/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
