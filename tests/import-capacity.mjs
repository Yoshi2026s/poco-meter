import test from 'node:test';
import assert from 'node:assert/strict';
import {engine, permitRefresh, plain} from './calculator-harness.mjs';

const date = index => new Date(Date.UTC(2000, 0, 1) + index * 864e5).toISOString().slice(0, 10);
const log = count => Object.fromEntries(Array.from({length: count}, (_, i) => [date(i), {S2: [10, 20, 30]}]));
const row = (index, close = '22', rank = 'S2', vals = [100, 200, 300]) => ({date: date(index), close, rank, vals});
const csv = rows => rows.map(x => [x.date, x.rank, ...x.vals, x.close].join(',')).join('\n');
function importRows(e, rows) {
  e.element('paste').value = csv(rows);
  e.element('logDate').value = date(0);
  e.element('importBtn').onclick();
}
function observedEngine() {
  const e = engine(); permitRefresh(e);
  e.state.log13 = {}; e.state.log24 = {};
  const calls = {save: 0, update: 0, discard: 0};
  e.save = () => { calls.save++; return true; };
  e.update = () => { calls.update++; };
  e.discardEditorDrafts = () => { calls.discard++; };
  return {e, calls};
}

test('F09 repeated small CSV imports cannot grow a cutoff beyond 5000 days', () => {
  const {e, calls} = observedEngine(); e.state.log = log(4999);
  importRows(e, [row(4999)]);
  assert.equal(e.element('importMsg').className, 'toast');
  assert.equal(Object.keys(e.state.log).length, 5000);
  const before = JSON.stringify(e.state), revision = e.dataRevision, previousCalls = {...calls};
  importRows(e, [row(0), row(5000)]);
  assert.equal(e.element('importMsg').className, 'toast err');
  assert.match(e.element('importMsg').textContent, /22時締め.*5000日/);
  assert.equal(JSON.stringify(e.state), before, 'A later overflow must not overwrite an earlier row');
  assert.equal(e.dataRevision, revision);
  assert.deepEqual(calls, previousCalls, 'Reject before storage, rendering or draft removal');
  assert.equal(e.element('paste').value, csv([row(0), row(5000)]));
});

test('F09 one overflow in a mixed-cutoff import rejects the whole batch atomically', () => {
  const {e, calls} = observedEngine(); e.state.log24 = log(5000);
  e.editorDrafts = {['13|S2|' + date(0)]: ['1', '2', '3']};
  const before = JSON.stringify(e.state), drafts = JSON.stringify(e.editorDrafts);
  importRows(e, [row(0, '13'), row(0, '22'), row(5000, '24')]);
  assert.match(e.element('importMsg').textContent, /24時締め.*5000日/);
  assert.equal(JSON.stringify(e.state), before);
  assert.equal(JSON.stringify(e.editorDrafts), drafts);
  assert.deepEqual(calls, {save: 0, update: 0, discard: 0});
});

test('F09 capacity counts unique dates separately for each cutoff, including multiple ranks', () => {
  const {e} = observedEngine(); e.state.log = log(4999); e.state.log13 = log(4999); e.state.log24 = log(4999);
  const rows = ['13', '22', '24'].flatMap(close => [row(4999, close), row(4999, close, 'S1'), row(4999, close)]);
  importRows(e, rows);
  assert.equal(e.element('importMsg').className, 'toast');
  for (const key of ['log', 'log13', 'log24']) {
    assert.equal(Object.keys(e.state[key]).length, 5000);
    assert.deepEqual(plain(e.state[key][date(4999)]), {S2: [100, 200, 300], S1: [100, 200, 300]});
  }
});

test('F09 CSV and ordinary pasted borders enforce the same cumulative limit', () => {
  const {e, calls} = observedEngine(); e.state.log = log(5000);
  const before = JSON.stringify(e.state);
  e.element('paste').value = 'S2 100 200 300'; e.element('logDate').value = date(5000);
  e.element('importBtn').onclick();
  assert.match(e.element('importMsg').textContent, /5000日/);
  assert.equal(JSON.stringify(e.state), before);
  assert.deepEqual(calls, {save: 0, update: 0, discard: 0});
});

