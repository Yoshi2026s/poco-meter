// Builds the GitHub Pages publication (calculator + borders only) into _site/.
// Usage: node scripts/build-pages.mjs [--out=_site]
// Sources are the committed pages in calculator/. Border data is data/borders.json,
// updated by .github/workflows/border-update.yml. No server API is used.
import {readFile, writeFile, mkdir, rm, readdir} from 'node:fs/promises';
import {resolve, relative, isAbsolute, parse} from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {manifest, iconData} from '../calculator/offline-assets.mjs';
import {exportWorker} from './pages-worker.mjs';
import {sealCalculatorHTML, scriptSources} from '../lib/browser-security.mjs';
import {validateData} from '../automation/update-borders-json.mjs';
import {forecastBundle, calendarEventDays} from '../automation/build-meter-factors.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const EVENT_DAYS_AHEAD = 60; // イベントカレンダーで先の予定として載せる日数
// Tool version shown on the page. Change only when the tool itself changes
// (data updates do not change it).
export const PAGES_VERSION = {version: 'v2026.12.09.1', updatedAt: '2026-12-09T14:27:00+09:00', label: '2026/12/09 14:27:00'};
// GoatCounter のサイトコード。空なら計測タグを入れない。
export const GOATCOUNTER_CODE = 'poco-meter';
// Official stable script and SRI: https://www.goatcounter.com/help/countjs-versions
const GOATCOUNTER_SCRIPT = 'https://gc.zgo.at/count.v5.js';
const GOATCOUNTER_INTEGRITY = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
const SITE_VISIT_FILE = 'goatcounter-site-visit.js';
const SITE_VISIT_SCRIPT = await readFile(new URL('./' + SITE_VISIT_FILE, import.meta.url), 'utf8');
export const FOOTER_STORAGE_LINE = '入力は端末内で処理し、このブラウザーに保存します。';
export const GOATCOUNTER_FOOTER = 'アクセス数は GoatCounter で集計しています（Cookie なし。詳しくは免責事項）。';
// E帯の画像読取（tesseract.js）は外部CDNを使わず、同梱したファイルをそのまま配信する（calculator/ocr/NOTICE.md）。
// 日付・数値は jpn、ランクは eng で読む（e-border-ui.mjs の reinitialize('eng')）。
export const OCR_FILES = ['tesseract.min.js', 'worker.min.js', 'tesseract-core-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js', 'jpn.traineddata.gz', 'eng.traineddata.gz'];
// 同梱した第三者ソフトウェアのライセンス表示も公開物に含める（Apache-2.0 の写し・組み込みライブラリの表示）。
export const OCR_NOTICE_FILES = ['NOTICE.md', 'LICENSE-Apache-2.0.txt', 'tesseract.min.js.LICENSE.txt', 'worker.min.js.LICENSE.txt'];
const SITE_VISIT_INTEGRITY = 'sha384-' + createHash('sha384').update(SITE_VISIT_SCRIPT).digest('base64');
const GOATCOUNTER_NOTICE = 'アクセス数の集計に GoatCounter を使用しています（Cookie は使わず、個人を特定する情報は保存しません）。日別の重複を避けるため、この集計用には日付だけをこのブラウザーに保存します。';
const BORDER_FETCH = "fetch('/api/borders',{cache:'no-cache',credentials:'same-origin',signal:controller.signal})";
const BORDER_FETCH_PAGES = "fetch('./data/borders.json',{cache:'no-cache',credentials:'same-origin',signal:controller.signal})";

