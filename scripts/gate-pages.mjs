import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { PAGES_VERSION } from './build-pages.mjs';
import { join } from 'node:path';

// Run only on a finished Pages build. Forecast, records, OCR and statistics
// remain on GitHub Pages, independent of the four versioned HTML documents.
const out = process.argv[2] || '_site';
const read = name => readFileSync(join(out, name), 'utf8');
const write = (name, data) => writeFileSync(join(out, name), data);
const pins = JSON.parse(readFileSync(new URL('./delivery-hashes.json', import.meta.url)));
const source = 'https://yoshi1012-play.freefreelife2000.chatgpt.site/meter/' + PAGES_VERSION.version + '/';
const cacheName = 'meter-approved-html-v1';
const pages = ['index.html', 'calculation-methods.html', 'border-history.html', 'e-border.html'];
const worker = read('meter-sw.js');
const markers = ['APP','METHOD','HISTORY','EBORDER'].map(key =>
  worker.match(new RegExp("const " + key + "_MARKER = '([^']+)'"))[1]);
for (const [i, name] of pages.entries()) {
  const raw = readFileSync(join(out, name));
  if (createHash('sha256').update(raw).digest('base64') !== pins[name] || !raw.includes(markers[i])) {
    throw Error('配信窓口の版と一致しません。公開前に配信元と照合値を更新してください。 ' + name);
  }
}

// Shared by the launcher and worker. Verify even a previously saved copy.
async function verified(response, name) {
  if (!response || response.status !== 200) throw Error();
  const bytes = await response.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  if (btoa(String.fromCharCode(...new Uint8Array(digest))) !== pins[name]) throw Error();
  return bytes;
}
async function approved(name) {
  const url = source + name;
  // Only previously authorized copies work without a connection. Never
  // substitute one for a failed online request or a denial.
  if (!navigator.onLine) return verified(await (await caches.open(cacheName)).match(url), name);
  const response = await fetch(url, {
    credentials:'omit', cache:'no-store', redirect:'error', signal:AbortSignal.timeout(30000)
  });
  if (response.status === 404) {
    try { await caches.delete(cacheName); } catch {}
    throw Error('hidden');
  }
  const bytes = await verified(response, name);
  try { await (await caches.open(cacheName)).put(url, new Response(bytes)); } catch {}
  return bytes;
}
async function launch(name) {
  try {
    const bytes = await approved(name);
    document.open();
    document.write(new TextDecoder().decode(bytes));
    document.close();
    window.addEventListener('pageshow', e => { if (e.persisted && navigator.onLine) location.reload(); });
  } catch (error) {
    document.querySelector('p').textContent = error.message === 'hidden' ? '現在非公開です。' :
      navigator.onLine ? '配信状態を確認できません。時間をおいて再読み込みしてください。' :
        'この画面を開くには、通信できる状態で一度読み込んでください。';
  }
}
const shared = `const pins = ${JSON.stringify(pins)}, source = '${source}', cacheName = '${cacheName}';
${verified}
${approved}`;
const mark = '<meta name="meter-delivery" content="1">';
for (const [i, name] of pages.entries()) {
  write(name, `<!doctype html>
<html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${mark}
${markers[i]}
${i === 3 ? '' : '<title>ポコメーター番長</title>'}
<link rel="manifest" href="./meter.webmanifest">
<link rel="apple-touch-icon" href="./meter-icon-180.png">
<body style="margin:2rem;font:1rem/1.8 system-ui">
<p role="status">配信状態を確認しています…</p>
<a href="/pococha-tools/" style="display:inline-block;padding:1rem 0">自作ツール置き場へ</a>
<script type="module">
${shared}
${launch}
launch('${name}');
</script></body></html>\n`);
}

// A cached launcher by itself cannot calculate offline. Confirm both pieces;
// help pages are optional, as in the original worker.
async function hasCopy(name) {
  try {
    await verified(await (await caches.open(cacheName)).match(source + name), name);
    return true;
  } catch { return false; }
}
async function prepareCopy(name) {
  if (!await hasCopy(name)) await approved(name);
}
function replaceOnce(code, from, to) {
  if (code.split(from).length !== 2) throw Error('Unexpected worker: ' + from);
  return code.replace(from, () => to);
}
let sw = worker;
for (const [from, to] of [
  ['const CACHE_NAME = CACHE_PREFIX + ', "const CACHE_NAME = CACHE_PREFIX + 'gated-1-' + "],
  ['return (await response.clone().text()).includes(marker);', 'const html = await response.clone().text(); return html.includes(marker) && html.includes(deliveryMark);'],
  ['return (await response.clone().text()).includes(APP_MARKER);', 'const html = await response.clone().text(); return html.includes(APP_MARKER) && html.includes(deliveryMark);'],
  ['async function performPreparation() {', "async function performPreparation() {\n  await prepareCopy('index.html');"],
  ['if (await validAsset(asset, path)) {', "if (await validAsset(asset, path)) {\n        if (pageMarker(path)) await prepareCopy(path.split('/').pop());"],
  ['ready: !!response,', "ready: !!response && await hasCopy('index.html'),"]
]) sw = replaceOnce(sw, from, to);
write('meter-sw.js', `${shared}
const deliveryMark = '${mark}';
${hasCopy}
${prepareCopy}
${sw}`);