test('F09 preview rejects overflow and commit rechecks capacity after a successful preview', () => {
  const {e, calls} = observedEngine(); e.state.log = log(4999);
  const rows = e.parseImports(csv([row(5000)]), date(0));
  assert.match(e.previewRows(rows), /1件/);
  e.state.log[date(4999)] = {S2: [10, 20, 30]};
  const before = JSON.stringify(e.state);
  assert.throws(() => e.previewRows(rows), /5000日/);
  assert.throws(() => e.commitRows(rows), /5000日/);
  assert.equal(JSON.stringify(e.state), before);
  assert.deepEqual(calls, {save: 0, update: 0, discard: 0});
});

test('F09 legacy oversized logs are retained and may update existing dates without further growth', () => {
  const {e, calls} = observedEngine(); e.state.log = log(5001);
  importRows(e, [row(5000), row(5000, '22', 'S1')]);
  assert.equal(e.element('importMsg').className, 'toast');
  assert.equal(Object.keys(e.state.log).length, 5001);
  assert.deepEqual(plain(e.state.log[date(0)].S2), [10, 20, 30]);
  assert.deepEqual(plain(e.state.log[date(5000)]), {S2: [100, 200, 300], S1: [100, 200, 300]});
  const before = JSON.stringify(e.state), previousCalls = {...calls};
  importRows(e, [row(5001)]);
  assert.match(e.element('importMsg').textContent, /保存済みの記録は保持/);
  assert.equal(JSON.stringify(e.state), before);
  assert.deepEqual(calls, previousCalls);
});

test('F09 an oversized legacy cutoff does not prevent another cutoff from using its own capacity', () => {
  const {e} = observedEngine(); e.state.log = log(5001);
  const original = JSON.stringify(e.state.log);
  importRows(e, [row(0, '13')]);
  assert.equal(e.element('importMsg').className, 'toast');
  assert.equal(JSON.stringify(e.state.log), original);
  assert.deepEqual(plain(e.state.log13[date(0)].S2), [100, 200, 300]);
});

test('F09 existing JSON backup merge limits still reject growth without installing settings or records', () => {
  const {e, calls} = observedEngine(); e.state.log = log(5000);
  const before = JSON.stringify(e.state);
  e.element('paste').value = JSON.stringify({pmcBackup: 1, log: {[date(5000)]: {S2: [100, 200, 300]}}, settings: {...plain(e.state), current: '999'}});
  e.element('importBtn').onclick();
  assert.equal(e.element('importMsg').className, 'toast err');
  assert.equal(JSON.stringify(e.state), before);
  assert.deepEqual(calls, {save: 0, update: 0, discard: 0});
});

test('import accepts 0時 spellings for 24時締め and names the invalid CSV field', () => {
  const e = engine(); permitRefresh(e);
  for (const close of ['0', '0時', '0時締め', '0:00', '00:00', '24:00', '24時締め']) {
    assert.equal(plain(e.parseImports(`2026-11-01,S1,100,200,300,${close}`, '2026-11-02'))[0].close, '24', close);
  }
  assert.equal(plain(e.parseImports('2026-11-01,S1,100,200,300,13:00', '2026-11-02'))[0].close, '13');
  assert.throws(() => e.parseImports('2026-11-01,S1,100,200,300,21', '2026-11-02'), /CSV 1行目の締め時間/);
  assert.throws(() => e.parseImports('date,rank,zero,plus1,plus2,close\n2026-11-01,S1,300,200,100,22', '2026-11-02'), /CSV 2行目の数値/);
  assert.throws(() => e.parseImports('2026-11-01,X1,100,200,300,22', '2026-11-02'), /CSV 1行目のランクを/);
});

