import test from 'node:test';
import assert from 'node:assert/strict';
import {pageEngine,plain,html} from './calculator-harness.mjs';
import {createAudit} from './theme-cascade.mjs';

test.afterEach(()=>global.gc?.());

// Run the shipped focus/error handlers and authored CSS cascade. Geometry
// doubles exercise keyboard decisions; native rendering and mobile keyboards
// still need browser/device verification.
const desktop={theme:'dark',accent:'standard',weight:'standard',width:1280,pointer:'fine'};
function input(p,id,value){const field=p.element(id);field.focus();field.value=value;field.dispatchEvent(new Event('input'));return field;}

test('Auxiliary menus live inside the simple menu and the duplicated detailed meter stays hidden',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false}});
  for(const id of ['copyRemaining','appliedContext'])assert.ok(p.element(id).closest('#mini'),id+' inside the simple menu');
  for(const id of ['targetStudio','borderTargets','menusToolbar'])assert.ok(p.element(id).closest('#mainSubMenus'),id+' in the auxiliary menus');
  assert.ok(html.indexOf('id="mini"')<html.indexOf('id="mainSubMenus"')&&html.indexOf('id="mainSubMenus"')<html.indexOf('<div class="wrap">'),'auxiliary menus follow the simple menu directly');
  assert.match(html,/<details class="main-meter-menu" id="fullMeterMenu" hidden aria-hidden="true">/);
  assert.equal(p.element('itemsWindow').hidden,false,'The item estimate stays visible');
  // Duplicated goal controls in the detailed goal settings are hidden in favour of the simple-menu selects.
  assert.match(html,/<div class="pickgrid" hidden>/);
  for(const id of ['targetMethod','bufferPct'])assert.match(html,new RegExp('<div hidden><label for="'+id+'">'),id);
});

for(const [id,errorId] of [['targetMini','targetMiniError'],['currentMini','currentMiniError']])test('Desktop HUD '+id+' exposes its local error without relying on border color',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false}}),field=input(p,id,'abc'),error=p.element(errorId);
  assert.equal(field.getAttribute('aria-invalid'),'true');assert.ok(field.validationMessage);
  assert.equal(error.hidden,false);assert.ok(error.textContent);
  assert.ok(field.getAttribute('aria-describedby').split(/\s+/).includes(errorId));
  const audit=createAudit({root:p.document.documentElement,nodes:p.nodes});
  for(const width of [701,1280]){
    const ctx={...desktop,width},paint=audit.computed(error,ctx);
    assert.notEqual(paint.display,'none');assert.equal(paint.visibility,'visible');
    assert.ok(audit.textContrast(error,ctx).ratio>=4.5,'The visible explanation keeps readable HUD colors');
  }
  field.value=id==='targetMini'?'500000':'123456';field.dispatchEvent(new Event('input'));
  assert.equal(field.getAttribute('aria-invalid'),'false');assert.equal(field.validationMessage,'');assert.equal(error.hidden,true);
  // 入力の確認後も、入力欄に最初から付いている説明（目標値の「ボーダー更新 5時・17時頃」など）を失わない。
  const authored=html.match(new RegExp('<input[^>]*id="'+id+'"[^>]*aria-describedby="([^"]+)"'))[1];
  assert.equal(field.getAttribute('aria-describedby'),authored);
  if(id==='targetMini')assert.ok(authored.split(/\s+/).includes('targetUpdateNote'));
});

test('HUD buffer invalid input exposes a described local error and clears it after correction',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false}}),field=input(p,'miniBuffer','51'),error=p.element('miniBufferError');
  assert.ok(error,'A local HUD buffer error exists');assert.equal(error.hidden,false);assert.match(error.textContent,/0[〜～-]50/);
  assert.equal(field.getAttribute('aria-invalid'),'true');assert.match(field.validationMessage,/0[〜～-]50/);
  assert.ok(field.getAttribute('aria-describedby').split(/\s+/).includes('miniBufferError'));
  assert.equal(p.element('quickBufferPct').getAttribute('aria-invalid'),'true');
  field.value='2.5';field.dispatchEvent(new Event('input'));
  assert.equal(field.getAttribute('aria-invalid'),'false');assert.equal(field.validationMessage,'');assert.equal(error.hidden,true);
  assert.equal(JSON.parse(p.stored.get('pococha-meter-calc-v1')).bufferPct,2.5);
});

test('HUD buffer blur retains an invalid draft and its local error while keeping the saved value',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false}}),before=JSON.parse(p.stored.get('pococha-meter-calc-v1')).bufferPct;
  const field=input(p,'miniBuffer','abc');field.blur();p.tick(1000);p.flushTimers(80);
  assert.equal(field.value,'abc');assert.equal(field.getAttribute('aria-invalid'),'true');assert.ok(field.validationMessage);
  assert.equal(p.element('miniBufferError').hidden,false);assert.ok(p.element('miniBufferError').textContent);
  assert.equal(JSON.parse(p.stored.get('pococha-meter-calc-v1')).bufferPct,before);
});

