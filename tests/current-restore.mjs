import test from 'node:test';
import assert from 'node:assert/strict';
import { pageEngine, engine, plain } from './calculator-harness.mjs';

// スマホで開くたびに現在値を0から始める仕様は変えず、同じ締めまでの前回入力を「前回値に戻す」で戻せること。
// DOMの代用品での検証で、実機の表示確認ではない。画面の時計は 2026-10-03 21:00 JST から始まる。
const KEY = 'pococha-meter-calc-v1', RESTORE = 'pococha-meter-current-restore-v1';
const phone = { matchMedia: q => ({ matches: /max-width:700px/.test(q) }) };
const at = Date.parse('2026-10-03T21:00:00+09:00');
const saved = (savedAt, current = '160000') => ({ target: '500000', current, currentSavedAt: savedAt, deadline: '22:00' });
const restoreButton = p => p.element('miniActionMsg').childNodes.find(node => node.id === 'restoreLastCurrent');
const memory = (entries) => { const m = new Map(entries); return { m, localStorage: { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) } }; };

test('入力途中の画面切替で、前回確定した現在値と時刻を失わない', () => {
  for (const text of ['6', '', '6x']) {
    const store = memory([[KEY, JSON.stringify(saved(at - 60000, '500000'))]]);
    const p = pageEngine(undefined, store), el = p.element('currentMini');
    el.focus();
    for (const value of ['6', text]) {
      el.value = value;
      el.dispatchEvent(new Event('input'));
    }
    p.document.hidden = true;
    p.dispatchDocument('visibilitychange');
    p.dispatchWindow('pagehide');
    const original = JSON.parse(store.m.get(KEY));
    assert.equal(original.current, '500000');
    assert.equal(original.currentSavedAt, at - 60000);
    const reopened = pageEngine(undefined, {...store, ...phone});
    restoreButton(reopened).onclick();
    assert.equal(reopened.element('currentMini').value, '500,000');
  }
});

test('計算は即時更新し、入力欄から離れると保存。誤入力の途中の桁は残さない', () => {
  const p = pageEngine(saved(at - 60000, '500000')), el = p.element('currentMini');
  const type = value => { el.value = value; el.dispatchEvent(new Event('input')); };
  el.focus(); type('6');
  assert.equal(p.element('currentTop').value, '6');
  assert.equal(JSON.parse(p.stored.get(KEY)).current, '500000');
  type('60K'); el.blur();
  assert.equal(JSON.parse(p.stored.get(KEY)).current, '60000');
  el.focus(); type('9'); type('9x'); el.blur(); p.dispatchWindow('pagehide');
  assert.equal(el.value, '9x');
  assert.equal(p.element('currentTop').value, '60,000');
  assert.equal(JSON.parse(p.stored.get(KEY)).current, '60000');
});

