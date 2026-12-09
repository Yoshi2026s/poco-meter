// Network-free tests for the second source channel (ONECARAT monthly table images).
// Fixtures are synthetic tables drawn in the same layout with our own random values
// (tests/fixtures/table-2026-09-22-*.png): day 8 is blank, and one digit (9/10 S3 +1) is smudged.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, writeFile, mkdtemp, rm, chmod} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {decodePNG, readTables, readCell, rowsFromResults, GROUPS} from '../automation/table-reader.mjs';
import {collectFromTables, blankDays, addMissingRows, updateBordersFile, listMonthlyArticles, tableImages} from '../automation/update-borders-json.mjs';
import {SOURCE_INDEX} from '../lib/border-source.mjs';

const fx = name => new URL('./fixtures/' + name, import.meta.url);
const truth = JSON.parse(await readFile(fx('table-2026-09-22-values.json'), 'utf8'));
const png = Object.fromEntries(await Promise.all(Object.keys(GROUPS).map(async g => [g, await readFile(fx(`table-2026-09-22-${g}.png`))])));
const dateOf = d => `2026-09-${String(d).padStart(2, '0')}`;
const knownUpTo = last => (date, close) => close === '22' && date <= dateOf(last) ? truth.values[date] : undefined;
const tables = () => Object.keys(GROUPS).map(g => ({key: g, url: g, sha256: g, month: '2026-09', close: '22', group: g, img: decodePNG(png[g])}));

test('PNG decoder reads the fixture dimensions and pixels', () => {
  const img = decodePNG(png['S1-S6']);
  assert.equal(img.width, 1024);
  assert.equal(img.height, 26 + 27 * 30);
  assert.ok(img.px(10, 40) > 200);           // white background
  assert.ok(img.px(310, 12) < 220);          // orange header
});

test('unknown days are read exactly; the blank day and the smudged value are left out', () => {
  const {results, images} = readTables(tables(), knownUpTo(7), {wanted: d => d > dateOf(7)});
  assert.ok(images.every(i => i.trusted), JSON.stringify(images));
  const {rows, rejected} = rowsFromResults(results, () => 'https://one-carat.com/campus/archives/1');
  assert.deepEqual(rows.map(r => r.date).sort(), [dateOf(9), dateOf(10)]);
  for (const row of rows) for (const [rank, v] of Object.entries(row.ranks)) assert.deepEqual(v, truth.values[row.date][rank], row.date + ' ' + rank);
  assert.equal(Object.keys(rows.find(r => r.date === dateOf(9)).ranks).length, 18);
  assert.equal(rows.find(r => r.date === dateOf(10)).ranks.S3, undefined, 'smudged rank must not be guessed');
  assert.deepEqual(rejected.map(r => r.date + ' ' + r.rank), [dateOf(10) + ' S3']);
});

test('an image that disagrees with already-known values is not trusted and adds nothing', () => {
  const wrong = (date, close) => { const k = knownUpTo(7)(date, close); if (!k) return k; const c = structuredClone(k); c.S1 = c.S1.map(v => v + 1); return c; };
  const {results, images} = readTables(tables(), wrong, {wanted: d => d > dateOf(7)});
  assert.equal(images.find(i => i.key === 'S1-S6').trusted, false);
  assert.ok(!results.some(r => r.image === 'S1-S6'));
});

test('a single decodable image (no templates from other images) is left untrusted instead of crashing', () => {
  const {results, images} = readTables(tables().slice(0, 1), knownUpTo(7), {wanted: d => d > dateOf(7)});
  assert.equal(images.length, 1);
  assert.equal(images[0].trusted, false);
  assert.deepEqual(results, []);
});