for(const id of ['targetMini','currentMini'])test('HUD '+id+' stays visible when the keyboard reduces the visual viewport',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false},matchMedia:query=>({matches:query.includes('max-width:700px')})});
  const field=p.element(id),pageScroll=[];
  let top=130;
  field.getBoundingClientRect=()=>({top,bottom:top+44,height:44});
  p.window.scrollBy=options=>{pageScroll.push(plain(options));top-=options.top;};
  p.window.innerHeight=700;
  p.window.visualViewport.height=700;
  field.focus();p.flushTimers(80);
  assert.deepEqual(pageScroll,[],'A visible field does not move when focused');

  p.window.visualViewport.height=120;p.window.visualViewport.offsetTop=24;
  p.resizeViewport();p.flushTimers(80);
  assert.deepEqual(pageScroll,[{top:38,behavior:'instant'}]);
  assert.equal(field.getBoundingClientRect().bottom,136);
  p.resizeViewport();p.flushTimers(80);
  assert.equal(pageScroll.length,1,'A repeated resize does not move a field that already fits');
  assert.equal(p.document.activeElement?.id,id);assert.equal(p.element('mini').getAttribute('aria-hidden'),'false');
});

// Escape bubbles from the focused list row through the dialog to document in a real browser.
// The harness does not bubble, so pass the same event to document unless it was stopped.
function escapeFrom(p,target,extra={}){
  let stopped=false;const event={type:'keydown',key:'Escape',isComposing:false,defaultPrevented:false,preventDefault(){this.defaultPrevented=true;},stopPropagation(){stopped=true;},...extra};
  target.dispatchEvent(event);if(!stopped)p.document.dispatchEvent(event);return event;
}
test('Escape in the custom selector closes only the list and returns focus to its select',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false}}),menu=p.element('displaySettings');menu.open=true;
  const select=p.element('backgroundColor');select.dispatchEvent({type:'keydown',key:'Enter',preventDefault(){}});
  const dialog=p.nodes.find(node=>node.id==='selectWindow');assert.equal(dialog.hidden,false);
  p.element('alwaysOnOpen').dispatchEvent(new Event('click'));assert.equal(p.element('alwaysOnOpen').getAttribute('aria-pressed'),'true');
  select.dispatchEvent({type:'keydown',key:'Enter',preventDefault(){}});assert.equal(dialog.hidden,false);
  escapeFrom(p,dialog);
  assert.equal(dialog.hidden,true);assert.equal(menu.open,true,'The display settings menu stays open');
  assert.equal(p.element('alwaysOnOpen').getAttribute('aria-pressed'),'true','Always-on mode stays on');
  assert.equal(p.document.activeElement,select);
});
test('Escape that only cancels Japanese IME conversion keeps always-on mode and header menus',()=>{
  const p=pageEngine(undefined,{navigator:{onLine:false}}),menu=p.element('displaySettings');menu.open=true;
  p.element('alwaysOnOpen').dispatchEvent(new Event('click'));
  escapeFrom(p,p.element('currentMini'),{isComposing:true});
  assert.equal(p.element('alwaysOnOpen').getAttribute('aria-pressed'),'true');assert.equal(menu.open,true);
  escapeFrom(p,p.element('currentMini'));
  assert.equal(p.element('alwaysOnOpen').getAttribute('aria-pressed'),'false');assert.equal(menu.open,false);
});

// WCAG 2.5.3（ラベルを名前に含める）：音声操作で見えている文字を言えば押せるよう、メイン画面のボタンの読み上げ名は見えている文字を含む。
test('Main screen buttons keep their visible text inside the accessible name and the undo button names the restored value',()=>{
  const p=pageEngine({target:'500000',current:'100000',deadline:'22:00'},{navigator:{onLine:false}});
  for(const id of ['restoreTargetMini','resetTargetMini','resetCurrentMini','miniUndoCurrent','miniSub1k','miniAdd1k','miniAdd10k','miniAdd100k']){
    const tag=html.match(new RegExp('<button [^>]*id="'+id+'"[^>]*>([^<]*)</button>')),visible=tag&&tag[1].trim(),name=p.element(id).getAttribute('aria-label')||visible;
    assert.ok(visible&&name.includes(visible),id+' name "'+name+'" includes "'+visible+'"');
  }
  p.element('miniAdd10k').click();
  const undo=p.element('miniUndoCurrent');
  assert.equal(undo.disabled,false);assert.equal(undo.getAttribute('aria-label'),'戻す：現在値を 100,000 ptに戻す');
  undo.onclick();
  assert.equal(undo.disabled,true);assert.match(undo.getAttribute('aria-label'),/^戻す：/);
});
