import test from 'node:test';
import assert from 'node:assert/strict';
import {engine,pageEngine,plain,html} from './calculator-harness.mjs';
// Standard rank S2; aggregation periods 前日・2日前・3日前・直近7日・直近14日.
// The harness clock is 2026-10-03 (JST), so "yesterday" is 2026-10-02.
const KEY='pococha-meter-calc-v1';
const saved=p=>JSON.parse(p.stored.get(KEY));
const days=[['2026-09-18',90],['2026-09-24',100],['2026-09-26',200],['2026-09-27',300],['2026-09-28',400],['2026-09-29',500],['2026-09-30',600],['2026-10-01',700],['2026-10-02',800],['2026-10-03',9999]];
const log=Object.fromEntries(days.map(([d,v])=>[d,{S1:[v,v+1,v+2],S2:[1,2,3]}]));
const cfg=extra=>({...plain(engine().state),seedVer:3,seedVer13:1,snapshotVersion:'2026-10-02-v3',goalDefaultsVersion:3,
  goalDefaults:{...plain(engine().state.goalDefaults),applyOnLoad:false},target:'1',current:'0',pick:0,bufferPct:0,roundUnit:1,targetMethod:'max',
  rank:'S1',log,log13:{},log24:{},provenance:{},...extra});
const page=extra=>pageEngine(cfg(extra),{navigator:{onLine:false}});
const choose=(p,id,value)=>{p.element(id).value=value;p.element(id).dispatchEvent(new Event('change'));};

