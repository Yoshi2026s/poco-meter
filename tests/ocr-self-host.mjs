// E帯の画像読取（tesseract.js）は外部CDNを使わず、同梱したファイルだけを使う。
// 同梱ファイルのバイト列は calculator/ocr/NOTICE.md の SHA-256 と一致すること（改ざん・取り違えの検出）。
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, mkdtemp, rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {buildPages, OCR_FILES, OCR_NOTICE_FILES} from '../scripts/build-pages.mjs';

const root = new URL('../', import.meta.url);
const sha = buf => createHash('sha256').update(buf).digest('base64');
const PINNED = {
  'tesseract.min.js': 'EP/3hIQGd1nEMCigKnLXbQuQ6xcwK7I7WKnsVBC8kos=',
  'worker.min.js': 'OGRVmQQyOcDrbbCKZQSpLc3CkiAFNfPpM5zXfERDuEI=',
  'tesseract-core-lstm.wasm.js': 'd1o1328q4QDgJglEPmvVyvzQeYPdYXVFTKSkMqdzBoc=',
  'tesseract-core-simd-lstm.wasm.js': 'nXxD+yBtyfSEdSKLRr81+Ij6nmJZ2i5n1adcdwSfLcc=',
  'jpn.traineddata.gz': 'W3ZCFWiWzNs5rqg9tiON2FyPuhTg3ZKtfbKQmL8Ofd0=',
  'eng.traineddata.gz': 'NB/3W0RDJIDPbKuWXD58I/rk3iQN+0n6lgTmAI+Vpwg=',
};

test('O01 同梱ファイルは固定したハッシュと一致し、NOTICE.md の表とも一致する', async () => {
  assert.deepEqual([...OCR_FILES].sort(), Object.keys(PINNED).sort());
  const notice = await readFile(new URL('calculator/ocr/NOTICE.md', root), 'utf8');
  for (const [name, hash] of Object.entries(PINNED)) {
    assert.equal(sha(await readFile(new URL('calculator/ocr/' + name, root))), hash, name);
    assert.ok(notice.includes(`| ${name} |`) && notice.includes(hash), 'NOTICE.md: ' + name);
  }
  // tesseract.min.js は読み込み時の SRI（sha384）でも確かめる。
  const ui = await readFile(new URL('calculator/e-border-ui.mjs', root), 'utf8');
  const sri = ui.match(/script\.integrity='(sha384-[^']+)'/)?.[1];
  assert.equal(sri, 'sha384-' + createHash('sha384').update(await readFile(new URL('calculator/ocr/tesseract.min.js', root))).digest('base64'));
});

test('O02 画面は同じサイトの ./ocr だけを使い、外部の配信元を参照しない', async () => {
  for (const file of ['calculator/e-border-ui.mjs', 'calculator/e-border-template.html', 'calculator/e-border.html', 'scripts/prepare-e-border.mjs']) {
    const text = await readFile(new URL(file, root), 'utf8');
    assert.doesNotMatch(text, /cdn\.jsdelivr\.net|tessdata\.projectnaptha\.com/, file);
  }
  const ui = await readFile(new URL('calculator/e-border-ui.mjs', root), 'utf8');
  assert.match(ui, /script\.src='\.\/ocr\/tesseract\.min\.js'/);
  assert.match(ui, /workerPath:ocrURL\('\.\/ocr\/worker\.min\.js'\),workerBlobURL:false,corePath:ocrURL\('\.\/ocr'\),langPath:ocrURL\('\.\/ocr'\)/);
  // 言語データの端末保存キーはツール専用・版つき（同じ origin の他ページや旧版のデータを使わない）
  assert.match(ui, /const OCR_CACHE_PATH='poco-meter-ocr\/tessdata-4\.0\.0_best'/);
  assert.match(ui, /langPath:ocrURL\('\.\/ocr'\),cachePath:OCR_CACHE_PATH,cacheMethod:'write'/);
  assert.match(ui, /function ocrURL\(path\)\{const base=globalThis\.location\?\.href;return base\?new URL\(path,base\)\.href:path;\}/);
});

test('O04 画面が読み込む言語データ（createWorker と reinitialize）はすべて同梱されている', async () => {
  const ui = await readFile(new URL('calculator/e-border-ui.mjs', root), 'utf8');
  const langs = new Set([...ui.matchAll(/createWorker\('([a-z_+]+)'/g), ...ui.matchAll(/reinitialize\('([a-z_+]+)'/g)].flatMap(m => m[1].split('+')));
  assert.ok(langs.has('jpn') && langs.has('eng'), [...langs].join(','));
  for (const lang of langs) assert.ok(OCR_FILES.includes(lang + '.traineddata.gz'), lang + '.traineddata.gz が同梱されていない');
});

test('O03 公開物の ocr/ は同梱ファイルとバイト単位で同じ', async () => {
  const out = await mkdtemp(join(tmpdir(), 'poco-ocr-'));
  try {
    const {files} = await buildPages({out});
    for (const name of OCR_NOTICE_FILES) assert.ok(files.includes('ocr/' + name), 'license notice ' + name);
    for (const name of OCR_FILES) {
      assert.ok(files.includes('ocr/' + name), name);
      assert.equal(sha(await readFile(join(out, 'ocr', name))), PINNED[name], 'published ' + name);
    }
  } finally { await rm(out, {recursive: true, force: true}); }
});

// NOTICE.md は公開物でこのテストの照合対象。CI の「資料だけの変更は実行しない」設定で .md が除かれ、
// NOTICE.md だけの変更で検証が動かないことがないようにする（GitHub の paths は後に一致したパターンが優先）。
test('O-CI calculator/ の .md の変更でもCIの検証が動き、資料だけの変更では動かない', async () => {
  const yml = await readFile(new URL('.github/workflows/calculator-tests.yml', root), 'utf8');
  assert.doesNotMatch(yml, /^\s*paths-ignore:/m, 'paths-ignore は否定パターンで戻せないため paths を使う');
  const lists = [...yml.matchAll(/^\s*paths:\s*\[(.*)\]\s*$/gm)].map(m => [...m[1].matchAll(/'([^']*)'/g)].map(x => x[1]));
  assert.equal(lists.length, 2, 'push と pull_request の paths');
  const re = glob => new RegExp('^' + glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\//g, '\u0001').replace(/\*\*/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\u0001/g, '(?:.*/)?').replace(/\u0000/g, '.*') + '$');
  const runs = (patterns, path) => patterns.reduce((hit, p) => p.startsWith('!') ? (re(p.slice(1)).test(path) ? false : hit) : (re(p).test(path) ? true : hit), false);
  for (const patterns of lists) {
    for (const path of ['calculator/ocr/NOTICE.md', 'calculator/index.html', 'scripts/check.sh', 'tests/ocr-self-host.mjs', 'data/borders.json', '.github/workflows/calculator-tests.yml']) assert.ok(runs(patterns, path), 'CIが動くべき: ' + path);
    for (const path of ['docs/HANDOVER.md', 'docs/fixtures/a.json', 'README.md', 'AGENTS.md']) assert.ok(!runs(patterns, path), '資料だけなら動かない: ' + path);
  }
});
