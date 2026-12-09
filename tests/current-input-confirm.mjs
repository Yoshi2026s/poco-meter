import test from 'node:test';
import assert from 'node:assert/strict';
import { engine, pageEngine, plain } from './calculator-harness.mjs';

// 現在値の読み取り表示・桁違い／減少の確認・メッセージ内の「取り消し」。
// DOMの代用品での検証で、実機の表示確認ではない。
const key = 'pococha-meter-calc-v1';
const page = (settings = {}, capabilities = {}) => pageEngine({ ...plain(engine().state),
  seedVer: 3, seedVer13: 1, snapshotVersion: '2026-10-02-v3', goalDefaultsVersion: 1,
  target: '5000000', current: '0', coreCount: '40', ...settings }, capabilities);
const saved = p => JSON.parse(p.stored.get(key));
const input = (p, id, value) => { p.element(id).value = value; p.element(id).dispatchEvent(new Event('input')); };
const press = (p, id) => p.element(id).dispatchEvent({ type: 'keydown', key: 'Enter', keyCode: 13, isComposing: false, preventDefault() {} });
const undoButton = msg => msg.childNodes.find(node => node.className === 'msg-undo');

test('C01 入力中に読み取った値を表示する', () => {
  const p = page(); p.element('currentMini').focus(); input(p, 'currentMini', '123.4万');
  assert.match(p.element('miniActionMsg').textContent, /^読み取り：1,234,000 pt（約123\.4万）$/);
  input(p, 'currentMini', ''); assert.equal(p.element('miniActionMsg').textContent, '');
});
test('C02 確認不要な確定では読み取り表示を消す', () => {
  const p = page({ current: '100000' }); p.element('currentMini').focus(); input(p, 'currentMini', '150K'); press(p, 'currentMini');
  assert.equal(saved(p).current, '150000'); assert.equal(p.element('miniActionMsg').textContent, '');
});
test('C03 前回の10倍以上は桁の確認を出し、値は書き換えない', () => {
  const p = page({ current: '100000' }); p.element('currentMini').focus(); input(p, 'currentMini', '1000000'); press(p, 'currentMini');
  const msg = p.element('miniActionMsg');
  assert.equal(saved(p).current, '1000000'); assert.match(msg.textContent, /桁を確認：前回 100,000 ptの10倍以上/); assert.match(msg.className, /warn/);
  const b = undoButton(msg); assert.ok(b); assert.equal(b.textContent, '取り消し');
  b.onclick(); assert.equal(saved(p).current, '100000'); assert.equal(p.element('currentMini').value, '100,000');
});
test('C04 前回より少ない値は確認を出す（サブメニューの入力欄）', () => {
  const p = page({ current: '500000' }); p.element('currentTop').focus(); input(p, 'currentTop', '50000'); press(p, 'currentTop');
  const msg = p.element('currentActionMsg');
  assert.equal(saved(p).current, '50000'); assert.match(msg.textContent, /前回 500,000 ptより少ない値/); assert.equal(msg.className, 'toast warn');
  undoButton(msg).onclick(); assert.equal(saved(p).current, '500000');
});
test('C05 前回0・今回0・同じ値では確認を出さない', () => {
  for (const [before, after] of [['0', '9999999'], ['500000', '0'], ['500000', '500K']]) {
    const p = page({ current: before }); p.element('currentMini').focus(); input(p, 'currentMini', after); press(p, 'currentMini');
    assert.doesNotMatch(p.element('miniActionMsg').textContent, /確認/, `${before}→${after}`);
  }
});
test('C06 ＋ボタン後のメッセージに取り消しがあり、短く振動する', () => {
  const calls = []; const p = page({ current: '1000' }, { navigator: { vibrate: ms => { calls.push(ms); return true; } } });
  p.element('miniAdd100k').click();
  const msg = p.element('miniActionMsg'); assert.equal(saved(p).current, '101000'); assert.deepEqual(calls, [12]);
  const b = undoButton(msg); assert.ok(b); b.onclick(); assert.equal(saved(p).current, '1000'); assert.match(msg.textContent, /直前の値に戻しました/);
});
test('C07 変化がない操作では取り消しも振動も出さない', () => {
  const calls = []; const p = page({ current: '0' }, { navigator: { vibrate: ms => { calls.push(ms); return true; } } });
  p.element('miniSub1k').click(); assert.equal(saved(p).current, '0'); assert.equal(calls.length, 0); assert.equal(undoButton(p.element('miniActionMsg')), undefined);
});
test('C08 振動に対応しない端末でも操作できる', () => {
  const p = page({ current: '1000' }); p.element('miniAdd1k').click(); assert.equal(saved(p).current, '2000');
});
test('C09 目標値のEnter確定で形式・上限・マイナスの理由を上書きしない', () => {
  const p = page(); const target = p.element('target');
  input(p, 'target', '9'.repeat(30)); press(p, 'target');
  assert.match(target.validationMessage, /^入力上限は /); assert.equal(saved(p).target, '5000000');
  input(p, 'target', 'abc'); press(p, 'target');
  assert.match(target.validationMessage, /「12500」「12\.5K」「1\.2万」の形式/);
  input(p, 'target', '－５万'); press(p, 'target');
  assert.match(target.validationMessage, /^マイナスの値は入力できません。1以上の数値/); assert.equal(saved(p).target, '5000000');
  input(p, 'target', '0'); press(p, 'target');
  assert.match(target.validationMessage, /^目標値は1以上の数値/);
  input(p, 'current', '-1200');
  assert.match(p.element('current').validationMessage, /^マイナスの値は入力できません。0以上の数値/); assert.equal(saved(p).current, '0');
});
test('C10 空欄のまま確定して0になったら取り消し付きで知らせる', () => {
  for (const [id, msgId] of [['currentMini', 'miniActionMsg'], ['currentTop', 'currentActionMsg']]) {
    const p = page({ current: '500000' }); p.element(id).focus(); input(p, id, '　'); press(p, id);
    const msg = p.element(msgId);
    assert.equal(saved(p).current, '0'); assert.match(msg.textContent, /空欄のため現在値を0 ptにしました（前回 500,000 pt）/);
    undoButton(msg).onclick(); assert.equal(saved(p).current, '500000'); assert.equal(p.element(id).value, '500,000');
  }
  const p = page({ current: '0' }); p.element('currentMini').focus(); input(p, 'currentMini', ''); press(p, 'currentMini');
  assert.doesNotMatch(p.element('miniActionMsg').textContent, /空欄/);
});
test('C11 単位付き・「1万2000」・長音記号のマイナスは理由を示し、値は変えない', () => {
  const p = page({ current: '1000' }); const target = p.element('target');
  for (const value of ['12,500pt', '１２５００ ｐｔ', '1.2万ポイント']) {
    input(p, 'target', value); press(p, 'target');
    assert.match(target.validationMessage, /^「pt」などの単位は付けず/, value);
  }
  input(p, 'target', '1万2000'); press(p, 'target');
  assert.match(target.validationMessage, /^「1万2000」の形は読み取れません/);
  input(p, 'current', 'ー500');
  assert.match(p.element('current').validationMessage, /^マイナスの値は入力できません。0以上の数値/);
  input(p, 'target', 'pt'); press(p, 'target');
  assert.match(target.validationMessage, /「12500」「12\.5K」「1\.2万」の形式/);
  assert.equal(saved(p).target, '5000000'); assert.equal(saved(p).current, '1000');
});
test('C12 メイン画面の＋ボタン・クリア・戻すの結果は入力欄の下に出し、下の欄には残さない', () => {
  const p = page({ current: '100000' });
  p.element('miniAdd10k').click();
  assert.match(p.element('miniActionMsg').textContent, /^＋10,000 ptを反映しました。/); assert.equal(p.element('currentActionMsg').textContent, '');
  p.element('resetCurrentMini').click();
  const msg = p.element('miniActionMsg');
  assert.equal(saved(p).current, '0'); assert.match(msg.textContent, /^現在値を0にリセットしました。/); assert.equal(p.element('currentActionMsg').textContent, '');
  undoButton(msg).onclick(); assert.equal(saved(p).current, '110000'); assert.match(msg.textContent, /直前の値に戻しました/); assert.equal(p.element('currentActionMsg').textContent, '');
  p.element('resetCurrentMini').click(); p.element('miniUndoCurrent').onclick();
  assert.equal(saved(p).current, '110000'); assert.equal(p.element('currentActionMsg').textContent, '');
  // DOMの代用品は textContent の代入で子要素を消さないため、0からのクリアは新しい画面で確かめる。
  const zero = page({ current: '0' }); zero.element('resetCurrentMini').click();
  assert.match(zero.element('miniActionMsg').textContent, /^現在値はすでに0です。/); assert.equal(undoButton(zero.element('miniActionMsg')) === undefined, true); assert.equal(zero.element('currentActionMsg').textContent, '');
});
test('C13 メイン画面の操作で保存に失敗したら入力欄の下に警告として出す', () => {
  const m = new Map([[key, JSON.stringify({ ...plain(engine().state), seedVer: 3, seedVer13: 1, snapshotVersion: '2026-10-02-v3', goalDefaultsVersion: 1, target: '5000000', current: '1000', coreCount: '40' })]]);
  let fail = false;
  const p = pageEngine(undefined, { localStorage: { getItem: k => m.get(k) ?? null, setItem: (k, v) => { if (fail && k === key) throw new Error('quota'); m.set(k, v); } } });
  fail = true; p.element('miniAdd1k').click();
  const msg = p.element('miniActionMsg');
  assert.match(msg.textContent, /端末へ保存できていません/); assert.match(msg.className, /warn/); assert.equal(p.element('currentActionMsg').textContent, '');
});
