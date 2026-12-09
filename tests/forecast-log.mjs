// 日々の予想と実際の記録（automation/record-forecast.mjs）の最小テスト。ネットワーク不要。
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recordForecasts, closeEnd, summarize, LOG_SCHEMA} from '../automation/record-forecast.mjs';
import {forecastBundle} from '../automation/build-meter-factors.mjs';
import {engine} from './calculator-harness.mjs';

const html = readFileSync(new URL('../calculator/index.html', import.meta.url), 'utf8');
// 11/1〜11/11：S2 の ±0 は 100,000、+1 は 200,000、+2 は 300,000（22時締め）
const records = [];
for (let d = 1; d <= 11; d++) records.push({date: `2026-11-${String(d).padStart(2, '0')}`, close: '22', ranks: {S2: [100000, 200000, 300000], E: [10, 20, 30]}});
const borders = {records};
const factors = {generatedAt: '2026-11-11T20:00:00.000Z', weekday: {}};

// 締めの時刻：22時締めはその日22時、24時締めは翌0時（JST）
assert.equal(closeEnd('2026-11-12', '22'), Date.parse('2026-11-12T22:00:00+09:00'));
assert.equal(closeEnd('2026-11-12', '24'), Date.parse('2026-11-13T00:00:00+09:00'));

// 1回目（11/12 05:00）：最新日の翌日（11/12）を予想して記録。E帯は対象外。
const first = recordForecasts({borders, events: null, factors, backtest: null, html, log: null, now: Date.parse('2026-11-12T05:00:00+09:00')});
assert.deepEqual(first.added, ['2026-11-12|22']);
const entry = first.log.entries['2026-11-12|22'];
assert.equal(first.log.schema, LOG_SCHEMA);
assert.deepEqual(entry.forecasts.S2.map(f => f[0]), [100000, 200000, 300000], '一定値の系列は同じ値を予想');
assert.equal(entry.forecasts.E, undefined);
assert.equal(entry.actual, null);

// 同じ日の2回目（17:00）：記録済みの予想は書き換えない
const again = recordForecasts({borders, events: null, factors: {...factors, generatedAt: 'x'}, backtest: null, html, log: first.log, now: Date.parse('2026-11-12T17:00:00+09:00')});
assert.deepEqual(again.added, []);
assert.equal(again.log.entries['2026-11-12|22'].dataGeneratedAt, factors.generatedAt);

// 締めを過ぎてから初めて動いたときは、その日を記録しない
const late = recordForecasts({borders, events: null, factors, backtest: null, html, log: null, now: Date.parse('2026-11-12T22:30:00+09:00')});
assert.deepEqual(late.added, []);

// 翌朝：11/12 の結果が入ったら答え合わせし、11/13 を新しく記録。欠損（0）は答え合わせから外す。
const next = {records: [...records, {date: '2026-11-12', close: '22', ranks: {S2: [110000, 0, 270000]}}]};
const second = recordForecasts({borders: next, events: null, factors, backtest: null, html, log: first.log, now: Date.parse('2026-11-13T05:00:00+09:00')});
assert.deepEqual(second.checked, ['2026-11-12|22']);
assert.deepEqual(second.added, ['2026-11-13|22']);
assert.deepEqual(second.log.entries['2026-11-12|22'].actual.S2, [110000, null, 270000]);
const s = second.log.summary;
assert.equal(s.checkedDays, 1); assert.equal(s.firstDate, '2026-11-12');
assert.equal(s.overall.n, 2, '欠損を除いた2件');
// 誤差は過去の答え合わせと同じ「予想÷実際−1」：100K/110K→-9.1%（以内）、300K/270K→+11.1%（外れ）
assert.equal(s.overall.within10, 50);
// ちょうど±10%（110K/100K）は浮動小数の誤差があっても以内に数える
assert.equal(summarize({k: {date: '2026-11-12', close: '22', forecasts: {S2: [[110000, null, null]]}, actual: {S2: [100000]}}}, '2026-11-13').overall.within10, 100);
assert.equal(s.bySeries['22|S2|0'].n, 1);
assert.deepEqual(summarize({}, '2026-11-13').overall, {n: 0});

// 答え合わせ後に欠損だった所へ値が入ったら、その所だけ書き足す（入っている実際の値は書き換えない）
const fixedBorders = {records: [...records, {date: '2026-11-12', close: '22', ranks: {S2: [999999, 205000, 0]}}]};
const refill = recordForecasts({borders: fixedBorders, events: null, factors, backtest: null, html, log: second.log, now: Date.parse('2026-11-13T17:00:00+09:00')});
assert.deepEqual(refill.checked, ['2026-11-12|22']);
assert.deepEqual(refill.log.entries['2026-11-12|22'].actual.S2, [110000, 205000, 270000]);
assert.equal(refill.log.summary.overall.n, 3);
assert.deepEqual(second.log.entries['2026-11-12|22'].actual.S2, [110000, null, 270000], '元の記録は変えない');
// 形式の違う・壊れた記録は空の記録で上書きせずに止める（これまでの答え合わせを消さない）
for (const bad of [{schema: 'other', entries: {}}, {entries: {}}, {schema: LOG_SCHEMA}]) assert.throws(() => recordForecasts({borders: next, events: null, factors, backtest: null, html, log: bad, now: Date.parse('2026-11-13T17:00:00+09:00')}), /上書きせずに止めます/);

