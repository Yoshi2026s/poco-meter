// Network-free tests for the GitHub Pages publication:
// data/borders.json updater and the Pages build.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, writeFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir, homedir} from 'node:os';
import {join, dirname, parse, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {SOURCE_INDEX} from '../lib/border-source.mjs';
import {scriptSources} from '../lib/browser-security.mjs';
import {collectFromSource, mergeBorders, validateData, updateBordersFile, MESSAGES, detectSuddenChanges} from '../automation/update-borders-json.mjs';
import {buildPages, notFoundPage, PAGES_VERSION, PUBLIC_URL, safeOutputDir} from '../scripts/build-pages.mjs';

const fixture = Object.fromEntries(await Promise.all(['13', '22', '24', 'category'].map(async n => [n, await readFile(new URL('./fixtures/' + n + '.html', import.meta.url), 'utf8')])));
const ARTICLES = {
  'https://one-carat.com/campus/archives/89497': fixture['13'],
  'https://one-carat.com/campus/archives/89496': fixture['22'],
  'https://one-carat.com/campus/archives/89495': fixture['24'],
};
const NOW = new Date('2026-10-03T07:00:00Z');
const html = body => new Response(body, {headers: {'Content-Type': 'text/html; charset=UTF-8'}});
function source(overrides = {}) {
  const calls = [];
  const fetch = async (url, init = {}) => {
    calls.push(url);
    if (overrides[url]) return overrides[url]();
    if (url === SOURCE_INDEX) return html(fixture.category);
    if (ARTICLES[url]) return html(ARTICLES[url]);
    throw new Error('unexpected ' + url);
  };
  return {fetch, calls};
}
const empty = () => ({records: [], sync: {last_attempt: '', last_success: '', status: 'pending', message: ''}, serverDate: '2026-10-01'});

test('collects the three cut-offs from the source fixtures', async () => {
  const net = source();
  const got = await collectFromSource({fetch: net.fetch, now: NOW});
  assert.equal(got.rows.length, 3);
  assert.deepEqual(got.rows.map(r => r.close).sort(), ['13', '22', '24']);
  assert.equal(got.partial, false);
  assert.ok(net.calls.every(u => u.startsWith('https://one-carat.com/')));
});

test('merge adds new days, re-running confirms without duplicates, and untouched days stay as they were', async () => {
  const {rows} = await collectFromSource({fetch: source().fetch, now: NOW});
  const old = {date: '2025-01-01', close: '13', ranks: {S1: [1, 2, 3]}, sourceURL: 'https://one-carat.com/campus/archives/1', checkedAt: '2025-01-02T00:00:00.000Z'};
  const base = {...empty(), records: [old]};
  const first = mergeBorders(base, {rows, partial: false}, NOW);
  assert.equal(first.added, 3);
  assert.equal(first.data.records.length, 4);
  assert.deepEqual(first.data.records[0], old);
  assert.equal(first.data.sync.status, 'ok');
  assert.equal(first.data.sync.message, MESSAGES.ok);
  assert.equal(first.data.sync.last_success, NOW.toISOString());
  const later = new Date(NOW.getTime() + 3600e3);
  const second = mergeBorders(first.data, {rows, partial: false}, later);
  assert.equal(second.added, 0);
  assert.equal(second.changed, 0);
  assert.equal(second.confirmed, 3);
  assert.equal(second.data.records.length, 4);
});

test('a differing observation for the same day replaces it and is counted as changed', async () => {
  const {rows} = await collectFromSource({fetch: source().fetch, now: NOW});
  const first = mergeBorders(empty(), {rows, partial: false}, NOW).data;
  const edited = structuredClone(rows);
  edited[0].ranks.S6 = [edited[0].ranks.S6[0], edited[0].ranks.S6[1], edited[0].ranks.S6[2] + 1];
  const result = mergeBorders(first, {rows: edited, partial: false}, NOW);
  assert.equal(result.changed, 1);
  assert.equal(result.data.records.length, 3);
});

test('the same values listed in a different rank order are confirmed, not counted as changed', async () => {
  const {rows} = await collectFromSource({fetch: source().fetch, now: NOW});
  const first = mergeBorders(empty(), {rows, partial: false}, NOW).data;
  const reordered = rows.map(r => ({...r, ranks: Object.fromEntries(Object.entries(r.ranks).reverse())}));
  const result = mergeBorders(first, {rows: reordered, partial: false}, NOW);
  assert.equal(result.changed, 0);
  assert.equal(result.confirmed, 3);
  assert.deepEqual(result.touched, []);
});

test('partial collection is marked partial; no rows keeps every record and the last success', async () => {
  const {rows} = await collectFromSource({fetch: source().fetch, now: NOW});
  const partial = mergeBorders(empty(), {rows: rows.slice(0, 2), partial: true}, NOW);
  assert.equal(partial.data.sync.status, 'partial');
  const none = mergeBorders(partial.data, {rows: [], partial: true}, new Date(NOW.getTime() + 1000));
  assert.equal(none.data.sync.status, 'unavailable');
  assert.equal(none.data.sync.last_success, NOW.toISOString());
  assert.equal(none.data.records.length, 2);
});

test('a 403 stops without retry, keeps every record, and records the failed check', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'borders-'));
  try {
    const file = join(dir, 'borders.json');
    const {rows} = await collectFromSource({fetch: source().fetch, now: NOW});
    const saved = mergeBorders(empty(), {rows, partial: false}, NOW).data;
    await writeFile(file, JSON.stringify(saved));
    const net = source({[SOURCE_INDEX]: () => new Response('denied', {status: 403, headers: {'Content-Type': 'text/html'}})});
    const report = await updateBordersFile({file, fetch: net.fetch, now: new Date(NOW.getTime() + 1000)});
    assert.equal(report.outcome, 'stopped');
    assert.equal(report.stop.code, 'forbidden');
    assert.equal(net.calls.length, 1);
    const after = JSON.parse(await readFile(file, 'utf8'));
    assert.deepEqual(after.records, saved.records);
    assert.equal(after.sync.status, 'unavailable');
    assert.equal(after.sync.last_success, NOW.toISOString());
  } finally {
    await rm(dir, {recursive: true, force: true});
  }
});

