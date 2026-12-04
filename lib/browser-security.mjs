import {createHash} from 'node:crypto';
export function scriptSources(html) {
  const hashes=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].filter(match=>match[1].trim()).map(match=>"'sha256-"+createHash('sha256').update(match[1]).digest('base64')+"'");
  return [...new Set(hashes)].join(' ');
}
// 封印時に元のページから残す送信元は許可リスト方式：'self'・'wasm-unsafe-eval'・https の個別ホスト（ワイルドカード・ポートなし）だけ。
// 古いハッシュ・nonce（作り直す）、インライン全許可・eval 系、*・*.example.com・https://*・http:・//host・スキーム全許可などはすべて捨てる。
const KEPT_SCRIPT_SOURCE=/^(?:'self'|'wasm-unsafe-eval'|https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[a-z0-9._~\/-]*)?)$/i;
const CSP_META=/(<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content=")([^"]*)(")/i;
// script-src が最後の指令（末尾に ; が無い）でも作り直す。CSP の meta があればその中だけを書き換え、本文中の文字列には触れない。
const SCRIPT_DIRECTIVE=/(^|;)(\s*)script-src\s+([^;"]*?)(\s*)(?=;|"|$)/i;
export function sealCalculatorHTML(html) {
  const seal=text=>text.replace(SCRIPT_DIRECTIVE,(_,sep,space,declared,tail)=>{
    const kept=declared.trim().split(/\s+/).filter(token=>KEPT_SCRIPT_SOURCE.test(token));
    return sep+space+"script-src "+[scriptSources(html),...new Set(kept)].filter(Boolean).join(' ')+tail;
  });
  if (CSP_META.test(html)) return html.replace(CSP_META,(_,open,policy,close)=>open+seal(policy)+close);
  return html.replace(/script-src\s+([^;"]+);/,match=>seal(match));
}
export function pagePolicy(html,admin=false) {
  const declared=html.match(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="([^"]+)"/i)?.[1];
  const base=declared||`default-src 'none'; script-src 'self' ${scriptSources(html)}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'`;
  return base+`; frame-ancestors ${admin?"'none'":"'self' https://chatgpt.com"}`;
}