test('an image without a table layout is left untrusted without stopping the other images', () => {
  const blank = {key: 'blank', url: 'blank', sha256: 'blank', month: '2026-08', close: '22', group: 'S1-S6', img: {width: 200, height: 200, px: () => 255}};
  const {results, images} = readTables([...tables(), blank], knownUpTo(7), {wanted: d => d > dateOf(7)});
  const bad = images.find(i => i.key === 'blank');
  assert.equal(bad.trusted, false);
  assert.match(bad.knownCells, /^layout: /);
  assert.ok(images.filter(i => i.key !== 'blank').every(i => i.trusted), JSON.stringify(images));
  const {rows} = rowsFromResults(results, () => 'https://one-carat.com/campus/archives/1');
  assert.deepEqual(rows.map(r => r.date).sort(), [dateOf(9), dateOf(10)]);
});

test('PNG data that inflates shorter or longer than the declared size is rejected', async () => {
  const {deflateSync} = await import('node:zlib');
  const chunk = (kind, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(kind, 4, 'ascii'); data.copy(b, 8); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(4, 0); ihdr.writeUInt32BE(4, 4); ihdr[8] = 8; ihdr[9] = 0;
  const png = raw => Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  const good = Buffer.alloc(5 * 4, 255); for (let y = 0; y < 4; y++) good[y * 5] = 0; // filter byte 0 per row
  assert.equal(decodePNG(png(good)).px(3, 3), 255);
  assert.throws(() => decodePNG(png(Buffer.alloc(5 * 2))), /bad PNG data/);              // truncated: not read as black rows
  assert.throws(() => decodePNG(png(Buffer.alloc(5 * 4 + 1_000_000))), /bad PNG data/); // oversized stream stopped
});

test('a cell read with a leading zero is left unreadable instead of dropping the digit', () => {
  const vec = d => { const v = new Float32Array(12 * 16); v[d * 10] = 1; return v; };
  const samples = [...'0123456789'].map(d => ({d, vec: vec(+d)}));
  const cell = text => [...text].map(ch => ch === ',' ? {comma: true, width: 3, vec: new Float32Array(192)} : {comma: false, width: 8, vec: vec(+ch)});
  assert.equal(readCell(cell('12'), samples).value, 12);
  assert.equal(readCell(cell('1,200'), samples).value, 1200);
  for (const t of ['012', '0,500', '00']) assert.equal(readCell(cell(t), samples).value, null, t);
});

test('a table with an unknown column group or a bad palette index is left out without stopping the others', async () => {
  const odd = {...tables()[0], key: 'odd', url: 'odd', group: 'X1-X6'};
  const {images} = readTables([...tables(), odd], knownUpTo(7), {wanted: d => d > dateOf(7)});
  assert.match(images.find(i => i.key === 'odd').knownCells, /^layout: unknown column group/);
  assert.ok(images.filter(i => i.key !== 'odd').every(i => i.trusted), JSON.stringify(images));
  const {deflateSync} = await import('node:zlib');
  const chunk = (kind, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(kind, 4, 'ascii'); data.copy(b, 8); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(2, 0); ihdr.writeUInt32BE(1, 4); ihdr[8] = 8; ihdr[9] = 3;
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('PLTE', Buffer.from([255, 255, 255])), chunk('IDAT', deflateSync(Buffer.from([0, 0, 5]))), chunk('IEND', Buffer.alloc(0))]);
  assert.throws(() => decodePNG(png), /bad PNG palette/); // index 5 of a 1-colour palette: not read as black ink
});

test('too few known cells means no trust', () => {
  const {images} = readTables(tables(), knownUpTo(0), {wanted: () => true});
  assert.ok(images.every(i => !i.trusted));
});

test('table rows only fill absent days and never replace saved ones', () => {
  const saved = {date: dateOf(9), close: '22', ranks: {S1: [1, 2, 3]}, sourceURL: 'https://one-carat.com/campus/archives/5', checkedAt: '2026-09-10T00:00:00.000Z'};
  const data = {records: [saved], sync: {last_attempt: '', last_success: '', status: 'ok', message: ''}, serverDate: '2026-10-01'};
  const rows = [{date: dateOf(9), close: '22', ranks: {S1: [9, 9, 9]}, sourceURL: 'https://one-carat.com/campus/archives/6'}, {date: dateOf(10), close: '22', ranks: {S1: [4, 5, 6]}, sourceURL: 'https://one-carat.com/campus/archives/6'}];
  const {data: out, added} = addMissingRows(data, rows);
  assert.deepEqual(out.records.find(r => r.date === dateOf(9)).ranks, {S1: [1, 2, 3]});
  assert.deepEqual(added.map(r => r.date), [dateOf(10)]);
});