test('5xx is retried once; a rejected article is reported and only valid days are saved', async () => {
  let failures = 1;
  const broken = 'https://one-carat.com/campus/archives/89496';
  const net = source({
    [SOURCE_INDEX]: () => failures-- > 0 ? new Response('busy', {status: 503}) : html(fixture.category),
    [broken]: () => html(fixture['22'].replace('［+2］16,659', '［+2］16,659.5')),
  });
  const got = await collectFromSource({fetch: net.fetch, now: NOW});
  assert.equal(net.calls.filter(u => u === SOURCE_INDEX).length, 2);
  assert.equal(got.rows.length, 2);
  assert.equal(got.partial, true);
  assert.equal(got.articles.find(a => a.url === broken).result, 'rejected');
});

test('an article whose title names another cut-off than the index is not saved under that cut-off', async () => {
  const wrong = 'https://one-carat.com/campus/archives/89497'; // listed as 13時締め on the index
  const net = source({[wrong]: () => html(fixture['13'].replace('13時締め', '22時締め'))});
  const got = await collectFromSource({fetch: net.fetch, now: NOW});
  assert.deepEqual(got.rows.map(r => r.close).sort(), ['22', '24']);
  assert.deepEqual(got.rows.find(r => r.close === '22'), (await collectFromSource({fetch: source().fetch, now: NOW})).rows.find(r => r.close === '22'));
  assert.equal(got.partial, true);
  assert.equal(got.articles.find(a => a.url === wrong).result, 'cutoff-mismatch');
});

test('hosts other than the source are refused', async () => {
  const net = source({[SOURCE_INDEX]: () => html('<a href="https://evil.example/1">【2026年10月】Pococha全ランクボーダー早見表《22時締め》</a>')});
  await assert.rejects(collectFromSource({fetch: net.fetch, now: NOW}), /no-articles-discovered/);
  assert.ok(!net.calls.some(u => u.includes('evil.example')));
});

test('the committed data file is valid', async () => {
  const data = validateData(JSON.parse(await readFile(new URL('../data/borders.json', import.meta.url), 'utf8')));
  assert.ok(data.records.length >= 1951);
});