test('R01 スマホ起動は0から始め、同じ締めまでの前回入力を戻せる', () => {
  const p = pageEngine(saved(at - 30 * 60e3 + 30e3), phone);
  assert.equal(p.element('currentMini').value, '0');
  assert.match(p.element('miniActionMsg').textContent, /^前回 160,000 pt（20:30入力）/);
  assert.equal(p.element('miniUndoCurrent').disabled, false);
  restoreButton(p).onclick();
  assert.equal(p.element('currentMini').value, '160,000');
  const s = JSON.parse(p.stored.get(KEY));
  assert.equal(s.current, '160000'); assert.equal(s.currentSavedAt, at - 30 * 60e3 + 30e3, '入力時刻も前回のものに戻す');
});
test('R02 前の締めの値は戻す候補にしない', () => {
  const p = pageEngine(saved(at - 25 * 3600e3), phone);
  assert.equal(p.element('currentMini').value, '0');
  assert.equal(p.element('miniActionMsg').textContent, '');
  assert.equal(p.element('miniUndoCurrent').disabled, true);
});
test('R03 何も入れずに開き直しても、同じ締めの間は前回入力を戻せる', () => {
  const first = memory([[KEY, JSON.stringify(saved(at - 30 * 60e3 + 30e3))]]);
  pageEngine(undefined, { ...phone, localStorage: first.localStorage });
  assert.equal(JSON.parse(first.m.get(KEY)).current, '0');
  const p = pageEngine(undefined, { ...phone, localStorage: first.localStorage });
  assert.match(p.element('miniActionMsg').textContent, /^前回 160,000 pt（20:30入力）/);
  restoreButton(p).onclick();
  assert.equal(JSON.parse(first.m.get(KEY)).current, '160000');
});
test('R04 0の前回入力や壊れた候補は使わない', () => {
  const zero = pageEngine(saved(at - 30 * 60e3, '0'), phone);
  assert.equal(zero.element('miniActionMsg').textContent, '');
  const bad = memory([[KEY, JSON.stringify(saved(at - 30 * 60e3, '0'))], [RESTORE, '{"version":1,"value":"-5","savedAt":1}']]);
  const p = pageEngine(undefined, { ...phone, localStorage: bad.localStorage });
  assert.equal(p.element('miniActionMsg').textContent, '');
});
test('R05 PC幅では従来どおり前回値を残し、候補も出さない', () => {
  const p = pageEngine(saved(at - 30 * 60e3 + 30e3));
  assert.equal(p.element('current').value, '160,000');
  assert.equal(p.element('miniActionMsg').textContent, '');
  assert.equal(p.stored.has(RESTORE), false);
});
test('R06 案内は10秒で消え、その後も「戻す」で前回入力に戻せる', () => {
  const p = pageEngine(saved(at - 30 * 60e3 + 30e3), phone);
  p.flushTimers(10000);
  assert.equal(p.element('miniActionMsg').textContent, '');
  assert.equal(p.element('miniUndoCurrent').disabled, false);
  p.element('miniUndoCurrent').onclick();
  assert.equal(p.element('currentMini').value, '160,000');
  assert.equal(JSON.parse(p.stored.get(KEY)).current, '160000');
});
test('R07 起動時に適用する既定の締め時間で同じ区切りかを判定し、日付が違えば日付も出す', () => {
  // 前回は24時締めで 10/2 23:00 に入力。既定（22時締め）では今（10/3 21:00）と同じ区切りなので戻せる。
  const p = pageEngine({ ...saved(at - 22 * 3600e3), deadline: '00:00' }, phone);
  assert.equal(JSON.parse(p.stored.get(KEY)).deadline, '22:00');
  assert.match(p.element('miniActionMsg').textContent, /^前回 160,000 pt（10\/2 23:00入力）/);
});
test('R08 既定の締め時間では前の区切りになる値は戻す候補にしない', () => {
  // 前回は22時締めで 10/2 23:00 に入力。既定が24時締めなら今（10/3 21:00）とは別の区切り。
  const goalDefaults = { ...plain(engine().standardGoalDefaults()), deadline: '00:00' };
  const p = pageEngine({ ...saved(at - 22 * 3600e3), goalDefaultsVersion: 4, goalDefaults }, phone);
  assert.equal(JSON.parse(p.stored.get(KEY)).deadline, '00:00');
  assert.equal(p.element('miniActionMsg').textContent, '');
  assert.equal(p.element('miniUndoCurrent').disabled, true);
});
test('R09 端末の空き容量不足で控えを書けなくても、この画面では前回入力を戻せる', () => {
  const m = new Map([[KEY, JSON.stringify(saved(at - 30 * 60e3 + 30e3))]]);
  const localStorage = { getItem: k => m.get(k) ?? null, setItem: (k, v) => { if (k === RESTORE) throw new Error('QuotaExceededError'); m.set(k, v); } };
  const p = pageEngine(undefined, { ...phone, localStorage });
  assert.equal(m.has(RESTORE), false);
  assert.match(p.element('miniActionMsg').textContent, /^前回 160,000 pt（20:30入力）/);
  restoreButton(p).onclick();
  assert.equal(JSON.parse(m.get(KEY)).current, '160000');
});