// Fake ONECARAT: index + one monthly article with the three fixture images.
const ARTICLE = 'https://one-carat.com/campus/archives/900';
const IMG = g => `https://one-carat.com/campus/wp-content/uploads/fixture-${g}.png`;
const indexHTML = `<a href="${ARTICLE}">【2026年9月】Pococha全ランクボーダー早見表《22時締め》</a>`;
const articleHTML = Object.keys(GROUPS).map(g => `<img decoding="async" alt="22時締め_${g}" src="${IMG(g)}">`).join('');
function site(overrides = {}) {
  const calls = [];
  const fetch = async url => {
    calls.push(url);
    if (overrides[url]) return overrides[url]();
    if (url === ARTICLE) return new Response(articleHTML, {headers: {'Content-Type': 'text/html'}});
    for (const g of Object.keys(GROUPS)) if (url === IMG(g)) return new Response(png[g], {headers: {'Content-Type': 'image/png'}});
    throw new Error('unexpected ' + url);
  };
  return {fetch, calls};
}
const NOW = new Date('2026-10-02T21:00:00Z'); // 2026-10-03 JST: September has ended
const baseData = () => ({records: [1, 2, 3, 4, 5, 6, 7].map(d => ({date: dateOf(d), close: '22', ranks: truth.values[dateOf(d)], sourceURL: ARTICLE, checkedAt: '2026-09-30T00:00:00.000Z'})), sync: {last_attempt: '', last_success: '', status: 'ok', message: ''}, serverDate: '2026-10-03'});

test('index and article parsing find the monthly article and its three images', () => {
  assert.deepEqual(listMonthlyArticles(indexHTML), [{url: ARTICLE, month: '2026-09', close: '22'}]);
  assert.deepEqual(tableImages(articleHTML, '22'), Object.fromEntries(Object.keys(GROUPS).map(g => [g, IMG(g)])));
  assert.equal(tableImages(articleHTML, '13'), null);
});

test('an article title with an impossible month is not listed', () => {
  assert.deepEqual(listMonthlyArticles(`<a href="https://one-carat.com/campus/archives/902">【２０２６年９月】Pococha全ランクボーダー早見表《２２時締め》</a>`), [{url: 'https://one-carat.com/campus/archives/902', month: '2026-09', close: '22'}]);
  assert.deepEqual(listMonthlyArticles(`<a href="https://one-carat.com/campus/archives/901">【2026年13月】Pococha全ランクボーダー早見表《22時締め》</a>`), []);
});

test('an oversized table image without Content-Length is stopped while streaming', async () => {
  let pulled = 0;
  const huge = () => new Response(new ReadableStream({pull(c) { pulled++; c.enqueue(new Uint8Array(1 << 20)); if (pulled > 50) c.close(); }}), {headers: {'Content-Type': 'image/png'}});
  const net = site({[IMG('D1-C3')]: huge});
  await assert.rejects(collectFromTables({fetch: net.fetch, now: NOW, data: baseData(), indexHTML, lookbackDays: 40}), e => e.code === 'response-too-large');
  assert.ok(pulled < 20, 'reading stops soon after the 8 MB limit');
});

test('collectFromTables fills missing days, records a blank day of a finished month, and only touches ONECARAT', async () => {
  const net = site();
  const t = await collectFromTables({fetch: net.fetch, now: NOW, data: baseData(), indexHTML, lookbackDays: 40});
  assert.equal(t.status, 'checked');
  assert.deepEqual(t.rows.map(r => r.date).sort(), [dateOf(9), dateOf(10)]);
  assert.ok(t.rows.every(r => r.sourceURL === ARTICLE && r.images.every(i => /^[a-f0-9]{64}$/.test(i.sha256))));
  assert.deepEqual(t.blanks, [{date: dateOf(8), close: '22'}]);
  assert.ok(net.calls.every(u => u.startsWith('https://one-carat.com/')));
});