test('validation refuses data the page would reject as a whole (serverDate, status, stamps, unpublished day)', () => {
  const base = () => ({records: [{date: '2026-10-02', close: '22', ranks: {S1: [1, 2, 3]}, sourceURL: 'https://one-carat.com/campus/archives/1', checkedAt: '2026-10-02T00:00:00.000Z'}],
    sync: {last_attempt: '2026-10-03T00:00:00.000Z', last_success: '', status: 'ok', message: ''}, serverDate: '2026-10-03'});
  assert.doesNotThrow(() => validateData(base()));
  const broken = [
    d => { delete d.serverDate; },
    d => { d.serverDate = '2026-02-30'; },
    d => { d.sync.status = 'done'; },
    d => { d.records[0].date = '2026-10-03'; },
    d => { d.records[0].checkedAt = '2026-10-02 00:00:00'; },
    d => { d.records[0].checkedAt = 'Oct 2 2026'; },
    d => { d.sync.last_attempt = '2026-10-03T00:00:00.1234Z'; },
  ];
  for (const breakIt of broken) { const d = base(); breakIt(d); assert.throws(() => validateData(d), breakIt.toString()); }
});

test('the Pages build contains no Sites API, tracker or admin link, and its CSP covers every script', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'pages-'));
  try {
    const result = await buildPages({out: dir});
    for (const name of ['index.html', 'border-history.html', 'e-border.html', 'calculation-methods.html', 'meter-sw.js', 'meter.webmanifest', 'data/borders.json', '.nojekyll']) assert.ok(result.files.includes(name), name);
    for (const name of ['index.html', 'border-history.html', 'e-border.html']) {
      const page = await readFile(join(dir, name), 'utf8');
      for (const banned of ['freefreelife2000', 'pococha-comment', "fetch('/api/", 'pococha-public-access-tracker', 'v2026.10.23.3']) assert.ok(!page.includes(banned), name + ' contains ' + banned);
      assert.ok(page.includes(PAGES_VERSION.version), name + ' version');
      const declared = page.match(/script-src\s+([^;"]+);/)[1];
      for (const hash of scriptSources(page).split(' ').filter(Boolean)) assert.ok(declared.includes(hash), name + ' CSP');
    }
    const index = await readFile(join(dir, 'index.html'), 'utf8');
    assert.ok(index.includes("fetch('./data/borders.json'"));
    assert.ok(index.includes('href="./e-border.html"'));
    // 2026-11-15: two entry points (phone top button #mainHistoryLink and the bottom portal), both rewritten for Pages.
    assert.equal([...index.matchAll(/href="\.\/border-history\.html"/g)].length, 2);
    assert.ok(!index.includes('href="/border-history"'));
    const usage = index.match(/id="toolUsageText">([\s\S]*?)<\/div>/)?.[1];
    assert.match(usage, /時計は端末の時刻を日本時間で表示/);
    assert.doesNotMatch(usage, /Pococha公式サイトの応答時刻/);
    assert.ok(!index.includes('/api/pococha-time'));
    const history = await readFile(join(dir, 'border-history.html'), 'utf8');
    assert.ok(history.includes("fetch('./data/borders.json'"));
    assert.deepEqual(JSON.parse(await readFile(join(dir, 'data/borders.json'), 'utf8')).records.length >= 1951, true);
    // Every page carries a description, theme colour and icons; titles share one form.
    for (const name of ['index.html', 'border-history.html', 'e-border.html', 'calculation-methods.html']) {
      const page = await readFile(join(dir, name), 'utf8');
      for (const pattern of [/<meta name="description" content="[^"]{10,}">/g, /<meta name="theme-color"[^>]*>/g, /<link rel="icon"[^>]*>/g, /<link rel="apple-touch-icon" href="\.\/meter-icon-180\.png">/g]) {
        assert.equal((page.match(pattern) || []).length, 1, name + ' ' + pattern);
      }
      assert.match(page.match(/<title>([^<]+)<\/title>/)[1], /^(?:ポコメーター番長｜.+|.+｜ポコメーター番長)$/, name + ' title');
    }
    assert.match(index, /<meta property="og:image" content="https:\/\/yoshi2026s\.github\.io\/poco-meter\/meter-icon-512\.png">/);
    assert.equal(PUBLIC_URL, 'https://yoshi2026s.github.io/poco-meter/');
    // The not-found page works at any depth and runs no script.
    const missing = await readFile(join(dir, '404.html'), 'utf8');
    assert.equal(missing, notFoundPage());
    assert.ok(!/<script|href="\.\/|src=/.test(missing));
    for (const target of ['', 'border-history.html', 'e-border.html', 'calculation-methods.html']) assert.ok(missing.includes('href="/poco-meter/' + target + '"'), '404 link ' + target);
    for (const target of ['border-history.html', 'e-border.html', 'calculation-methods.html']) assert.ok(result.files.includes(target));
  } finally {
    await rm(dir, {recursive: true, force: true});
  }
});

test('the history page no longer writes to status elements that its template lacks', async () => {
  const ui = await readFile(new URL('../calculator/history-ui.mjs', import.meta.url), 'utf8');
  const template = await readFile(new URL('../calculator/history-page-template.html', import.meta.url), 'utf8');
  const direct = [...ui.matchAll(/\$\('([A-Za-z0-9_-]+)'\)/g)].map(m => m[1]);
  const missing = [...new Set(direct)].filter(id => !template.includes(`id="${id}"`) && !ui.includes(`id="${id}"`) && !ui.includes(`.id='${id}'`));
  assert.deepEqual(missing, []);
});

test('sudden changes against the recent median are reported, not blocked', () => {
  const url = 'https://one-carat.com/campus/archives/89496';
  const day = i => '2026-11-' + String(i + 1).padStart(2, '0');
  const records = Array.from({length: 10}, (_, i) => ({date: day(i), close: '22', ranks: {S2: [300000 + i * 1000, 600000, 900000], A1: [100000, 200000, 300000]}, sourceURL: url}));
  const base = validateData({records, sync: {last_attempt: '', last_success: '', status: 'ok', message: ''}, serverDate: '2026-11-11'});
  const LATER = new Date('2026-11-13T00:00:00Z'); // 取込は対象日より後（本番と同じ日付関係）
  // 桁の読み違い（S2の3段とも10倍、A1の±0が1/3以下）
  const rows = [
    {date: '2026-11-11', close: '22', ranks: {S2: [3100000, 6100000, 9050000], A1: [101000, 199000, 301000]}, sourceURL: url},
    {date: '2026-11-12', close: '22', ranks: {S2: [320000, 650000, 950000], A1: [30000, 200000, 300000]}, sourceURL: url},
  ];
  const merged = mergeBorders(base, {rows, partial: false}, LATER);
  assert.deepEqual(merged.touched, ['2026-11-11|22', '2026-11-12|22']);
  const found = detectSuddenChanges(merged.data, merged.touched);
  assert.deepEqual(found.map(f => [f.date, f.rank, f.tier]), [['2026-11-11', 'S2', '±0'], ['2026-11-11', 'S2', '+1'], ['2026-11-11', 'S2', '+2'], ['2026-11-12', 'A1', '±0']]);
  assert.ok(found[0].ratio >= 3 && found[3].ratio <= 1 / 3 + 0.01);
  // 既存の記録（今回触っていない日）は対象外。データは保存される（記録数が増えている）。
  assert.deepEqual(detectSuddenChanges(merged.data, []), []);
  assert.equal(merged.data.records.length, 12);
  // 再確認で同じ値なら touched に入らない
  assert.deepEqual(mergeBorders(merged.data, {rows, partial: false}, LATER).touched, []);
});

test('the Pages build refuses an output directory it would wrongly delete (empty --out=, repository, parents, home, source folders)', async () => {
  const repo = fileURLToPath(new URL('../', import.meta.url));
  for (const out of ['', '   ', '.', '..', repo, dirname(repo.replace(/[\/]$/, '')), homedir(), parse(repo).root, join(repo, 'calculator'), join(repo, 'data'), join(repo, '_site', '..')]) {
    await assert.rejects(safeOutputDir(out), /Pages build:/, JSON.stringify(out));
  }
  const dir = await mkdtemp(join(tmpdir(), 'pages-out-'));
  try {
    // 空・存在しない・前回の公開物（.nojekyll あり）は使える。関係ないファイルがある場所は消さない。
    assert.equal(await safeOutputDir(dir), resolve(dir));
    assert.equal(await safeOutputDir(join(dir, 'new')), resolve(dir, 'new'));
    assert.equal(await safeOutputDir(join(repo, '_site')), resolve(repo, '_site'));
    await writeFile(join(dir, 'notes.txt'), 'keep');
    await assert.rejects(buildPages({out: dir}), /not a previous Pages build/);
    assert.equal(await readFile(join(dir, 'notes.txt'), 'utf8'), 'keep');
    // .nojekyll だけの別のPagesリポジトリは消さない。このツールの公開物（meter-sw.js・meter.webmanifest もある）だけ作り直す。
    await writeFile(join(dir, '.nojekyll'), '');
    await assert.rejects(safeOutputDir(dir), /not a previous Pages build/);
    await writeFile(join(dir, 'meter-sw.js'), '');
    await writeFile(join(dir, 'meter.webmanifest'), '{}');
    assert.equal(await safeOutputDir(dir), resolve(dir));
  } finally { await rm(dir, {recursive: true, force: true}); }
});
