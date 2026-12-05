#!/usr/bin/env bash
# 依存が必要な追加テスト（CSS解析のvite系・Playwrightの画面系）を実行する。
# 使い方：bash scripts/test-extra.sh [出力フォルダー]
# - acorn・vite・Noto Sans JP は版を固定して、リポジトリ外の一時フォルダーへ入れる（package.json は変えない）。
# - Playwright と Chromium は既に入っているものを使う。場所は NODE_PATH（playwright を含む node_modules）と
#   POCOCHA_CHROMIUM（Chromium本体、未指定なら Playwright の既定）で指定できる。
# - mobile-usability-10000 が書き換える docs/mobile-usability-10000-result.json は終了時に元に戻す（残すときは POCOCHA_KEEP_RESULTS=1）。
# - 出力は合否のみ。全体で8分ほどかかる。
set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
tools="${POCOCHA_TEST_TOOLS:-${TMPDIR:-/tmp}/poco-meter-test-tools}"
# 既定の出力先は作業フォルダーごとに分ける（複数のworktreeで同時に実行すると比較基準 before.html などが混ざるため）
out="${1:-${TMPDIR:-/tmp}/poco-meter-test-out-$(pwd -P | cksum | cut -d' ' -f1)}"
# acorn も確かめる（check.sh や手順書の acorn 単独の入れ直しで一部だけそろった状態でも、3つとも入れ直す）
if [[ ! -d "$tools/node_modules/acorn" || ! -d "$tools/node_modules/vite" || ! -d "$tools/node_modules/@fontsource/noto-sans-jp" ]]; then
  npm install --prefix "$tools" --no-save --no-audit --no-fund \
    acorn@8.15.0 vite@8.0.16 @fontsource/noto-sans-jp@5.2.9 >/dev/null || { echo "NG: acorn・vite・Noto Sans JP を準備できません（$tools）"; exit 1; }
fi
# NODE_PATH の区切りは Node に合わせる（Windows は ; と C:… の形。: でつなぐと Git Bash で依存が見つからなくなる）
sep=$(node -p 'require("path").delimiter')
if [[ $sep == ";" ]] && command -v cygpath >/dev/null 2>&1; then tools_native=$(cygpath -w "$tools"); else tools_native=$tools; fi
export NODE_PATH="$tools_native/node_modules${NODE_PATH:+$sep$NODE_PATH}"
mkdir -p "$out"
# mobile-usability-10000 が書き換える結果ファイル（所要時間など）は、POCOCHA_KEEP_RESULTS=1 でなければ元に戻す（途中で中断したときも）
# git checkout で戻すと、実行前から手元にあった未コミットの編集まで消えるため、実行前の内容を控えて戻す
results=docs/mobile-usability-10000-result.json
cp "$results" "$out/results-before.json" 2>/dev/null || rm -f "$out/results-before.json"
restore_results() { [[ "${POCOCHA_KEEP_RESULTS:-}" == 1 ]] && return
  if [[ -f "$out/results-before.json" ]]; then cp "$out/results-before.json" "$results"; else git checkout -q -- "$results" 2>/dev/null; fi; }
trap 'restore_results; exit 130' INT TERM
failed=0
# 出力は合否だけ。失敗したテストはログ末尾を表示する（全文は $out/logs/）。
mkdir -p "$out/logs"
run() { local n; n=$(basename "$2"); local l="$out/logs/$n.log"
  if "$@" >"$l" 2>&1; then echo "ok  $2"
  else echo "NG  $2"; tail -n 20 "$l"; failed=1; fi; }
for t in compact-menus color-state-regressions custom-display hud-focus-errors native-select-contrast \
  reference-colors theme-visibility-100 theme-cascade-cached typography-balance-1000 mobile-usability-10000; do
  run node "tests/$t.mjs"
done
if node -e "require.resolve('playwright')" 2>/dev/null; then
  run node tests/hud-items-browser.cjs
  run node tests/record-display-browser.cjs
  # 比較の基準（before.html）は毎回 git HEAD から作り直す（前回の実行で残った古い基準と比べて誤って不合格にならないように）
  rm -f "$out/before.html"
  run node tests/phone-layout-browser.cjs "$out"
else
  echo "NG: playwright が見つかりません（NODE_PATH に playwright を含む node_modules を指定）"; failed=1
fi
restore_results
[[ $failed == 0 ]] && echo "全テスト合格" || echo "不合格あり（ログ：$out/logs）"
exit $failed