test('CSV error line numbers count blank lines, leading blank lines and quoted line breaks', () => {
  const e = engine(); permitRefresh(e);
  assert.throws(() => e.parseImports('2026-11-01,S1,100,200,300,22\n\n2026-11-02,X1,100,200,300,22', '2026-11-03'), /CSV 3行目のランク/);
  assert.throws(() => e.parseImports('\n\ndate,rank,zero,plus1,plus2,close\n2026-11-01,S1,100,200,300,22\n\n2026-11-02,S1,300,200,100,22', '2026-11-03'), /CSV 6行目の数値/);
  assert.throws(() => e.parseImports('date,rank,zero,plus1,plus2,close\n2026-11-01,"S1\n",100,200,300,22\n2026-11-02,S1,100,200,300,21', '2026-11-03'), /CSV 4行目の締め時間/);
  assert.equal(e.parseImports('2026-11-01,S1,100,200,300,22\n\n2026-11-02,S1,100,200,300,22', '2026-11-03').length, 2);
});

test('pasted borders accept a pt unit written directly after each value', () => {
  const e = engine(); permitRefresh(e);
  const spaced = plain(e.parseImports('B1 ±0 114,134 pt +1 216,341 pt +2 342,210 pt', '2026-11-02'));
  const attached = plain(e.parseImports('【B1】\n［±0］114,134pt　［+1］216,341PT　［+2］342,210pt', '2026-11-02'));
  assert.deepEqual(attached, spaced);
  assert.deepEqual(attached[0].vals, [114134, 216341, 342210]);
  assert.throws(() => e.parseImports('B1 100pts 200 300', '2026-11-02'));
  assert.throws(() => e.parseImports('B1 100pt200 300 400', '2026-11-02'));
});

test('CSV accepts pt suffixes, spaced ranks, +0/(pt) headers and 締め notation without loosening validation', () => {
  const {e} = observedEngine();
  const rows = e.parseImports('日付\tランク\t+0 (pt)\t+1(pt)\t+2(pt)\t締め時間\n2026-12-01\tS 1\t114,134pt\t120,000 pt\t130,000pt\t22:00締め\n2026-12-01\tA2\t1\t2\t3\t13時締', '2026-12-03');
  assert.deepEqual(plain(rows), [
    {date: '2026-12-01', rank: 'S1', vals: [114134, 120000, 130000], close: '22'},
    {date: '2026-12-01', rank: 'A2', vals: [1, 2, 3], close: '13'}
  ]);
  assert.throws(() => e.parseImports('2026-12-01,S1,1,2,3pts,22', '2026-12-03'), /1行目の数値/);
  assert.throws(() => e.parseImports('2026-12-01,S1,1,2,3,23時締め', '2026-12-03'), /1行目の締め時間/);
});

test('import accepts lowercase pasted ranks and 年月日・dotted CSV dates without hijacking pasted text', () => {
  const e = engine(); permitRefresh(e);
  assert.deepEqual(plain(e.parseImports('s1 100 200 300\nb2 ±0 10 +1 20 +2 30', '2026-12-03')).map(x => [x.rank, x.vals]), [['S1', [100, 200, 300]], ['B2', [10, 20, 30]]]);
  for (const day of ['2026年12月1日', '2026 年 12 月 1 日', '2026.12.01', '"2026年12月1日"']) {
    assert.deepEqual(plain(e.parseImports(`${day},S1,100,200,300,22`, '2026-12-03')), [{date: '2026-12-01', rank: 'S1', vals: [100, 200, 300], close: '22'}], day);
  }
  assert.equal(plain(e.parseImports('日付,ランク,±0,+1,+2\n2026年12月1日,A3,1,2,3', '2026-12-03'))[0].date, '2026-12-01');
  assert.throws(() => e.parseImports('日付,ランク,±0,+1,+2\n2026年13月1日,A3,1,2,3', '2026-12-03'), /CSV 2行目の日付/);
  assert.deepEqual(plain(e.parseImports('2026年12月1日\tS1 100 200 300', '2026-12-03')).map(x => x.date), ['2026-12-01']);
});

