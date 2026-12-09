import test from 'node:test';import assert from 'node:assert/strict';import {eParseOCR,eOCRRank} from '../calculator/e-border-core.mjs';
for(const [close,end,start,day]of [['13','12','13','02'],['22','21','22','02'],['24','23','00','01']])test(close+' cutoff with displayed dates and times',()=>{const r=eParseOCR(`2026年10月1日 ${start}:00:00 JST\n2026年10月${day}日 ${end}:59:59 JST\n締め時間 ${close}:00:00 JST`,'Ｅ','');assert.equal(r.close,close);assert.equal(r.date,'2026-10-'+day);assert.equal(r.rank,'E');});
test('infer cutoff from the displayed period ending time',()=>{assert.equal(eParseOCR('2026/10/01 22:00〜2026/10/02 21:59:59','','').close,'22');assert.equal(eParseOCR('2026-10-01 13:00〜2026-10-02 12:59:59','','').close,'13');assert.equal(eParseOCR('2026.10.01 00:00〜2026.10.01 23:59:59','','').close,'24');});
test('alternative cutoff labels and fullwidth characters',()=>{for(const label of ['２２時〆','〆時間２２：００','締め時刻：２２：００'])assert.equal(eParseOCR('2026年10月1日〜2026年10月2日 '+label,'','').close,'22');});
test('conflicting cutoff and period remain unresolved',()=>{assert.equal(eParseOCR('2026年10月1日〜2026年10月1日23:59:59 締め時間22:00','','').close,'');assert.equal(eParseOCR('締め時間22:00 締め時間24:00','','').close,'');assert.equal(eParseOCR('2026年10月2日締め時間22:00','','').date,'');});
test('recognize rank without coercing a different band into E',()=>{for(const r of ['D1','C2','B3','A1','S6'])assert.equal(eOCRRank('ランク '+r),r);assert.equal(eOCRRank('E1'),'E');assert.equal(eOCRRank('E1 E2'),'');assert.equal(eOCRRank(''),'');});
test('invalid date and pending results stay unconfirmed',()=>{assert.equal(eParseOCR('2026年2月30日締め時間24:00','E','').date,'');assert.equal(eParseOCR('集計中','E','').pending,true);});
test('single-digit day followed by a time is not joined into another day',()=>{for(const [h,date,close]of [['2026/9/4 0:00〜2026/9/4 23:59','2026-09-04','24'],['2026/9/1 22:00〜2026/9/2 21:59:59','2026-09-02','22'],['2026/9/1 13:00〜2026/9/2 12:59','2026-09-02','13'],['2026/10/0122:00〜2026/10/0221:59:59','2026-10-02','22']]){const r=eParseOCR(h,'E','');assert.equal(r.date,date,h);assert.equal(r.close,close,h);assert.deepEqual(r.ocr.issues,[],h);}});
test('a K/M unit is read only on the same line as the number, not from following text',()=>{
 assert.deepEqual(eParseOCR('','E','±0 244\n+1 1.8K\n+2 480\nmore').values,['244','1.8K','480']);
 assert.deepEqual(eParseOCR('','E','±0 244\n+1 1.8K\n+2 480\nMax').values,['244','1.8K','480']);
 assert.deepEqual(eParseOCR('','E','±0 244 +1 1.6 K +2 4.8k').values,['244','1.6K','4.8k']);
});
