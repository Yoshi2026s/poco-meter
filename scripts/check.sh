#!/usr/bin/env bash
# 統合前の標準チェック（CIの「メーター計算・ボーダー保存の検証」と同じテスト＋公開物の作成）。
# 使い方：npm run check   （出力は合否のみ。失敗したテストだけログ末尾を表示）
# - acorn は版を固定してリポジトリ外の一時フォルダーへ入れる（package.json は変えない。test-extra.sh と共用）。
# - 画面系の重いテストは含めない。UIを変えたときは別に `npm run test:extra` を実行する。
set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
tools="${POCOCHA_TEST_TOOLS:-${TMPDIR:-/tmp}/poco-meter-test-tools}"
# ログと生成物の控えは作業フォルダーごとに分ける（複数のworktreeで同時に実行すると控えが混ざり、別フォルダーの index.html 等で上書きされるため）
log="${TMPDIR:-/tmp}/poco-meter-check-$(pwd -P | cksum | cut -d' ' -f1)"
mkdir -p "$log"
if [[ ! -d "$tools/node_modules/acorn" ]]; then
  npm install --prefix "$tools" --no-save --no-audit --no-fund --ignore-scripts acorn@8.15.0 >/dev/null 2>&1 || { echo "NG: acorn を準備できません"; exit 1; }
fi
# NODE_PATH の区切りは Node に合わせる（Windows は ; と C:… の形。: でつなぐと Git Bash で依存が見つからなくなる）
sep=$(node -p 'require("path").delimiter')
if [[ $sep == ";" ]] && command -v cygpath >/dev/null 2>&1; then tools_native=$(cygpath -w "$tools"); else tools_native=$tools; fi
export NODE_PATH="$tools_native/node_modules${NODE_PATH:+$sep$NODE_PATH}"
failed=0
run() {
  local name="$1"; shift
  if "$@" >"$log/$name.log" 2>&1; then echo "ok  $name"; else echo "NG  $name"; tail -n 20 "$log/$name.log"; failed=1; fi
}
node_test=(tests/pages-borders.mjs tests/table-channel.mjs tests/pages-visitor-stats.mjs)
run pages-borders+table-channel node --test "${node_test[@]}"
single=(calculation-engine periods-default-rank items-core-input current-input-confirm current-restore hit-calendar-pick touch-select-native security-management history-card-copy ocr-self-host public-safety e-border-csp-publish subpage-ogp pages-goatcounter-notice event-link-url collect-events-hosts border-user-agent e-border-disclaimer border-write-auth history-search event-calendar e-rank-dedupe meter-sources always-on-forecast forecast-log e-csv-line-numbers)
for t in "${single[@]}"; do run "$t" node "tests/$t.mjs"; done
# 「CIと同じテスト」がずれていないか（CIにだけ足したテストを手元で見逃す・手元だけ足してCIで動かないのを防ぐ）
ci_yml=.github/workflows/calculator-tests.yml
if [[ -f $ci_yml ]]; then
  ci_list=$(grep -v '^[[:space:]]*#' "$ci_yml" | grep -oE 'tests/[A-Za-z0-9._-]+\.mjs' | sort -u)
  local_list=$( { printf '%s\n' "${node_test[@]}"; printf 'tests/%s.mjs\n' "${single[@]}"; } | sort -u)
  if [[ "$ci_list" == "$local_list" ]]; then echo "ok  ci-test-list"
  else echo "NG  ci-test-list（check.sh と $ci_yml の実行テストが不一致。< CIだけ / > check.shだけ）"; diff <(echo "$ci_list") <(echo "$local_list") | grep '^[<>]'; failed=1; fi
else echo "NG  ci-test-list（$ci_yml がありません）"; failed=1; fi
run pages-build node scripts/build-pages.mjs --out="$log/_site"
run gate-pages node scripts/gate-pages.mjs "$log/_site"
run gate-worker node --check "$log/_site/meter-sw.js"
# 公開物は作れるかの確認だけに使う。一時フォルダーに毎回約40MB残さないよう消す（ログは残す）
rm -rf "$log/_site"
# 生成物（過去ボーダー・E帯・メーター画面に書き写したイベント読み取り部品）が元ファイルと一致するか。不一致なら元に戻して知らせる。
gen=(calculator/border-history.html calculator/e-border.html calculator/index.html)
for f in "${gen[@]}"; do cp "$f" "$log/$(basename "$f").bak"; done
# 途中で中断（Ctrl+C など）しても生成物を控えから戻す
trap 'for f in "${gen[@]}"; do cp "$log/$(basename "$f").bak" "$f"; done; exit 130' INT TERM
if node scripts/prepare-event-parse.mjs >"$log/prepare.log" 2>&1 && node scripts/prepare-event-calendar.mjs >>"$log/prepare.log" 2>&1 && node scripts/prepare-e-border.mjs >>"$log/prepare.log" 2>&1 && node scripts/prepare-history-page.mjs >>"$log/prepare.log" 2>&1; then
  stale=0
  for f in "${gen[@]}"; do cmp -s "$f" "$log/$(basename "$f").bak" || stale=1; cp "$log/$(basename "$f").bak" "$f"; done
  if [[ $stale == 0 ]]; then echo "ok  generated-pages"; else echo "NG  generated-pages（テンプレート等の変更が生成物に未反映。npm run pages:prepare の結果をコミット）"; failed=1; fi
else
  for f in "${gen[@]}"; do cp "$log/$(basename "$f").bak" "$f"; done
  echo "NG  generated-pages"; tail -n 20 "$log/prepare.log"; failed=1
fi
trap - INT TERM
# 戻し終えた控えは消す（約2MB。作業フォルダーごとに残り続けるため）
for f in "${gen[@]}"; do rm -f "$log/$(basename "$f").bak"; done
# ツール本体を変えたのに版が同じなら知らせる（既定ブランチとの差分で判定）
base=$(git merge-base HEAD 'origin/(root)' 2>/dev/null || true)
if [[ -n "$base" ]] && [[ -n "$(git diff --name-only "$base" -- calculator/)" ]] && ! git diff "$base" -- scripts/build-pages.mjs | grep -q '^+export const PAGES_VERSION'; then
  echo "注意 calculator/ を変更していますが PAGES_VERSION が同じです（npm run version:bump）"
fi
# 未コミットの変更に加え、このブランチでコミット済みの変更（既定ブランチとの差分）も見る
if [[ -n "$(git diff --name-only -- data/borders.json; git diff --cached --name-only -- data/borders.json; if [[ -n "$base" ]]; then git diff --name-only "$base" HEAD -- data/borders.json; fi)" ]]; then
  echo "注意 data/borders.json が変更されています（自動更新専用。意図した変更か確認）"
fi
[[ $failed == 0 ]] && echo "全チェック合格" || echo "不合格あり（ログ：$log）"
exit $failed
