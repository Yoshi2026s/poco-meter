import test from 'node:test';
import assert from 'node:assert/strict';
import {engine,pageEngine,plain} from './calculator-harness.mjs';

const KEY='pococha-meter-calc-v1',e=engine();
const original=()=>({...plain(e.state),seedVer:3,seedVer13:1,snapshotVersion:'2026-10-02-v3',
  goalDefaultsVersion:1,target:'2000',current:'500',coreCount:'12',pick:'',log:{'2025-02-01':{S2:[110,220,330],D1:[11,22,33]}},log13:{},log24:{},
  provenancePacked:{version:1,pool:[{origin:'manual',source:'personal',checkedAt:''}],refs:{'22':{'2025-02-01':{D1:0,S2:99}}}}});

for(const [name,mutate] of [
  ['missing reference',()=>{}],
  ['empty pool',s=>{s.provenancePacked.pool=[];}],
  ['wrong version',s=>{s.provenancePacked.version=2;}],
  ['invalid pool',s=>{s.provenancePacked.pool=[null];}],
  ['invalid refs',s=>{s.provenancePacked.refs=null;}],
  ['invalid cutoff',s=>{s.provenancePacked.refs.bad={};}],
  ['invalid date',s=>{s.provenancePacked.refs['22'].bad={S2:0};}],
  ['invalid rank',s=>{s.provenancePacked.refs['22']['2025-02-01'].Unknown=0;}],
])test('Startup retains valid personal data with '+name,()=>{
  const s=original();mutate(s);const raw=JSON.stringify(s),p=pageEngine(s,{navigator:{onLine:false}});
  const actual=plain(e.unpackStoredState(JSON.parse(p.stored.get(KEY))));
  assert.equal(actual.target,'2000');assert.equal(actual.current,'500');assert.equal(actual.coreCount,'0');
  assert.deepEqual(actual.log['2025-02-01'].S2,[110,220,330]);assert.deepEqual(actual.log['2025-02-01'].D1,[11,22,33]);
  assert.equal(p.stored.get(KEY+'-recovery'),raw,'Untouched raw data remains recoverable');
  assert.match(p.element('storageStatus').textContent,/有効な記録/);
  assert.equal(actual.provenance['22']['2025-02-01'].S2.origin,'saved','Recovered values stay locally saved, never fabricated as verified source data');
  assert.throws(()=>e.unpackStoredState(s),'Explicit compact decode stays strict');
});

test('Recovery retains valid provenance and drops only corrupt records',()=>{
  const s=original();s.log['2025-02-02']={S2:[330,220,110]};
  const p=pageEngine(s,{navigator:{onLine:false}}),actual=plain(e.unpackStoredState(JSON.parse(p.stored.get(KEY))));
  assert.deepEqual(actual.provenance['22']['2025-02-01'].D1,{origin:'manual',source:'personal',checkedAt:''});
  assert.equal(actual.log['2025-02-02'],undefined);assert.deepEqual(actual.log['2025-02-01'].S2,[110,220,330]);
});

test('Phone opening keeps requested defaults while retaining recovered personal records',()=>{
  const s=original(),p=pageEngine(s,{navigator:{onLine:false},matchMedia:q=>({matches:q==='(max-width:700px)',addEventListener(){},addListener(){}})});
  const actual=plain(e.unpackStoredState(JSON.parse(p.stored.get(KEY))));
  assert.equal(actual.current,'0');assert.deepEqual(actual.log['2025-02-01'].S2,[110,220,330]);
  assert.equal(p.stored.get(KEY+'-recovery'),JSON.stringify(s));
});

test('A save that succeeds after a failed save replaces the failure notice with the load warning',()=>{
  const s=original();s.provenancePacked.pool=[];
  const map=new Map([[KEY,JSON.stringify(s)]]);let fail=true;
  const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(fail&&k===KEY)throw new Error('QuotaExceededError');map.set(k,v);}};
  const p=pageEngine(undefined,{navigator:{onLine:false},localStorage:storage});
  assert.match(p.element('storageStatus').textContent,/自動保存できません/);
  fail=false;p.element('currentTop').value='600';p.element('currentTop').dispatchEvent(new Event('input'));p.dispatchWindow('pagehide');
  assert.equal(plain(e.unpackStoredState(JSON.parse(map.get(KEY)))).current,'600');
  assert.equal(p.element('storageStatus').hidden,false);
  assert.match(p.element('storageStatus').textContent,/有効な記録/,'Stale save-failure notice must not remain after saving succeeds');
});

test('An empty stored value is not mistaken for a change made in another screen',()=>{
  const map=new Map([[KEY,'']]);
  const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
  const p=pageEngine(undefined,{navigator:{onLine:false},localStorage:storage});
  p.element('currentTop').value='700';p.element('currentTop').dispatchEvent(new Event('input'));p.dispatchWindow('pagehide');
  assert.equal(plain(e.unpackStoredState(JSON.parse(map.get(KEY)))).current,'700');
  assert.doesNotMatch(p.element('storageStatus').textContent,/別の画面/);
});

