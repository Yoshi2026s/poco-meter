import assert from 'node:assert/strict';
import {engine} from './calculator-harness.mjs';
const e=engine();let count=0;
for(let n=1;n<=250000;n++){
 for(const input of [String(n),n.toLocaleString('en-US'),(n/1000).toFixed(3)+'K',(n/10000).toFixed(4)+'万']){assert.equal(e.readNumber(input),n,input);count++;}
}
// 日本語キーボードの読点区切り・ハイフン類の負数・「億」の案内
assert.equal(e.readNumber('12、500'),12500);assert.equal(e.readNumber('１、２００万'),12000000);assert.equal(e.readNumber('12､500'),12500);assert.equal(e.readNumber('1、2345'),null);
assert.match(e.pointInputError('‐100','current'),/マイナスの値は入力できません/);assert.match(e.pointInputError('﹣1.5万','target'),/マイナスの値は入力できません。1以上/);
assert.equal(e.readNumber('1.5億'),null);assert.match(e.pointInputError('1.5億','target'),/「億」は読み取れません。「1\.5億」は「15000万」/);
console.log(JSON.stringify({status:'passed',assertions:count,scope:'Integer point parsing, comma grouping, K and 万 conversions. Not one million browser sessions or fixes.'}));