test('nothing is downloaded when no older day is missing', async () => {
  const net = site();
  const data = baseData(); data.records = []; // window below covers no dates of this data set
  const t = await collectFromTables({fetch: net.fetch, now: new Date('2026-09-03T00:00:00Z'), data: {...data, records: [{date: '2026-08-31', close: '13', ranks: {S1: [1, 2, 3]}, sourceURL: ARTICLE}, {date: '2026-08-31', close: '22', ranks: {S1: [1, 2, 3]}, sourceURL: ARTICLE}, {date: '2026-08-31', close: '24', ranks: {S1: [1, 2, 3]}, sourceURL: ARTICLE}]}, indexHTML, lookbackDays: 3});
  assert.equal(t.status, 'not-needed');
  assert.equal(net.calls.length, 0);
});

test('days already recorded as blank in the source are not looked up again', async () => {
  const net = site();
  const skip = new Set();
  for (let d = 8; d <= 10; d++) skip.add(dateOf(d) + '|22');
  const data = baseData();
  const t = await collectFromTables({fetch: net.fetch, now: NOW, data: {...data, records: data.records.filter(r => r.close !== '22' || r.date <= dateOf(7))}, indexHTML: '', lookbackDays: 40, skip});
  assert.notEqual(t.status, 'checked');
  assert.ok(!net.calls.some(u => u.includes('fixture-')));
});

test('a 403 on a table image stops only the table channel; the text result is kept', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'table-'));
  try {
    const file = join(dir, 'borders.json');
    await writeFile(file, JSON.stringify(baseData()));
    const fixtureIndex = await readFile(new URL('./fixtures/category.html', import.meta.url), 'utf8');
    const articles = {'https://one-carat.com/campus/archives/89497': '13', 'https://one-carat.com/campus/archives/89496': '22', 'https://one-carat.com/campus/archives/89495': '24'};
    const pages = Object.fromEntries(await Promise.all(Object.entries(articles).map(async ([u, c]) => [u, await readFile(new URL(`./fixtures/${c}.html`, import.meta.url), 'utf8')])));
    const calls = [];
    const fetch = async url => {
      calls.push(url);
      if (url === SOURCE_INDEX) return new Response(indexHTML + fixtureIndex, {headers: {'Content-Type': 'text/html'}});
      if (pages[url]) return new Response(pages[url], {headers: {'Content-Type': 'text/html'}});
      if (url === ARTICLE) return new Response(articleHTML, {headers: {'Content-Type': 'text/html'}});
      if (url.includes('fixture-')) return new Response('denied', {status: 403});
      if (/^https:\/\/one-carat\.com\/campus\/archives\/\d+$/.test(url)) return new Response('<html></html>', {headers: {'Content-Type': 'text/html'}});
      throw new Error('unexpected ' + url);
    };
    const report = await updateBordersFile({file, fetch, now: new Date('2026-10-03T07:00:00Z')});
    assert.equal(report.outcome, 'ok');
    assert.equal(report.table.status, 'stopped');
    assert.equal(report.table.stop.code, 'forbidden');
    assert.equal(calls.filter(u => u.includes('fixture-')).length, 1, '403 is never retried');
    const saved = JSON.parse(await readFile(file, 'utf8'));
    assert.ok(saved.records.length > 7, 'text channel rows were saved');
  } finally {
    await rm(dir, {recursive: true, force: true});
  }
});

test('a misread value beyond the saved-data limit is rejected instead of stopping the save', () => {
  const huge = 9_000_000_000_000_000;
  const results = [0, 1, 2].map(k => ({date: dateOf(9), close: '22', rank: 'D1', k, value: k === 2 ? huge : 100 + k, image: 'x'}));
  const {rows, rejected} = rowsFromResults(results, () => ARTICLE);
  assert.equal(rows.length, 0);
  assert.deepEqual(rejected.map(r => r.rank), ['D1']);
});

