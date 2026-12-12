import assert from 'node:assert/strict';
const base = process.argv[2] || 'http://localhost:3000';
const origin = process.env.EXPECTED_SITE_ORIGIN;
const paths = ['/', '/projects', '/knowledge', '/thinking', '/ai', '/experience', '/contact',
  ...['sidekick','sacred-hoof-and-hand','a-plus-drill','black-widow-museum','thermalnote','xuvia'].map(p=>`/projects/${p}`)];
const known = new Set(paths);
const assets = new Set();
const results = await Promise.all(paths.map(async path => {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path}: HTTP status`);
  const html = await response.text();
  for (const [,asset] of html.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g)) assets.add(asset);
  const documentHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  assert.equal((documentHtml.match(/<h1\b/g) || []).length, 1, `${path}: one main heading`);
  assert.match(documentHtml, /<main[^>]+id="main-content"/, `${path}: skip-link target`);
  assert.match(documentHtml, /<title>[^<]*Robert Greenwood[^<]*<\/title>/, `${path}: page title`);
  assert.doesNotMatch(documentHtml, /TODO|TBD|lorem ipsum|example\.com|technologyCandidates|reviewed/, `${path}: no draft content`);
  if (origin) {
    assert.match(documentHtml, /rel="canonical"/, `${path}: canonical configured`);
    assert.ok(documentHtml.includes(new URL(path, origin).href), `${path}: production origin`);
  } else {
    assert.doesNotMatch(documentHtml, /rel="canonical"/, `${path}: no invented canonical`);
    assert.match(documentHtml, /noindex/, `${path}: unconfigured origin is not indexed`);
  }
  for (const [,href] of documentHtml.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const target = href.split('#')[0];
    assert.ok(known.has(target), `${path}: unexpected or broken internal link ${target}`);
  }
  for (const [,href] of documentHtml.matchAll(/<a\b[^>]*\bhref="#([^"]+)"/g)) {
    assert.ok(documentHtml.includes(`id="${href}"`), `${path}: anchor ${href} exists`);
  }
  return path;
}));
for (const asset of assets) {
  const response = await fetch(new URL(asset.replaceAll('&amp;', '&'),base));
  assert.equal(response.status,200,`Static asset ${asset}`);
}
for (const path of ['/opengraph-image','/icon.svg','/robots.txt','/sitemap.xml']) {
  const response = await fetch(new URL(path,base));
  assert.equal(response.status,200,`${path}: HTTP status`);
  const body = await response.text();
  if (path === '/opengraph-image') assert.match(response.headers.get('content-type'),/image\/png/);
  if (path === '/robots.txt') assert.ok(body.includes(origin ? 'Allow: /' : 'Disallow: /'));
  if (path === '/sitemap.xml') {
    const count = (body.match(/<loc>/g)||[]).length;
    assert.equal(count,origin ? paths.length : 0,'Sitemap URL count');
  }
}
assert.equal((await fetch(new URL('/projects/not-a-real-project',base))).status,404,'Unknown project returns 404');
console.log(`PASS: ${results.length} content routes; ${assets.size} static assets; internal links and anchors; metadata; OG image; favicon; robots; sitemap; 404.`);
