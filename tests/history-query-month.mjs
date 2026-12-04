import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeHistoryQuery,filterHistory,createHistoryIndex} from '../calculator/history-core.mjs';
const rows=['2026-01-03','2026-02-03','2026-10-03','2026-11-03','2026-12-03'].map(date=>({date,rank:'S2',close:'22',values:[10,20,30],origin:'manual'})),index=createHistoryIndex(rows);
for(const query of ['2026/1','2026-1','2026年1月','２０２６／１','2026/01'])test('Month query selects January only: '+query,()=>{
 assert.equal(normalizeHistoryQuery(query),'2026-01');assert.deepEqual(filterHistory(index,{query}).rows.map(r=>r.date),['2026-01-03']);
});
for(const query of ['2026/10 S2 22時','2026年10月 S2 22時','2026-10 S2 22時'])test('Month query combines with rank and cutoff: '+query,()=>{assert.deepEqual(filterHistory(index,{query}).rows.map(r=>r.date),['2026-10-03']);});
for(const query of ['2026-1-3','2026/1/3','2026年1月3日'])test('Full date remains a single date query: '+query,()=>{assert.equal(normalizeHistoryQuery(query),'2026-01-03');assert.deepEqual(filterHistory(index,{query}).rows.map(r=>r.date),['2026-01-03']);});
test('Invalid months and dates produce no invented matches and leave records unchanged',()=>{const before=JSON.stringify(rows);for(const query of ['2026/0','2026/13','2026/2/30'])assert.deepEqual(filterHistory(index,{query}).rows,[]);assert.equal(JSON.stringify(rows),before);});
test('Comma-separated values copied from the screen match the stored value',()=>{const idx=createHistoryIndex([{date:'2026-03-03',rank:'A1',close:'13',values:[12345,23456,1234567],origin:'manual'},...rows]);
 for(const query of ['12,345','１２，３４５','12,345pt','1,234,567 A1','23456'])assert.deepEqual(filterHistory(idx,{query}).rows.map(r=>r.date),['2026-03-03'],query);
 for(const query of [',','12,345,9'])assert.deepEqual(filterHistory(idx,{query}).rows,[],query);});
test('Year-less dates match the same month and day in any year',()=>{const idx=createHistoryIndex([{date:'2025-12-03',rank:'S2',close:'22',values:[10,20,30],origin:'manual'},...rows]);
 for(const query of ['12/3','12月3日','１２／３','12/03 S2'])assert.deepEqual(filterHistory(idx,{query}).rows.map(r=>r.date),['2026-12-03','2025-12-03'],query);
 for(const query of ['13/3','12/32','0/3'])assert.equal(normalizeHistoryQuery(query),query,query);
 assert.deepEqual(filterHistory(idx,{query:'1/3'}).rows.map(r=>r.date),['2026-01-03']);});
test('K values copied from the screen match the rounded value',()=>{const idx=createHistoryIndex([{date:'2026-03-03',rank:'A1',close:'13',values:[12345,23500,1234567],origin:'manual'},...rows]);
 for(const query of ['12K','12k','24K','1,235K','１，２３５Ｋ','1235K A1'])assert.deepEqual(filterHistory(idx,{query}).rows.map(r=>r.date),['2026-03-03'],query);
 for(const query of ['13K','1,234K'])assert.deepEqual(filterHistory(idx,{query}).rows,[],query);});