test('a broken provenance file stops the table channel and is never overwritten', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'table-'));
  try {
    const file = join(dir, 'borders.json'), provenanceFile = join(dir, 'border-provenance.json');
    await writeFile(file, JSON.stringify(baseData()));
    const broken = '[{"date":"2026-09-08","close":"22","status":"not-in-source"},\n<<<<<<< conflict\n';
    await writeFile(provenanceFile, broken);
    const net = site({[SOURCE_INDEX]: () => new Response(indexHTML, {headers: {'Content-Type': 'text/html'}})});
    const report = await updateBordersFile({file, fetch: net.fetch, now: NOW, provenanceFile});
    assert.equal(report.table.status, 'stopped');
    assert.equal(await readFile(provenanceFile, 'utf8'), broken, 'earlier provenance entries are kept');
    assert.ok(!net.calls.some(u => u.includes('fixture-')), 'no table image is downloaded');
  } finally {
    await rm(dir, {recursive: true, force: true});
  }
});

test('a table image path that climbs out of the uploads folder is never fetched', async () => {
  const sneaky = 'https://one-carat.com/campus/wp-content/uploads/../../x.png';
  const html = articleHTML.replace(IMG('D1-C3'), sneaky);
  const net = site({[ARTICLE]: () => new Response(html, {headers: {'Content-Type': 'text/html'}})});
  await assert.rejects(collectFromTables({fetch: net.fetch, now: NOW, data: baseData(), indexHTML, lookbackDays: 40}), e => e.code === 'image-url-not-allowed');
  assert.ok(!net.calls.includes(sneaky));
});

test('table rows are not saved when their provenance cannot be recorded', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'table-'));
  const file = join(dir, 'borders.json'), provenanceFile = join(dir, 'border-provenance.json');
  try {
    await writeFile(file, JSON.stringify(baseData()));
    await writeFile(provenanceFile, '[]\n');
    await chmod(provenanceFile, 0o444);
    try { await writeFile(provenanceFile, '[]\n'); t.skip('read-only files are still writable here'); return; } catch { /* expected: the write is refused */ }
    const net = site({[SOURCE_INDEX]: () => new Response(indexHTML, {headers: {'Content-Type': 'text/html'}})});
    const report = await updateBordersFile({file, fetch: net.fetch, now: NOW, provenanceFile});
    assert.equal(report.table.status, 'stopped');
    assert.ok(net.calls.some(u => u.includes('fixture-')), 'the table images were read');
    const saved = JSON.parse(await readFile(file, 'utf8'));
    assert.ok(!saved.records.some(r => r.date === dateOf(9) || r.date === dateOf(10)), 'image-read days without provenance are not saved');
  } finally {
    await chmod(provenanceFile, 0o644).catch(() => {});
    await rm(dir, {recursive: true, force: true});
  }
});

test('an empty row with no later values (not filled in yet) is not recorded as blank in the source', () => {
  // Rows 0-29 (days 1-10) drawn; day 8 (rows 21-23) empty, days 9-10 filled; rows 30-35 (days 11-12) drawn but empty.
  const cells = new Map([...Array(30).keys()].filter(i => i < 21 || i > 23).map(i => [i, []]));
  const own = ['D1-C3', 'B1-A3', 'S1-S6'].map(g => ({key: g, month: '2026-09', close: '22', parsed: {slots: 36, cells}}));
  const images = own.map(t => ({key: t.key, trusted: true}));
  const missing = new Set([dateOf(8) + '|22', dateOf(11) + '|22', dateOf(12) + '|22']);
  assert.deepEqual(blankDays({missing, tables: own, images, results: [], today: '2026-10-03'}), [{date: dateOf(8), close: '22'}]);
  // One image without a later value is enough to wait.
  const partial = own.map((t, i) => i ? t : {...t, parsed: {slots: 36, cells: new Map([...cells].filter(([i]) => i < 21))}});
  assert.deepEqual(blankDays({missing, tables: partial, images, results: [], today: '2026-10-03'}), []);
});
