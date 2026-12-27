import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
const base = process.env.SMOKE_BASE_URL ?? "http://localhost:3000";
function walk(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]); }
const routes = ["/","/download","/releases","/changelog","/community","/privacy","/security","/license","/whats-new","/xampp-alternative","/migrate-from-xampp","/vs/laragon","/vs/herd",...walk("content/docs").filter(f=>f.endsWith(".mdx")).map(f=>"/docs/"+path.relative("content/docs",f).replaceAll("\\","/").replace(/(?:\/)?index\.mdx$|\.mdx$/g,"")).map(p=>p.replace(/\/$/,""))];
const htmlByPath = new Map();
const guideResponse = await fetch(base + "/DEVSTACKBOX.md");
assert.equal(guideResponse.status, 200, "AI guide URL");
assert.match(guideResponse.headers.get("content-type") ?? "", /^text\/(?:plain|markdown)(?:;|$)/i);
const guide = await guideResponse.text();
assert.equal(guide.replaceAll("\r\n", "\n"), fs.readFileSync("public/DEVSTACKBOX.md", "utf8").replaceAll("\r\n", "\n"), "served guide matches prepared source");
for (const alias of ["/llms.txt", "/llms-full.txt"]) {
  const discoveryResponse = await fetch(base + alias);
  assert.equal(discoveryResponse.status, 200, alias);
  assert.equal(await discoveryResponse.text(), guide, "one canonical guide at " + alias);
}
for (const route of routes) {
  const response = await fetch(base+route); assert.equal(response.status,200,route);
  const html=await response.text(); htmlByPath.set(route,html);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,route+" must have one H1");
  if (route === "/" || route === "/docs" || route.startsWith("/docs/user-guide/") || route.startsWith("/docs/getting-started/")) {
    assert.doesNotMatch(html, /isolated demonstration profile|captured at native 1920|native HD capture with demonstration data|release availability is shown separately/i, route+" contains an internal screenshot note");
  }
  const expected = new URL(route, "https://www.devstackbox.com");
  const canonicals = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)];
  assert.equal(canonicals.length, 1, route+" canonical count");
  const href = canonicals[0][0].match(/\bhref="([^"]+)"/)?.[1];
  assert.equal(new URL(href).href, expected.href, route+" canonical destination");
  assert.ok(!/Content not found\.|Laragon Pro adds|Free tier limits/.test(html),route+" stale content");
}
const failures=[];
const comparisonPath = "/xampp-alternative";
const httpsGuidePath = "/docs/user-guide/local-https";
for (const [from, to] of [
  ["/", comparisonPath],
  ["/", httpsGuidePath],
  [comparisonPath, httpsGuidePath],
  [comparisonPath, "/download"],
  ["/docs/getting-started/installation", httpsGuidePath],
]) {
  assert.ok(htmlByPath.get(from).includes(`href="${to}"`), `${from} must link to ${to}`);
}
assert.ok(htmlByPath.get(httpsGuidePath).includes('href="https://www.devstackbox.com/download"'), "HTTPS guide links to the installer page");
for (const page of [comparisonPath, httpsGuidePath]) {
  assert.ok(guide.includes("https://www.devstackbox.com" + page), "AI guide links to " + page);
}
assert.ok(htmlByPath.get("/").includes('href="/DEVSTACKBOX.md"'), "homepage links to AI guide");
const assets = new Set();
for(const [route,html] of htmlByPath) {
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href=match[1].replaceAll("&amp;","&");
    if(/^(?:mailto:|tel:|data:)/.test(href)) continue;
    const url=new URL(href,base+route);
    if(url.origin!==new URL(base).origin || url.pathname.startsWith("/_next/")) continue;
    if(htmlByPath.has(url.pathname)) {
      if(url.hash) {
        const id=decodeURIComponent(url.hash.slice(1));
        if(!htmlByPath.get(url.pathname).includes('id="'+id+'"')) failures.push(route+" → "+href+" (missing anchor)");
      }
    } else assets.add(url.pathname);
  }
}
for(const asset of assets) { const r=await fetch(base+asset); if(!r.ok) failures.push(asset+" ("+r.status+")"); }
assert.deepEqual(failures,[]);
assert.equal((await fetch(base+"/not-a-real-page")).status,404);
const stable = htmlByPath.get("/download").match(/Latest stable: v?([\d.]+)/)?.[1];
for (const route of ["/", "/download"]) {
  const html = htmlByPath.get(route);
  assert.ok(!html.includes("v0.1.23 preview"), route + " stale preview label");
  if (stable === "0.1.24") assert.ok(html.includes("New in v0.1.24"), route + " release label");
  assert.ok(!html.includes("New in v0.1.23"));
  assert.ok(html.includes('href="/docs/user-guide/php#composer"'), route + " Composer guide");
  assert.ok(html.includes('href="/docs/user-guide/settings#local-mcp"'), route + " MCP guide");

}
assert.ok(htmlByPath.get("/changelog").includes("Composer 2.11.4"));
assert.ok(htmlByPath.get("/changelog").includes("Local MCP"));
const sitemap=await (await fetch(base+"/sitemap.xml")).text();
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.deepEqual(new Set(urls.map(url => new URL(url).pathname)), new Set(routes), "sitemap covers public routes");
assert.ok(htmlByPath.get("/").includes('href="/docs/getting-started/multiple-php-versions-windows"'), "homepage links directly to the tutorial");
assert.equal(new Set(urls).size,urls.length,"duplicate sitemap URLs");
assert.equal((await fetch(base+"/api/search?query=installation")).status,200);
const downloadHtml = htmlByPath.get("/download");
assert.match(downloadHtml, /Windows protected your PC/);
assert.ok(downloadHtml.includes('id="update-restart"'));
assert.ok(downloadHtml.includes("FEE2883006C22B7DA4603861DF83B9AFDA896A7DE94763E1B4CF991FB967D3CE"));
if (stable === "0.1.24") {
  assert.ok(downloadHtml.includes("3A2CBAD9C6D6807A3BF9D4D1DBDB904FC05AB2FC836883BD305F8A5A66819EFE"));
  assert.ok(downloadHtml.includes("/download/v0.1.24/DevStackBox_0.1.24_x64-setup.exe"));
}
assert.match(downloadHtml, /Unknown publisher/);
if (downloadHtml.includes("Installer SHA-256")) {
  assert.match(downloadHtml, />[A-F0-9]{64}<\/code>/);
  assert.match(downloadHtml, /Get-FileHash -Algorithm SHA256 -LiteralPath/);
  assert.ok(!downloadHtml.includes("path-to-installer.exe"));
}
assert.ok(downloadHtml.includes('id="upgrade-recovery"'));
assert.ok(downloadHtml.includes('config.inc.php.dsb-upgrade-backup'));
assert.ok(downloadHtml.includes('_www_preserve'));
assert.ok(downloadHtml.includes('/download/v0.1.22/DevStackBox_0.1.22_x64-setup.exe'));
assert.ok(downloadHtml.includes('D9F54708F067AA7CA73C6C4348E49A09EAB2B2E70544C4C5ACA0E9DFFCFADB3B'));
console.log("PASS: "+routes.length+" pages, headings, canonicals, internal links/anchors, assets, 404, sitemap, and search.");
