import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (f) => readFileSync(new URL(`../dist/${f}`, import.meta.url), 'utf8');
const site = 'https://www.dennisdt.com';
const pages = { '/': read('index.html'), '/work': read('work.html'), '/consulting': read('consulting.html'), '/about': read('about.html'), '/404': read('404.html') };
const each = (fn) => Object.entries(pages).forEach(([path, html]) => fn(html, path));
const links = (html) => [...html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => ({ tag, href: tag.match(/href="([^"]*)"/)[1] }));

test('every page passes link equity to VantaSoft and Telvana', () => each((html, path) => {
  for (const host of ['www.vantasoft.com', 'telvana.com']) {
    const found = links(html).filter((l) => l.href.startsWith(`https://${host}/`));
    assert.ok(found.length, `${path} has no link to ${host}`);
    found.forEach(({ tag }) => assert.doesNotMatch(tag, /nofollow|ugc|sponsored|noreferrer/));
  }
}));

test('every page has one h1, its own title and description, and the right canonical', () => {
  const seen = new Set();
  each((html, path) => {
    assert.equal(html.match(/<h1\b/g).length, 1, path);
    assert.ok(html.includes(`<link rel="canonical" href="${site}${path}"`), `canonical on ${path}`);
    for (const re of [/<title>([^<]{10,65})<\/title>/, /name="description" content="([^"]{20,165})"/]) {
      const value = html.match(re)?.[1];
      assert.ok(value && !seen.has(value), `${path} ${re}`);
      seen.add(value);
    }
  });
});

test('structured data parses and names the person on every page', () => each((html, path) => {
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert.ok(graph.some((n) => n['@type'] === 'Person' && n.name === 'Dennis Tran'), path);
}));

test('internal links and anchors resolve', () => each((html, path) => {
  for (const { href } of links(html).filter((l) => /^[/#]/.test(l.href))) {
    const [to, id] = href.split('#');
    const target = pages[to || path];
    assert.ok(target, `${path} links to ${href}`);
    if (id) assert.ok(target.includes(`id="${id}"`), `${path} links to missing ${href}`);
  }
}));

test('the sitemap lists the public pages, and the domain and assets ship', () => {
  const locs = [...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(/\/$/, '')).sort();
  assert.deepEqual(locs, [site, `${site}/about`, `${site}/consulting`, `${site}/work`]);
  assert.equal(read('CNAME').trim(), 'www.dennisdt.com');
  for (const f of ['robots.txt', 'og.jpg', 'favicon.svg', 'apple-touch-icon.png', 'dennis-tran.jpg']) assert.ok(existsSync(new URL(`../dist/${f}`, import.meta.url)), f);
});