// Public address of the publication. Used for the share preview and the not-found page.
export const PUBLIC_URL = 'https://yoshi2026s.github.io/poco-meter/';
const escapeAttr = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// The three sub pages get the same icon, theme colour and a description as the calculator.
const PAGE_DESCRIPTIONS = {
  'border-history.html': 'Pocochaの過去のランクボーダーを、日付・ランク・締め時間で検索できます。',
  'e-border.html': 'E帯のボーダーを画像の取り込みや手入力で記録し、目標の計算に使えます。',
  'calculation-methods.html': '目標値の算出方法（平均値・中央値・上位25％の境界値・最大値・最小値）と、上乗せ・切り上げの順序を説明します。',
};
export function withPageHead(html, name) {
  for (const present of ['name="description"', 'name="theme-color"', 'rel="icon"', 'rel="apple-touch-icon"']) {
    if (html.includes(present)) throw new Error('Pages build: ' + name + ' already declares ' + present);
  }
  return sharePreview(replaceOnce(html, '<meta charset="utf-8">', '<meta charset="utf-8">' +
    `<meta name="description" content="${escapeAttr(PAGE_DESCRIPTIONS[name])}">` +
    '<meta name="theme-color" content="#1E78D6">' +
    '<link rel="icon" type="image/png" sizes="192x192" href="./meter-icon-192.png">' +
    '<link rel="apple-touch-icon" href="./meter-icon-180.png">'), name);
}
// Link previews (LINE, X and others) read these from every public page (404.html has none).
function sharePreview(html, name = 'index.html') {
  if (/<meta[^>]*property="og:/.test(html)) throw new Error('Pages build: ' + name + ' already declares og: tags');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[0];
  if (!title || !description) throw new Error('Pages build: ' + name + ' has no title or description');
  const url = name === 'index.html' ? PUBLIC_URL : PUBLIC_URL + name;
  const content = description.match(/content="([^"]+)"/)[1];
  return replaceOnce(html, description, [description,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="ポコメーター番長">',
    // <title> の本文に " があると属性が途中で切れるため、属性用にエスケープする（既存の &… 参照は残す）。
    `<meta property="og:title" content="${title.replace(/"/g, '&quot;')}">`,
    `<meta property="og:description" content="${content}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${PUBLIC_URL}meter-icon-512.png">`,
    '<meta name="twitter:card" content="summary">'].join('\n'));
}
// GitHub Pages serves this for unknown addresses under the publication.
export function notFoundPage() {
  const home = new URL(PUBLIC_URL).pathname;
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#1E78D6">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'">
<link rel="icon" type="image/png" sizes="192x192" href="${home}meter-icon-192.png">
<title>ページが見つかりません｜ポコメーター番長</title>
<style>
:root{color-scheme:dark;--bg:#080e19;--panel:#121d2c;--text:#f3f7ff;--sub:#c1cddd;--line:#43546c;--accent:#a1d8ff}
@media(prefers-color-scheme:light){:root{color-scheme:light;--bg:#f4f7fc;--panel:#fff;--text:#1b293d;--sub:#4d607a;--line:#b4c4d8;--accent:#12649a}}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px 16px;background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;line-height:1.7}
main{width:min(520px,100%);padding:24px 20px;border:1px solid var(--line);border-left:4px solid #2986ff;border-radius:12px;background:var(--panel)}
h1{margin:0 0 8px;font-size:1.3rem;line-height:1.5}
p{margin:8px 0;color:var(--sub)}
nav{display:grid;gap:10px;margin-top:18px}
a{display:flex;align-items:center;justify-content:center;min-height:48px;padding:8px 14px;border:1px solid var(--line);border-radius:8px;color:var(--accent);font-weight:700;text-decoration:none}
a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
a.primary{background:#1E78D6;border-color:#1E78D6;color:#fff}
</style>
</head>
<body>
<main>
<h1>ページが見つかりません</h1>
<p>アドレスが変わったか、入力に誤りがある可能性があります。下のリンクから開き直してください。</p>
<nav aria-label="ポコメーター番長のページ">
<a class="primary" href="${home}">メーター計算を開く</a>
<a href="${home}border-history.html">過去のボーダー表</a>
<a href="${home}e-border.html">E帯のボーダー記録</a>
<a href="${home}calculation-methods.html">目標値の算出方法</a>
</nav>
</main>
</body>
</html>
`;
}

function replaceOnce(source, from, to) {
  if (source.split(from).length !== 2) throw new Error('Pages build: source changed near ' + String(from).slice(0, 80));
  return source.replace(from, to);
}
function validateGoatcounter(code) {
  if (typeof code !== 'string' || (code !== '' && !/^[a-z0-9-]{2,50}$/.test(code))) {
    throw new Error('Pages build: invalid GoatCounter site code');
  }
}
// Apply after sealing inline scripts: sealing would otherwise remove the CDN origin.
function withVisitorStats(html, name, code) {
  validateGoatcounter(code);
  if (!code) return html;
  if (/goatcounter|gc\.zgo\.at/i.test(html)) throw new Error('Pages build: ' + name + ' already contains GoatCounter');
  const origin = `https://${code}.goatcounter.com`;
  const policies = [...html.matchAll(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="([^"]+)"[^>]*>/gi)];
  if (policies.length !== 1) {
    throw new Error('Pages build: expected one CSP in ' + name);
  }
  if (policies.length) {
    const [tag, policy] = policies[0];
    let expanded = policy;
    for (const [directive, allowed] of [['script-src', "'self' https://gc.zgo.at"], ['connect-src', origin], ['img-src', origin]]) {
      const matches = [...expanded.matchAll(new RegExp(`(?:^|;)(\\s*${directive}\\s+[^;]+)`, 'g'))];
      if (matches.length !== 1) throw new Error('Pages build: expected one ' + directive + ' in ' + name);
      const value = matches[0][1];
      const additions = allowed.split(' ').filter(item => !value.trim().split(/\s+/).includes(item));
      expanded = replaceOnce(expanded, value, value.trimEnd() + ' ' + additions.join(' ') + value.slice(value.trimEnd().length));
    }
    html = replaceOnce(html, tag, tag.replace(policy, expanded));
  }
  if (name === 'index.html') {
    const notices = [...html.matchAll(/<p id="toolDisclaimerText">[^<]*<\/p>/g)];
    if (notices.length !== 1) throw new Error('Pages build: expected one calculator disclaimer');
    html = replaceOnce(html, notices[0][0], notices[0][0].replace('</p>', GOATCOUNTER_NOTICE + '</p>'));
    // 免責事項は閉じているため、最下段にも常に見える短い告知を出す（詳しい説明は免責事項）。
    html = replaceOnce(html, FOOTER_STORAGE_LINE, FOOTER_STORAGE_LINE + '<br>' + GOATCOUNTER_FOOTER);
  } else {
    // Other pages: place the notice at the bottom, just above the creator logo.
    const footers = [...html.matchAll(/<div class="tool-creator-footer"[^>]*>/g)];
    if (footers.length !== 1) throw new Error('Pages build: expected one creator footer in ' + name);
    html = replaceOnce(html, footers[0][0], footers[0][0] +
      `<p class="goatcounter-notice" style="margin:0 0 10px;font-size:12px;line-height:1.6;opacity:.8">${GOATCOUNTER_NOTICE}</p>`);
  }
  const tag = `<script data-goatcounter="${origin}/count" async src="${GOATCOUNTER_SCRIPT}" crossorigin="anonymous" integrity="${GOATCOUNTER_INTEGRITY}"></script>`;
  const siteVisit = `<script defer src="./${SITE_VISIT_FILE}" integrity="${SITE_VISIT_INTEGRITY}"></script>`;
  return replaceOnce(html, '</body>', tag + '\n' + siteVisit + '\n</body>');
}
function assertClean(html, name) {
  for (const banned of ['freefreelife2000', 'pococha-comment', "fetch('/api/", 'pococha-public-access-tracker']) {
    if (html.includes(banned)) throw new Error('Pages build: ' + name + ' still contains ' + banned);
  }
  // CSP の meta の script-src（最後の指令で末尾に ; が無くてもよい）を語単位で照合する。
  const policy = html.match(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="([^"]+)"/i)?.[1] ?? '';
  // script-src が無ければ default-src がスクリプトにも効くため、そちらを照合する。
  const declared = (policy.match(/(?:^|;)\s*script-src\s+([^;]+)/i)?.[1] ?? policy.match(/(?:^|;)\s*default-src\s+([^;]+)/i)?.[1] ?? '').trim().split(/\s+/);
  // 手書きCSP（算出方法ページ）は封印を通らないため、インライン全許可・eval・ワイルドカード・スキーム全許可や、
  // script-src より優先されて作り直したハッシュを効かなくする script-src-elem / script-src-attr が紛れたら公開前に止める。
  if (/(?:^|;)\s*script-src-(?:elem|attr)\b/i.test(policy)) throw new Error('Pages build: ' + name + ' CSP must not use script-src-elem/attr');
  // スキームだけの指定（https:・data:・blob:・filesystem: など）と暗号化なしの http:// ホストも止める。
  const loose = declared.find(token => /^(?:'unsafe-inline'|'unsafe-eval'|'unsafe-hashes'|'strict-dynamic'|[a-z][a-z0-9+.-]*:)$/i.test(token) || /^(?:https?:\/\/)?\*/.test(token) || /^http:\/\//i.test(token));
  if (loose) throw new Error('Pages build: ' + name + ' CSP script-src allows ' + loose);
  // ハッシュ方式のCSPでは onclick= などのインライン属性は実行されず、ボタンが黙って効かなくなるため公開前に止める。
  const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  const inlineHandler = markup.match(/<[a-z][^<>]*?\son[a-z]+\s*=/i);
  if (inlineHandler) throw new Error('Pages build: ' + name + ' has an inline event handler: ' + inlineHandler[0].slice(0, 80));
  for (const hash of scriptSources(html).split(' ').filter(Boolean)) {
    if (!declared.includes(hash)) throw new Error('Pages build: ' + name + ' CSP misses a script hash');
  }
  return html;
}

export function exportCalculator(source, version = PAGES_VERSION, {goatcounter = GOATCOUNTER_CODE} = {}) {
  let html = replaceOnce(source, '<!-- sites-host-context -->', '<!-- GitHub Pages publication -->');
  html = replaceOnce(html, 'href="/meter.webmanifest"', 'href="./meter.webmanifest"');
  html = replaceOnce(html, 'href="/meter-icon-180.png"', 'href="./meter-icon-180.png"');
  html = html.replaceAll('href="/border-history"', 'href="./border-history.html"');
  html = replaceOnce(html, 'href="/calculation-methods"', 'href="./calculation-methods.html"');
  html = replaceOnce(html, BORDER_FETCH, BORDER_FETCH_PAGES);
  // There is no server clock on Pages. The existing fallback shows device time,
  // labelled as device time (never as the official clock).
  html = replaceOnce(html,
    "fetch('/api/pococha-time',{cache:'no-store',credentials:'same-origin',signal:controller.signal})",
    "Promise.reject(new Error('clock unavailable on static hosting'))");
  html = replaceOnce(html,
    "navigator.serviceWorker.register('/meter-sw.js',{scope:'/',updateViaCache:'none'})",
    "navigator.serviceWorker.register('./meter-sw.js',{scope:'./',updateViaCache:'none'})");
  html = replaceOnce(html, '<time class="num" datetime="2026-10-23T23:54:26+09:00">2026/10/23 23:54:26</time>',
    `<time class="num" datetime="${version.updatedAt}">${version.label}</time>`);
  html = replaceOnce(html, '最終更新バージョン：v2026.10.23.3', '最終更新バージョン：' + version.version);
  return assertClean(withVisitorStats(sealCalculatorHTML(sharePreview(html)), 'index.html', goatcounter), 'index.html');
}

const SOURCE_VERSION = 'v2026.10.23.3';
function stampVersion(html, name, version) {
  if (!html.includes(SOURCE_VERSION)) throw new Error('Pages build: ' + name + ' has no source version to replace');
  return html.replaceAll(SOURCE_VERSION, version.version);
}

export function exportHistory(source, version = PAGES_VERSION, {goatcounter = GOATCOUNTER_CODE} = {}) {
  const html = withPageHead(stampVersion(replaceOnce(source, BORDER_FETCH, BORDER_FETCH_PAGES), 'border-history.html', version), 'border-history.html');
  return assertClean(withVisitorStats(sealCalculatorHTML(html), 'border-history.html', goatcounter), 'border-history.html');
}

export function exportEBorder(source, version = PAGES_VERSION, {goatcounter = GOATCOUNTER_CODE} = {}) {
  const html = sealCalculatorHTML(withPageHead(stampVersion(source, 'e-border.html', version), 'e-border.html'));
  return assertClean(withVisitorStats(html, 'e-border.html', goatcounter), 'e-border.html');
}

export function exportMethods(source, {goatcounter = GOATCOUNTER_CODE} = {}) {
  if ((source.match(/href="\/"/g) || []).length !== 2) throw new Error('Pages build: expected two help return links');
  // このページのCSPハッシュは手書きなので、本文のscriptを変えて更新し忘れたら公開前に止める。
  return assertClean(withVisitorStats(withPageHead(source.replaceAll('href="/"', 'href="./"'), 'calculation-methods.html'), 'calculation-methods.html', goatcounter), 'calculation-methods.html');
}

// 出力先は作り直すため丸ごと削除する。空指定（作業ディレクトリ）・リポジトリ直下やその親・ホーム・作業ディレクトリ・
// ドライブ直下・リポジトリ内の _site 以外（ソースの削除）を拒み、既に中身があるなら前回の公開物（.nojekyll・meter-sw.js・meter.webmanifest がそろう）だけを消す（別のPagesリポジトリを消さない）。
const within = (parent, child) => { const rel = relative(parent, child); return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel)); };
export async function safeOutputDir(out, root = ROOT) {
  if (typeof out !== 'string' || !out.trim()) throw new Error('Pages build: output directory is empty');
  const dir = resolve(out);
  const guarded = [root, ROOT, homedir(), process.cwd()].map(p => resolve(p));
  if (dir === parse(dir).root || guarded.some(p => within(dir, p))) throw new Error('Pages build: refusing to replace ' + dir);
  for (const base of new Set([resolve(root), resolve(ROOT)])) {
    if (within(base, dir) && !within(resolve(base, '_site'), dir)) throw new Error('Pages build: output inside the repository must be under _site: ' + dir);
  }
  const entries = await readdir(dir).catch(error => { if (error.code === 'ENOENT') return []; throw error; });
  if (entries.length && !['.nojekyll', 'meter-sw.js', 'meter.webmanifest'].every(name => entries.includes(name))) throw new Error('Pages build: output directory is not a previous Pages build: ' + dir);
  return dir;
}

export async function buildPages({root = ROOT, out = resolve(ROOT, '_site'), goatcounter = GOATCOUNTER_CODE} = {}) {
  validateGoatcounter(goatcounter);
  out = await safeOutputDir(out, root);
  const read = path => readFile(resolve(root, path), 'utf8');
  const [calculator, methods, worker, history, eBorder, borders] = await Promise.all([
    read('calculator/index.html'), read('calculator/calculation-methods.html'), read('calculator/sw.js'),
    read('calculator/border-history.html'), read('calculator/e-border.html'), read('data/borders.json'),
  ]);
  validateData(JSON.parse(borders));
  // 常時表示パネル用の予想データ（補正値＋今日の前後の暦・イベント）。情報源が無ければ作らない。
  let forecast = null, eventDaysJson = null;
  try {
    const [factors, events] = await Promise.all([read('data/meter-factors.json'), read('data/events.json')]);
    const backtest = await read('data/forecast-backtest.json').then(JSON.parse, () => null);
    const log = await read('data/forecast-log.json').then(JSON.parse, () => null);
    // 的中率カレンダー・過去のボーダー表のイベントカレンダー用：記録のある最初の日から60日先までの各日の開催中イベントとイベラス（開いたときだけ読み込む）
    const firstDate = JSON.parse(borders).records.reduce((m, r) => (r.date < m ? r.date : m), '9999');
    const candidates = await read('data/calendar-event-candidates.json').then(JSON.parse, error => { if (error.code === 'ENOENT') return []; throw error; });
    eventDaysJson = JSON.stringify(calendarEventDays(JSON.parse(events), firstDate, new Date(Date.now() + 9 * 3600e3 + EVENT_DAYS_AHEAD * 864e5).toISOString().slice(0, 10), candidates));
    forecast = JSON.stringify(forecastBundle(JSON.parse(factors), JSON.parse(events), new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10), {backtest, log, candidates}));
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  // 日ごとの答え合わせ（的中率カレンダー用）：締め時間ごとのファイル。無ければ配らない。
  const hitHistory = {};
  for (const close of ['13', '22', '24']) {
    const body = await read(`data/forecast-history-${close}.json`).catch(error => { if (error.code === 'ENOENT') return null; throw error; });
    if (body) hitHistory[`data/forecast-history-${close}.json`] = body;
  }
  const pagesManifest = structuredClone(manifest);
  pagesManifest.id = pagesManifest.start_url = pagesManifest.scope = './';
  pagesManifest.icons.forEach(icon => { icon.src = './' + icon.src.replace(/^\//, ''); });
  const files = {
    ...(goatcounter ? {[SITE_VISIT_FILE]: SITE_VISIT_SCRIPT} : {}),
    'index.html': exportCalculator(calculator, PAGES_VERSION, {goatcounter}),
    'calculation-methods.html': exportMethods(methods, {goatcounter}),
    // A new tool version gets a new cache name, so installed copies refresh icons and pages.
    'meter-sw.js': replaceOnce(
      replaceOnce(exportWorker(worker), 'const FRESH_LAUNCH = false;', 'const FRESH_LAUNCH = true;'),
      "-github';", `-github-${PAGES_VERSION.version}';`),
    'meter.webmanifest': JSON.stringify(pagesManifest, null, 2) + '\n',
    'border-history.html': exportHistory(history, PAGES_VERSION, {goatcounter}),
    'e-border.html': exportEBorder(eBorder, PAGES_VERSION, {goatcounter}),
    'data/borders.json': borders,
    ...(forecast ? {'data/meter-forecast.json': forecast} : {}),
    // 日ごとの答え合わせ（的中率カレンダー用。メニューを開いたときだけ読み込む）
    ...hitHistory,
    ...(eventDaysJson ? {'data/event-days.json': eventDaysJson} : {}),
    '404.html': notFoundPage(),
    '.nojekyll': '',
  };
  for (const name of [...OCR_FILES, ...OCR_NOTICE_FILES]) files['ocr/' + name] = await readFile(resolve(root, 'calculator/ocr', name));
  for (const size of ['180', '192', '512']) files[`meter-icon-${size}.png`] = Buffer.from(iconData[size], 'base64');
  await rm(out, {recursive: true, force: true});
  await mkdir(resolve(out, 'data'), {recursive: true});
  await mkdir(resolve(out, 'ocr'), {recursive: true});
  await Promise.all(Object.entries(files).map(([name, content]) => writeFile(resolve(out, name), content)));
  return {out, files: Object.keys(files).sort(), version: PAGES_VERSION.version};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv.slice(2).find(a => a.startsWith('--out='));
  // --out= の空指定は resolve('') で作業ディレクトリになるため、解決前の文字列のまま渡して止める。
  console.log(JSON.stringify(await buildPages(arg ? {out: arg.slice(6)} : {}), null, 2));
}