// 予想したランクの実際の値が1つも無い日（全部欠損・E帯だけ）は答え合わせ済みにしない（日数・記録開始日に数えない）。値が入れば答え合わせする。
{
  const emptyDay = {records: [...records, {date: '2026-11-12', close: '22', ranks: {S2: [0, 0, 0], E: [10, 20, 30]}}]};
  const none = recordForecasts({borders: emptyDay, events: null, factors, backtest: null, html, log: first.log, now: Date.parse('2026-11-13T05:00:00+09:00')});
  assert.deepEqual(none.checked, []);
  assert.equal(none.log.entries['2026-11-12|22'].actual, null);
  assert.equal(none.log.summary.checkedDays, 0);
  assert.equal(none.log.summary.firstDate, null);
  const later = recordForecasts({borders: next, events: null, factors, backtest: null, html, log: none.log, now: Date.parse('2026-11-13T17:00:00+09:00')});
  assert.deepEqual(later.checked, ['2026-11-12|22']);
  assert.deepEqual(later.log.entries['2026-11-12|22'].actual.S2, [110000, null, 270000]);
}

// 変化が無ければ答え合わせし直さない
assert.deepEqual(recordForecasts({borders: next, events: null, factors, backtest: null, html, log: second.log, now: Date.parse('2026-11-13T17:00:00+09:00')}).checked, []);

// 公開用の予想データには、直近の答え合わせ済みの記録と集計だけが入る
const bundle = forecastBundle(factors, null, '2026-11-13', {before: 0, after: 0, log: second.log});
assert.equal(bundle.record.recent.length, 1);
assert.equal(bundle.record.recent[0].date, '2026-11-12');
assert.equal(bundle.record.bySeries['22|S2|0'].within10, 100);
assert.equal(bundle.record.bySeries['22|S2|2'].within10, 0);

// パネルの表示：前回の答え合わせと、記録開始からの的中
const e = engine('2026-11-13T12:00:00+09:00');
const text = e.aoRecordText(bundle, '22', 'S2', 0, '2026-11-13');
assert.match(text, /前回の答え合わせ（11\/12）：予想 100K → 実際 110K（予想が9\.1%低い・±10%以内）/);
assert.match(e.aoRecordText(bundle, '22', 'S2', 2, '2026-11-13'), /予想 300K → 実際 270K（予想が11\.1%高い）/);
// 直近の答え合わせの一覧（新しい順・±10%以内かどうか）
assert.deepEqual(e.aoRecordRows(bundle, '22', 'S2', 2, '2026-11-13').map(r => [r.date, r.err, r.hit]), [['2026-11-12', 11.1, false]]);
assert.deepEqual(e.aoRecordRows(bundle, '22', 'S2', 0, '2026-11-12'), [], '対象日より前の記録だけを使う');
assert.match(html, /id="aoHistoryBox" hidden/);
assert.match(text, /日々の記録（11\/12〜・1日）：±10%以内 100%/);
assert.equal(e.aoRecordText(bundle, '22', 'S2', 1, '2026-11-13'), '', '欠損の系列は表示しない');
assert.match(e.aoRecordText({record: {firstDate: null, recent: [], bySeries: {}}}, '22', 'S2', 0, '2026-11-13'), /記録を始めました/);
assert.equal(e.aoRecordText(null, '22', 'S2', 0, '2026-11-13'), '');
// 予想データが36時間を超えて古いか
assert.equal(e.forecastDataStale({generatedAt: '2026-11-11T00:00:00Z'}, Date.parse('2026-11-13T00:00:00Z')), true);
assert.equal(e.forecastDataStale({generatedAt: '2026-11-12T12:00:00Z'}, Date.parse('2026-11-13T00:00:00Z')), false);
// 実行（CLI）：答え合わせ（data/forecast-backtest.json）が壊れているときは補正なしの予想を書き換えない記録に残さず止める。無いときだけ補正なしで記録する。
{
  const {mkdtempSync, mkdirSync, writeFileSync, copyFileSync, existsSync, rmSync} = await import('node:fs');
  const {spawnSync} = await import('node:child_process');
  const {join} = await import('node:path');
  const {tmpdir} = await import('node:os');
  const {fileURLToPath} = await import('node:url');
  const dir = mkdtempSync(join(tmpdir(), 'forecast-log-cli-'));
  try {
    mkdirSync(join(dir, 'data')); mkdirSync(join(dir, 'calculator'));
    copyFileSync(fileURLToPath(new URL('../calculator/index.html', import.meta.url)), join(dir, 'calculator', 'index.html'));
    writeFileSync(join(dir, 'data', 'borders.json'), JSON.stringify(borders));
    writeFileSync(join(dir, 'data', 'meter-factors.json'), JSON.stringify(factors));
    const run = () => spawnSync(process.execPath, [fileURLToPath(new URL('../automation/record-forecast.mjs', import.meta.url)), '--file=data/forecast-log.json', '--now=2026-11-12T05:00:00+09:00'], {cwd: dir, encoding: 'utf8'});
    writeFileSync(join(dir, 'data', 'forecast-backtest.json'), '{"model":');
    const broken = run();
    assert.notEqual(broken.status, 0, '壊れた答え合わせでは止まる');
    assert.equal(existsSync(join(dir, 'data', 'forecast-log.json')), false, '補正なしの予想を記録しない');
    rmSync(join(dir, 'data', 'forecast-backtest.json'));
    const ok = run();
    assert.equal(ok.status, 0, ok.stderr);
    assert.deepEqual(Object.keys(JSON.parse(readFileSync(join(dir, 'data', 'forecast-log.json'), 'utf8')).entries), ['2026-11-12|22'], '無いときは補正なしで記録する');
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
console.log('forecast-log ok');