test('CSV headers are honored in any column order, and backup errors keep their reason', () => {
  const e = engine(); permitRefresh(e);
  const expected = [{date: '2026-12-01', rank: 'S1', vals: [100, 200, 300], close: '13'}];
  assert.deepEqual(plain(e.parseImports('ランク,日付,±0,+1,+2,締め時間\nS1,2026-12-01,100,200,300,13', '2026-12-03')), expected);
  assert.deepEqual(plain(e.parseImports('"rank"\t"date"\tzero\tplus1\tplus2\tclose\nS1\t2026/12/1\t100\t200\t300\t13', '2026-12-03')), expected);
  assert.throws(() => e.parseImports('ランク,日付,±0,+1,+2\nS1,2026-12-01,300,200,100', '2026-12-03'), /CSV 2行目の数値/);
  assert.deepEqual(plain(e.parseImports('日付 12/1\nS1 100 200 300', '2026-12-03')).map(x => x.date), ['2026-12-01'], 'Pasted text that merely mentions 日付 stays text');
  e.element('paste').value = JSON.stringify({pmcBackup: 1, log: {}, settings: {...plain(e.state), coreCount: '1001'}});
  e.element('importBtn').onclick();
  assert.equal(e.element('importMsg').className, 'toast err');
  assert.match(e.element('importMsg').textContent, /形式が正しくありません（バックアップのコア数.*）。変更は保存していません/);
  e.element('paste').value = '{"pmcBackup":1,';
  e.element('importBtn').onclick();
  assert.equal(e.element('importMsg').textContent, 'バックアップの形式が正しくありません。変更は保存していません。');
});

test('r6-a05 pasted dates followed by a cutoff time keep their day, and yearless dates never land in the future', () => {
  const e = engine(); permitRefresh(e);
  e.currentTimeMs = () => Date.UTC(2026, 11, 9, 3); e.state.deadline = '22:00';
  const dates = (text, day) => plain(e.parseImports(text, day)).map(x => x.date);
  // Previously "12/1 22時締め" was skipped and the rows silently went to the selected day.
  assert.deepEqual(dates('12/1 22時締め\nS4 100 200 300', '2026-12-08'), ['2026-12-01']);
  assert.deepEqual(dates('2026-12-01 22:00締め\nS4 100 200 300', '2026-12-08'), ['2026-12-01']);
  assert.deepEqual(dates('更新 12/9 05:00\nS4 100 200 300', '2026-12-08'), ['2026-12-08'], 'A timestamp is not a record day');
  // Yearless dates: nearest to the selected day, never after today.
  assert.deepEqual(dates('12/25\nS4 100 200 300', '2026-12-08'), ['2025-12-25']);
  assert.deepEqual(dates('12/5\nS4 100 200 300', '2026-11-01'), ['2026-12-05'], 'An older selected day must not push this month back a year');
  assert.deepEqual(dates('1/3\nS4 100 200 300', '2025-12-20'), ['2026-01-03']);
  assert.deepEqual(dates('12/9\nS4 100 200 300', '2026-12-08'), ['2026-12-09']);
  assert.throws(() => e.parseImports('2/29\nS4 100 200 300', '2026-12-08'), /日付が正しくありません/);
  // Text naming another cutoff must not be stored under the current one.
  assert.throws(() => e.parseImports('12/1 13時締め\nS4 100 200 300', '2026-12-08'), /13時締めとありますが、今の締め時間は22時/);
  assert.throws(() => e.parseImports('12/1 0:00締め\nS4 100 200 300', '2026-12-08'), /24時締め/);
  assert.throws(() => e.parseImports('12/1 13時〆\nS4 100 200 300', '2026-12-08'), /13時締めとありますが/, '「〆」も締め時間として読む');
  // 日付の数字（12/9 の 9）を締め時刻と取り違えない
  assert.deepEqual(plain(e.parseImports('12/9 締め時間 22時\nS4 100 200 300', '2026-12-08')).map(x => x.date + '|' + x.close), ['2026-12-09|22']);
  e.state.deadline = '13:00';
  assert.deepEqual(plain(e.parseImports('12/1 13時締め\nS4 100 200 300', '2026-12-08')).map(x => x.date + '|' + x.close), ['2026-12-01|13']);
});
