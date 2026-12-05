// Network-free check: every public page of the Pages build carries its own share preview (OGP),
// and the not-found page carries none.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {buildPages, withPageHead, exportMethods, PUBLIC_URL} from '../scripts/build-pages.mjs';

const PAGES = {
  'index.html': PUBLIC_URL,
  'border-history.html': PUBLIC_URL + 'border-history.html',
  'e-border.html': PUBLIC_URL + 'e-border.html',
  'calculation-methods.html': PUBLIC_URL + 'calculation-methods.html',
};
const count = (text, pattern) => (text.match(pattern) || []).length;
const attr = (text, re) => text.match(re)?.[1];

test('each public page has one set of OGP tags pointing at its own address', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'poco-ogp-'));
  try {
    await buildPages({out: dir});
    for (const [name, url] of Object.entries(PAGES)) {
      const page = await readFile(join(dir, name), 'utf8');
      for (const property of ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:url', 'og:image']) {
        assert.equal(count(page, new RegExp(`<meta property="${property}" content="[^"]+">`, 'g')), 1, name + ' ' + property);
      }
      assert.equal(count(page, /<meta name="twitter:card" content="summary">/g), 1, name + ' twitter:card');
      assert.equal(attr(page, /<meta property="og:url" content="([^"]+)">/), url, name + ' og:url');
      assert.equal(attr(page, /<meta property="og:image" content="([^"]+)">/), PUBLIC_URL + 'meter-icon-512.png', name + ' og:image');
      assert.equal(attr(page, /<meta property="og:title" content="([^"]+)">/), attr(page, /<title>([^<]+)<\/title>/), name + ' og:title');
      assert.equal(attr(page, /<meta property="og:description" content="([^"]+)">/), attr(page, /<meta name="description" content="([^"]+)">/), name + ' og:description');
    }
    const missing = await readFile(join(dir, '404.html'), 'utf8');
    assert.doesNotMatch(missing, /og:|twitter:card/);
  } finally {
    await rm(dir, {recursive: true, force: true});
  }
});

test('the page head refuses a source that already declares OGP tags', () => {
  const source = '<!doctype html><html><head><meta charset="utf-8"><meta property="og:title" content="x"><title>x｜ポコメーター番長</title></head></html>';
  assert.throws(() => withPageHead(source, 'e-border.html'), /already declares og: tags/);
});

test('a double quote in the page title stays inside the og:title attribute', () => {
  const source = '<!doctype html><html><head><meta charset="utf-8"><title>"E帯"の記録｜ポコメーター番長</title></head><body></body></html>';
  const html = withPageHead(source, 'e-border.html');
  assert.match(html, /<meta property="og:title" content="&quot;E帯&quot;の記録｜ポコメーター番長">/);
});

test('the methods page is refused when its inline script is not in the CSP', async () => {
  const source = await readFile(new URL('../calculator/calculation-methods.html', import.meta.url), 'utf8');
  assert.ok(exportMethods(source, {goatcounter: ''}).includes('<title>'));
  const changed = source.replace(/<script>/, '<script>/* edited */');
  assert.notEqual(changed, source);
  assert.throws(() => exportMethods(changed, {goatcounter: ''}), /CSP misses a script hash/);
});

test('the methods page is refused when its hand-written script-src is loosened', async () => {
  const source = await readFile(new URL('../calculator/calculation-methods.html', import.meta.url), 'utf8');
  for (const [from, to, error] of [
    ["script-src 'sha256-", "script-src 'unsafe-inline' 'sha256-", /allows 'unsafe-inline'/],
    ["script-src 'sha256-", "script-src https: 'sha256-", /allows https:/],
    ["script-src 'sha256-", "script-src https://*.example.com 'sha256-", /allows https:\/\/\*/],
    ["default-src 'none';", "default-src 'none'; script-src-elem 'self';", /script-src-elem\/attr/],
    ["script-src 'sha256-", "script-src http://cdn.example.com 'sha256-", /allows http:\/\/cdn/],
    ["script-src 'sha256-", "script-src filesystem: 'sha256-", /allows filesystem:/],
    ['<main', '<main onclick="go()"', /inline event handler/],
  ]) {
    const changed = source.replace(from, to);
    assert.notEqual(changed, source);
    assert.throws(() => exportMethods(changed, {goatcounter: ''}), error);
  }
});
