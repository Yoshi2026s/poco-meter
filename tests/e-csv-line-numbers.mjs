import test from 'node:test';import assert from 'node:assert/strict';import {eReadCSV} from '../calculator/e-border-core.mjs';
const head='date,rank,close,zero,plus1,plus2,precision';
test('CSV errors name the real line, counting blank lines',()=>{
 assert.throws(()=>eReadCSV([head,'','2026-09-04,E,24,244,1.8K'].join('\r\n')),{message:'CSV 3行目の列・精度を確認してください。'});
 assert.throws(()=>eReadCSV([head,'2026-09-04,E,24,244,1.8K,4.8K,display','','2026-09-08,E,24,9K,1.7K,4.7K,display'].join('\n')),/^Error: CSV 4行目：±0 ≦ ＋1 ≦ ＋2/);
 assert.equal(eReadCSV([head,'','2026-09-04,E,24,244,1.8K,4.8K,display',''].join('\n')).length,1);
});
