// Builds the site. No dependencies: run with `node scripts/build.mjs`.
//
//   dist/                  the real site, one folder per page (clean URLs)
//   preview/index.html     the whole site in one file, pages switched by #hash

import { mkdir, readFile, writeFile, readdir, copyFile, rm } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../src/data/site.mjs";
import { agencies } from "../src/data/agencies.mjs";
import { routes, header, footer, notFoundPage, navSection, esc } from "../src/templates.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (p) => join(root, "src", p);
const dist = join(root, "dist");
const preview = join(root, "preview");

const FONTS =
  "https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600;700&family=Instrument+Sans:wght@400;500;600&display=swap";

// Route key -> URL path on the real site.
function pathOf(key) {
  const [kind, slug] = key.split(":");
  switch (kind) {
    case "home": return "/";
    case "agencies": return "/firms/";
    case "agency": return `/firms/${slug}/`;
    case "disciplines": return "/categories/";
    case "discipline": return `/${slug}/`;
    case "guides": return "/guides/";
    case "guide": return `/guides/${slug}/`;
    case "method": return "/how-we-review/";
    case "contact": return "/contact/";
    default: throw new Error(`Unknown route ${key}`);
  }
}

// Route key -> hash in the single-file preview.
function hashOf(key) {
  const [kind, slug] = key.split(":");
  return { home: "home", agencies: "firms", agency: `firm-${slug}`, disciplines: "categories", discipline: slug, guide: `guide-${slug}`, method: "how-we-review" }[kind] ?? kind;
}

const abs = (key) => site.url + pathOf(key);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#2c2c2c"/><rect x="8" y="8" width="16" height="16" fill="none" stroke="#0d99ff" stroke-width="2"/><g fill="#fff" stroke="#0d99ff" stroke-width="1.6"><rect x="5" y="5" width="6" height="6"/><rect x="21" y="5" width="6" height="6"/><rect x="5" y="21" width="6" height="6"/><rect x="21" y="21" width="6" height="6"/></g></svg>`;

const css = await readFile(src("styles.css"), "utf8");
const client = await readFile(src("client.js"), "utf8");
const router = await readFile(src("router.js"), "utf8");
const ldScript = (jsonld = []) =>
  jsonld.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`).join("\n");

// ---------- the real site ----------

async function buildSite() {
  await rm(dist, { recursive: true, force: true });
  const ctx = { href: pathOf, abs, logo: (f) => `/logos/${f}` };

  const page = (key, p) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${key ? `<link rel="canonical" href="${abs(key)}">` : ""}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
${key ? `<meta property="og:url" content="${abs(key)}">` : ""}
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#2c2c2c">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/styles.css">
${ldScript(p.jsonld)}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(ctx, key || "")}
<main id="main">${p.main}</main>
${footer(ctx)}
<script>${client}</script>
</body>
</html>
`;

  const all = routes();
  for (const r of all) {
    const out = join(dist, pathOf(r.key), "index.html");
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, page(r.key, r.render(ctx)));
  }
  await writeFile(join(dist, "404.html"), page("", notFoundPage(ctx)));
  await writeFile(join(dist, "styles.css"), css);
  await writeFile(join(dist, "icon.svg"), icon);

  const pub = join(root, "public");
  const copyDir = async (from, to) => {
    await mkdir(to, { recursive: true });
    for (const e of await readdir(from, { withFileTypes: true })) {
      if (e.isDirectory()) await copyDir(join(from, e.name), join(to, e.name));
      else await copyFile(join(from, e.name), join(to, e.name));
    }
  };
  await copyDir(pub, dist);

  const urls = all
    .map((r) => `  <url><loc>${abs(r.key)}</loc><lastmod>${site.reviewedISO}</lastmod></url>`)
    .join("\n");
  await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  return all.length + 1;
}

// ---------- the single-file preview ----------

async function buildPreview() {
  await rm(preview, { recursive: true, force: true });
  await mkdir(preview, { recursive: true });
  // Logos ship beside the page and load by relative path.
  await mkdir(join(preview, "logos"), { recursive: true });
  for (const a of agencies.filter((x) => x.logo)) await copyFile(join(root, "public", "logos", a.logo), join(preview, "logos", a.logo));
  const ctx = { href: (k) => `#${hashOf(k)}`, abs, logo: (f) => `logos/${f}` };

  const all = routes();
  const map = { "": "home" };
  const sections = all
    .map((r) => {
      map[hashOf(r.key)] = r.key;
      const p = r.render(ctx);
      return `<div data-page="${esc(r.key)}" data-nav="${esc(navSection(r.key))}" data-title="${esc(p.title)}"${r.key === "home" ? "" : " hidden"}>${p.main}</div>`;
    })
    .join("\n");

  const hot = `<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>`;

  const homeTitle = all[0].render(ctx).title;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(homeTitle)}</title>
<meta name="claude:search" content="A web directory ranking the ten best mobile app design firms for 2027, with a profile page for each firm, category pages for design and development, fintech, healthcare and consumer apps, buyer guides and a searchable firm list. The look borrows from design tools: headlines sit in a blue selection frame, the ranking is shown as a layers panel and trade-offs appear on yellow sticky notes. It resembles an agency directory or buyer guide like Clutch or a top-ten listicle.">
<meta name="description" content="${esc(site.description)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<style>${css}</style>
</head>
<body>
${header(ctx, "home")}
<main id="main">
${sections}
</main>
${footer(ctx)}
<script>const ROUTES=${JSON.stringify(map)};</script>
<script>${router}</script>
<script>${client}</script>
${hot}
</body>
</html>
`;
  await writeFile(join(preview, "index.html"), html);
  return Buffer.byteLength(html);
}

const n = await buildSite();
const size = await buildPreview();
console.log(`Built ${n} pages into dist/ and a ${(size / 1024).toFixed(0)} KB single-file preview into preview/index.html`);
