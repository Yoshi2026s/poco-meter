import test from 'node:test';import assert from 'node:assert/strict';import {eReadCSV} from '../calculator/e-border-core.mjs';
const head='date,rank,close,zero,plus1,plus2,precision';
test('CSV errors name the real line, counting blank lines',()=>{
 assert.throws(()=>eReadCSV([head,'','2026-09-04,E,24,244,1.8K'].join('\r\n')),{message:'CSV 3行目の列・精度を確認してください。'});
 assert.throws(()=>eReadCSV([head,'2026-09-04,E,24,244,1.8K,4.8K,display','','2026-09-08,E,24,9K,1.7K,4.7K,display'].join('\n')),/^Error: CSV 4行目：±0 ≦ ＋1 ≦ ＋2/);
 assert.equal(eReadCSV([head,'','2026-09-04,E,24,244,1.8K,4.8K,display',''].join('\n')).length,1);
});
test('CSV re-saved by a spreadsheet (slash dates, quoted cells) is read as the same rows',()=>{
 const rows=eReadCSV([head,'2026/9/4,E,24,244,"1.8K",4.8K,display','"2026-09-08","E","24","1,258","1.7K","4.7K","display"'].join('\r\n'));
 assert.deepEqual(rows.map(r=>[r.date,r.values.join('/')]),[['2026-09-08','1258/1.7K/4.7K'],['2026-09-04','244/1.8K/4.8K']]);
 assert.throws(()=>eReadCSV([head,'2026-09-04,E,24,"244,1.8K,4.8K,display'].join('\n')),{message:'CSV 2行目の列・精度を確認してください。'});
 assert.throws(()=>eReadCSV([head,'2026/13/4,E,24,244,1.8K,4.8K,display'].join('\n')),/^Error: CSV 2行目：日付/);
});
test('Spreadsheet blank rows (,,,,,,) are skipped and rank spelling (e1, full-width E) is unified',()=>{
 const rows=eReadCSV([head,'2026-09-04,e,24,244,1.8K,4.8K,display',',,,,,,','"","","","","","",""','2026-09-08,Ｅ１,24,258,1.7K,4.7K,display'].join('\r\n'));
 assert.deepEqual(rows.map(r=>[r.date,r.rank]),[['2026-09-08','E1'],['2026-09-04','E']]);
 assert.throws(()=>eReadCSV([head,'2026-09-04,,,,,,'].join('\n')),/^Error: CSV 2行目/);
 assert.throws(()=>eReadCSV([head,'2026-09-04,D1,24,244,1.8K,4.8K,display'].join('\n')),/^Error: CSV 2行目：日付・E帯/);
});