test('Period choices are offered in order, shortest recent window first',()=>{
  const p=page();
  assert.deepEqual(p.element('pickPeriod').children.map(o=>o.value),['d1','d2','d3','7d','14d','30d','month','prev','3m','all']);
  const markup=html.match(/<select id="pickPeriod"[^>]*>(.*?)<\/select>/)[1];
  assert.deepEqual([...markup.matchAll(/<option value="[^"]+">([^<]+)<\/option>/g)].map(m=>m[1]),['前日','2日前','3日前','直近7日','直近14日','直近30日','当月','先月','3か月','全期間']);
});
for(const [period,max,min] of [['d1',800,800],['d2',700,700],['d3',600,600],['7d',800,200],['14d',800,100]])
  test(`${period} uses only its own days up to yesterday (today's record is excluded)`,()=>{
    const p=page();choose(p,'quickPeriod',period);assert.equal(saved(p).period,period);
    assert.equal(saved(p).target,String(max),'max');
    choose(p,'quickMethod','min');assert.equal(saved(p).target,String(min),'min');
    assert.equal(saved(p).targetOrigin.period,period);
  });
test('7-day window spans 2026-09-26..10-02 and 14-day 2026-09-19..10-02 (09-18 is outside)',()=>{
  const p=page();choose(p,'quickPeriod','7d');choose(p,'quickMethod','mean');
  assert.equal(saved(p).target,'500');                // (200+…+800)/7
  choose(p,'quickPeriod','14d');                     // 100 (09-24) joins; 90 (09-18) stays outside
  assert.equal(saved(p).target,String(Math.ceil((100+200+300+400+500+600+700+800)/8)));
});
test('A missing single day is not filled from other days',()=>{
  // Same as the existing periods (e.g. 当月 without records): no value is invented, and the target returns with a period that has records.
  const p=page({log:{...log,'2026-10-02':{S2:[1,2,3]}}});choose(p,'quickPeriod','d1');
  assert.equal(p.element('miniR').textContent,'データ無し');assert.equal(saved(p).target,'');
  choose(p,'quickPeriod','d2');assert.equal(saved(p).target,'700');
});
test('New periods survive reload and invalid periods fall back to 直近30日',()=>{
  for(const period of ['d1','d2','d3','7d','14d']){const p=page({period});assert.equal(p.element('pickPeriod').value,period);}
  const bad=page({period:'5d'});assert.equal(saved(bad).period,'30d');
});
test('New and recovered data use S2 for the standard rank',()=>{
  assert.equal(engine().state.rank,'S2');
  const fresh=pageEngine(undefined,{navigator:{onLine:false}});
  assert.equal(fresh.element('miniRank').value,'S2');
  assert.equal(saved(fresh).goalDefaults.rank,'S2');
  assert.equal(saved(fresh).goalDefaultsVersion,4);
  assert.equal(saved(page({rank:'invalid'})).rank,'S2');
});
test('Only the previous standard preset moves to S2; the current rank and saved custom presets survive',()=>{
  const old={...plain(engine().standardGoalDefaults()),rank:'S1'};
  const p=page({rank:'A2',goalDefaultsVersion:3,goalDefaults:old});
  assert.equal(saved(p).rank,'A2');
  assert.equal(saved(p).goalDefaults.rank,'S2');
  assert.equal(saved(p).goalDefaultsVersion,4);
  const custom=page({goalDefaultsVersion:3,goalDefaults:{...old,bufferPct:5}});
  assert.equal(saved(custom).goalDefaults.rank,'S1');
  assert.equal(saved(custom).goalDefaults.bufferPct,5);
  assert.equal(saved(page({goalDefaultsVersion:4,goalDefaults:old})).goalDefaults.rank,'S1');
  assert.equal(saved(page({goalDefaultsVersion:2,goalDefaults:{...old,rank:'S2'}})).goalDefaults.rank,'S2');
});
test('The calculation-methods page explains every period choice and where legacy values are excluded',async()=>{
  const {readFile}=await import('node:fs/promises');
  const methods=await readFile(new URL('../calculator/calculation-methods.html',import.meta.url),'utf8');
  const section=methods.match(/<h2>集計する記録の範囲<\/h2>(.*?)<\/section>/s)[1];
  const markup=html.match(/<select id="pickPeriod"[^>]*>(.*?)<\/select>/)[1];
  for(const [,label] of markup.matchAll(/<option value="[^"]+">([^<]+)<\/option>/g))assert.ok(section.includes(label),label);
  // Legacy values are excluded for every recent window (前日〜直近30日), kept for month-based periods.
  assert.match(section,/旧版参考値は前日〜直近30日の計算では除外し、当月・先月・3か月・全期間では含めます/);
});
test('On the 1st, 当月 has no days up to yesterday while 先月・3か月 still use last month (as the methods page explains)',async()=>{
  const {readFile}=await import('node:fs/promises');
  const methods=await readFile(new URL('../calculator/calculation-methods.html',import.meta.url),'utf8');
  assert.match(methods,/毎月1日は当月に昨日までの日がないため、当月では自動目標が未設定になります/);
  const e=engine('2026-10-01T12:00:00+09:00');
  e.state.log={'2026-09-30':{S2:[300,500,700]},'2026-10-01':{S2:[9000,9001,9002]}};e.state.provenance={};
  e.state.period='month';let stats=e.selectedStats('S2',0);
  assert.equal(stats.window.dates.length,0);assert.equal(stats.n,0);assert.equal(e.targetCalc(stats,'mean',0,1),null);
  for(const period of ['prev','3m']){e.state.period=period;stats=e.selectedStats('S2',0);assert.equal(stats.n,1,period);assert.equal(stats.mean,300,period);}
});
test('上位25％の境界値 equals the maximum for 3 days or fewer, and 1-day periods give the same value for every method (as the methods page explains)',async()=>{
  const {readFile}=await import('node:fs/promises');
  const methods=await readFile(new URL('../calculator/calculation-methods.html',import.meta.url),'utf8');
  assert.match(methods,/記録が3日以下のときは、4番目以降の順位がないため最大値と同じになります/);
  assert.match(methods,/1日分で、5つの方法はどれも同じ値になります/);
  const e=engine();e.state.provenance={};
  const values=[400,100,300,200];
  for(let n=1;n<=4;n++){
    e.state.log=Object.fromEntries(values.slice(0,n).map((v,i)=>['2026-09-'+String(20+i),{S2:[v,v+1,v+2]}]));
    e.state.period='all';const stats=e.selectedStats('S2',0);assert.equal(stats.n,n);
    if(n<=3)assert.equal(stats.p75,stats.max,'n='+n);else assert.equal(stats.p75,300);
  }
  e.state.log={'2026-10-02':{S2:[700,800,900]}};e.state.period='d1';const one=e.selectedStats('S2',0);
  for(const m of ['mean','median','p75','max','min'])assert.equal(e.targetCalc(one,m,0,1).target,700,m);
});
test('The calculation-methods examples, labels and limits match the real calculation',async()=>{
  const {readFile}=await import('node:fs/promises');
  const methods=await readFile(new URL('../calculator/calculation-methods.html',import.meta.url),'utf8');
  // Table of contents uses the same method names as the 算出方法 dropdown.
  const options=[...html.match(/<select id="targetMethod"[^>]*>(.*?)<\/select>/)[1].matchAll(/<option value="([^"]+)"[^>]*>([^<]+)<\/option>/g)].map(m=>[m[1],m[2]]);
  const nav=[...methods.match(/<nav aria-label="算出方法の目次">(.*?)<\/nav>/)[1].matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map(m=>[m[1],m[2]]);
  assert.deepEqual(nav,options);
  // Comparison table: 100・200・300・400・1,000 pt.
  const e=engine();e.state.provenance={};
  e.state.log=Object.fromEntries([100,200,300,400,1000].map((v,i)=>['2026-09-2'+i,{S2:[v,v+1,v+2]}]));
  e.state.period='all';const stats=e.selectedStats('S2',0);
  const table=Object.fromEntries([...methods.match(/<h2>5つの方法を同じ記録で比較<\/h2>(.*?)<\/section>/s)[1].matchAll(/<th scope="row">([^<]+)<\/th><td>([\d,]+) pt<\/td>/g)].map(m=>[m[1],Number(m[2].replace(/,/g,''))]));
  for(const [value,label] of options)assert.equal(e.targetCalc(stats,value,0,1).target,table[label],label);
  // 上乗せ・切り上げの例：平均400 pt → 10％上乗せ → 100 pt単位 → 500 pt。
  assert.match(methods,/平均400 pt → 10％上乗せで440 pt<br>100 pt単位で切り上げ → <strong>目標500 pt<\/strong>/);
  assert.equal(e.targetCalc(stats,'mean',10,100).target,500);
  // 端数の例：中央値（201 ＋ 400）÷ 2 ＝ 300.5 pt → 上乗せなし・1 pt単位で301 pt。
  assert.match(methods,/中央値が（201 ＋ 400）÷ 2 ＝ 300\.5 ptなら、上乗せなしでも目標301 pt/);
  e.state.log=Object.fromEntries([100,201,400,1000].map((v,i)=>['2026-09-2'+i,{S2:[v,v+1,v+2]}]));
  const even=e.selectedStats('S2',0);assert.equal(even.median,300.5);assert.equal(e.targetCalc(even,'median',0,1).target,301);
  // Over the input limit gives no candidate.
  assert.match(methods,/上乗せ・切り上げ後の値が入力上限を超える場合は、目標候補を出しません/);
  const max=Math.floor(Number.MAX_SAFE_INTEGER/25);
  e.state.log={'2026-09-20':{S2:[max,max,max]}};const big=e.selectedStats('S2',0);
  assert.equal(e.targetCalc(big,'max',0,1).target,max);assert.equal(e.targetCalc(big,'max',10,1),null);
  // 集計最終日 must be yesterday or earlier.
  assert.match(methods,/集計最終日は昨日以前の日付だけ選べ/);
  assert.match(html,/集計最終日は昨日以前の日付を選んでください。/);
});