test('When the recovery copy cannot be kept, the load warning asks to export it before closing',()=>{
  const s=original();s.provenancePacked.pool=[];
  const map=new Map([[KEY,JSON.stringify(s)]]);
  const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(k===KEY+'-recovery')throw new Error('QuotaExceededError');map.set(k,v);},removeItem:k=>map.delete(k)};
  const p=pageEngine(undefined,{navigator:{onLine:false},localStorage:storage});
  assert.equal(map.has(KEY+'-recovery'),false);
  assert.match(p.element('storageStatus').textContent,/有効な記録/);
  assert.match(p.element('storageStatus').textContent,/修復前の保存データ（復旧用）/);
});

test('A stored source entry that cannot be read is reported and the original data is kept',()=>{
  const s=original();s.provenancePacked.pool=[{origin:'manual',source:'personal',checkedAt:''},{origin:'unknown-origin',source:'x',checkedAt:''}];
  s.provenancePacked.refs['22']['2025-02-01']={D1:0,S2:1};
  const raw=JSON.stringify(s),p=pageEngine(s,{navigator:{onLine:false}});
  const actual=plain(e.unpackStoredState(JSON.parse(p.stored.get(KEY))));
  assert.deepEqual(actual.provenance['22']['2025-02-01'].D1,{origin:'manual',source:'personal',checkedAt:''});
  assert.deepEqual(actual.log['2025-02-01'].S2,[110,220,330]);
  assert.equal(p.stored.get(KEY+'-recovery'),raw,'The unreadable source entry stays recoverable');
  assert.match(p.element('storageStatus').textContent,/有効な記録/);
});

test('Valid saved data opens without a repair notice or recovery copy',()=>{
  const s=original();s.provenancePacked.refs['22']['2025-02-01']={D1:0,S2:0};
  const p=pageEngine(s,{navigator:{onLine:false}});
  assert.equal(p.stored.has(KEY+'-recovery'),false);
  assert.doesNotMatch(p.element('storageStatus').textContent||'',/有効な記録/);
});

test('Unreadable saved data is not described as partly loaded, and the raw text stays recoverable',()=>{
  for(const raw of ['{"target":"2000",','[1,2]','"text"']){
    const map=new Map([[KEY,raw]]);
    const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
    const p=pageEngine(undefined,{navigator:{onLine:false},localStorage:storage});
    assert.equal(map.get(KEY+'-recovery'),raw);
    assert.match(p.element('storageStatus').textContent,/読み取れなかったため、初期状態で開きました/);
    assert.doesNotMatch(p.element('storageStatus').textContent,/有効な記録だけ/);
  }
});

test('A non-numeric seed version does not silently skip the bundled known records',()=>{
  const base=pageEngine({},{navigator:{onLine:false}}),expected=plain(e.unpackStoredState(JSON.parse(base.stored.get(KEY))));
  const p=pageEngine({seedVer:'x',seedVer13:'x'},{navigator:{onLine:false}}),actual=plain(e.unpackStoredState(JSON.parse(p.stored.get(KEY))));
  assert.deepEqual(Object.keys(actual.log).sort(),Object.keys(expected.log).sort());
  assert.deepEqual(Object.keys(actual.log13).sort(),Object.keys(expected.log13).sort());
  assert.deepEqual(Object.keys(actual.log24).sort(),Object.keys(expected.log24).sort());
  assert.equal(actual.seedVer,3);assert.equal(actual.seedVer13,1);
});

test('Unpacked provenance without checkedAt opens without a repair notice',()=>{
  const s=original();delete s.provenancePacked;s.provenance={'22':{'2025-02-01':{S2:{origin:'remote',source:'https://one-carat.com/'},D1:{origin:'manual',source:'personal'}}}};
  const p=pageEngine(s,{navigator:{onLine:false}});
  assert.doesNotMatch(p.element('storageStatus').textContent||'',/有効な記録/);
  const broken=original();delete broken.provenancePacked;broken.provenance={'22':{'2025-02-01':{S2:{origin:'remote'},D1:{origin:'unknown'}}}};
  assert.match(pageEngine(broken,{navigator:{onLine:false}}).element('storageStatus').textContent,/有効な記録/,'A dropped source entry is still reported');
  const long=original();delete long.provenancePacked;long.provenance={'22':{'2025-02-01':{S2:{origin:'remote',source:'https://one-carat.com/'+'a'.repeat(400)}}}};
  const raw=JSON.stringify(long),q=pageEngine(long,{navigator:{onLine:false}});
  assert.match(q.element('storageStatus').textContent,/有効な記録/,'A shortened source URL is reported');
  assert.equal(q.stored.get(KEY+'-recovery'),raw,'The full source URL stays recoverable');
});
