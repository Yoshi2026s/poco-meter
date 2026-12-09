// メーター予想の情報源（イベント収集・補正値の集計）の最小テスト。ネットワーク不要。
import assert from 'node:assert/strict';
import {findPeriods, findRanks, classify, pickLabel, articleText, toEvent, SOURCES, tidyLabel, titleNameOf, newsItems, eventFrom, readPasted} from '../automation/collect-events.mjs';
import {snsText, snsEvent, snsLines, snsLineEvent, snsDayItems, rankText} from '../calculator/event-parse.mjs';
import {readFileSync} from 'node:fs';
import {eventParseBlock, injectEventParse} from '../scripts/prepare-event-parse.mjs';
import {paydayOf, calendarTags, buildFactors} from '../automation/build-meter-factors.mjs';

// 期間：年あり・年なし・同日の時刻範囲・「より開催」・エントリ期間の区別
{
  const p = findPeriods('📅 開催期間：2026年10月9日(金) 12:00 〜 2026年10月13日(火) 23:59\n🏃 エントリ期間：2026年9月28日(月) 16:00 〜 2026年10月3日(土) 1:59', '2026-10-01T00:00:00+09:00');
  assert.deepEqual(p.map(x => [x.start, x.end, x.isEntry]), [['2026-10-09', '2026-10-13', false], ['2026-09-28', '2026-10-03', true]]);
  assert.equal(p[0].startTime, '12:00'); assert.equal(p[0].endTime, '23:59'); assert.equal(p[0].labeled, true);
  const q = findPeriods('👑 プレミアリーグ（S6〜B1）：2026年10月19日(月) 0:00 〜 23:59', '2026-10-01');
  assert.deepEqual([q[0].start, q[0].end], ['2026-10-19', '2026-10-19']);
  assert.ok(q[0].ranks.includes('S6') && q[0].ranks.includes('B1') && !q[0].ranks.includes('C3'));
  const r = findPeriods('2026年11月13日（金）より開催される「3色対抗 世代ウォーズ」。', '2026-11-10');
  assert.deepEqual([r[0].start, r[0].end], ['2026-11-13', null]);
  const y = findPeriods('開催期間：12/28(月)〜1/3(日)', '2026-12-01');
  assert.deepEqual([y[0].start, y[0].end], ['2026-12-28', '2027-01-03']);
  const yj = findPeriods('開催期間：12/28(月)〜1/3(日)\n開催期間：1/8〜1/12', '2027-01-02');
  assert.deepEqual(yj.map(p => [p.start, p.end]), [['2026-12-28', '2027-01-03'], ['2027-01-08', '2027-01-12']], '年明けに更新された記事の年末の期間を前年にする');
  const ka = (s, pub = '2026-10-01') => findPeriods(s, pub).map(p => [p.start, p.startTime, p.end, p.endTime]);
  const want = [['2026-10-09', '12:00', '2026-10-13', '23:59']];
  assert.deepEqual(ka('開催期間：10月9日(金)12:00から10月13日(火)23:59まで'), want, '「から〜まで」の期間を読む');
  assert.deepEqual(ka('開催期間：10月9日12時〜10月13日23時59分'), want, '「12時」「23時59分」の時刻を読む');
  assert.deepEqual(ka('開催期間：10月9日 12:00—10月13日 23:59'), want, '全角ダッシュの区切りを読む');
  assert.deepEqual(ka('10月9日(金)21時半から開催'), [['2026-10-09', '21:30', null, null]]);
  assert.deepEqual(ka('開催期間：10月9日 12:00〜3時間限定'), [], '「3時間」を時刻にしない');
  assert.deepEqual(ka('開催期間：10月9日 22:00〜02:00'), [['2026-10-09', '22:00', '2026-10-10', '02:00']], '日付を省いた深夜またぎは翌日に終わる');
  assert.deepEqual(ka('開催期間：10月31日 21時〜2時'), [['2026-10-31', '21:00', '2026-11-01', '2:00']], '月末の深夜またぎは翌月1日に終わる');
  assert.deepEqual(ka('開催期間：10月9日 21:00〜25:00'), [['2026-10-09', '21:00', '2026-10-09', '25:00']], 'Pocochaの「25:00」表記は同日のまま');
  assert.deepEqual(ka('開催期間：10月9日 25:70〜10月13日 23:59'), [], '「25:70」など有り得ない時分は期間にしない');
  assert.deepEqual(ka('開催期間：10月9日 12:00〜10月13日 23:60'), [], '終了の分が60以上なら期間にしない');
  assert.deepEqual(ka('開催期間：10月9日 30:00〜10月13日 23:59'), [], '30時以上は時刻にしない');
  const kinds = s => findPeriods(s, '2026-10-01').map(p => p.kind);
  assert.deepEqual(kinds('10月9日 23:00〜00:30'), kinds('10月9日 23:00〜24:30'), '深夜をまたぐ短い枠も同日表記と同じ扱い');
  assert.deepEqual(kinds('10月9日 23:00〜00:30'), ['slot']);
  assert.doesNotMatch(readFileSync(new URL('../calculator/event-parse.mjs', import.meta.url), 'utf8'), /\(\?<[=!]/, '後読みは Safari 16.3 以前で画面全体の構文エラーになるので使わない');
  const after = findPeriods('10月9日から10月13日までが応募受付期間です', '2026-10-01');
  assert.deepEqual(after.map(p => [p.start, p.end, p.isEntry, p.kind]), [['2026-10-09', '2026-10-13', true, 'entry']], '期間の後ろに「応募受付」とあれば開催期間にしない');
  assert.equal(findPeriods('10月9日から10月13日まで開催', '2026-10-01')[0].isEntry, false);
}
// ランク：範囲・E帯を端にした範囲・「Aランク」・全ランク
assert.deepEqual(findRanks('C3〜E1'), ['D1', 'D2', 'D3', 'C1', 'C2', 'C3']);
assert.deepEqual(findRanks('対象：Aランク'), ['A1', 'A2', 'A3']);
assert.deepEqual(findRanks('対象：A1ランク〜S1ランク'), ['A1', 'A2', 'A3', 'S1'], '「ランク」付きの端どうしの範囲');
assert.equal(findRanks('全ランク対象').length, 18);
assert.equal(classify('POCO LAND 2026 開催', ''), 'big');
assert.equal(classify('夏の熱狂をふたたび。「Pococha甲子園 2026」 開催決定！', ''), 'big');
assert.notEqual(classify('【ポコガチャ1周年企画】オリジナルきせかえアイテムコンテスト', ''), 'big');
assert.notEqual(classify('リアル花火大会を配信画面で楽しもう', ''), 'big');
assert.equal(classify('【全ミッション一覧】 10月差し入れお届けミッション', ''), 'mission');

// 給料日：土日祝なら前の営業日（2026-01-10 は土曜 → 1/9 金、2026-05-05 は祝日だが 5日払いは対象外）
assert.equal(paydayOf(2026, 1, 10), '2026-01-09');
assert.equal(paydayOf(2026, 10, 25), '2026-10-23'); // 25日が日曜
assert.equal(paydayOf(2026, 11, 20), '2026-11-20'); // 金曜
assert.ok(calendarTags('2026-10-23').includes('payday25-actual'));
assert.ok(calendarTags('2026-10-24').includes('payday25-next'));
assert.ok(calendarTags('2026-10-25').includes('payday25'));
// 予想データは45日先まで作るため、翌年の祝日も入っていること（2027年の建国記念の日・春分の日の振替休日）
assert.ok(calendarTags('2027-02-11').includes('holiday'));
assert.ok(calendarTags('2027-03-22').includes('holiday'));
assert.equal(paydayOf(2027, 9, 20), '2027-09-17'); // 20日が敬老の日（月）

// 集計：曜日で値が違う合成データで、曜日の補正の向きが合うこと。欠損（0）は使わないこと。
{
  const records = [];
  for (let t = Date.parse('2025-01-01'); t <= Date.parse('2025-06-30'); t += 864e5) {
    const d = new Date(t).toISOString().slice(0, 10), w = new Date(t).getUTCDay();
    const base = w === 6 ? 110 : 100;
    records.push({date: d, close: '24', ranks: {A1: [base * 1000, base * 2000, base * 3000], B1: [0, 0, 0]}});
  }
  const f = buildFactors({records}, null);
  assert.ok(f.weekday['24']['土'].pct > 5, '土曜が高い');
  assert.equal(f.weekday['24']['水'].pct, 0, '平日は普段どおり（中央値なので土曜の影響を受けない）');
  assert.equal(f.weekdayByRank['24'].B1['土'].n, 0, '0は欠損扱い');
  assert.equal(f.calendar['24'].christmas.status, 'insufficient');
}
// イベント名の決め方：『』「」の名前 → 短い前置き → 直前の見出し。文の切れ端は名前にしない。
assert.equal(pickLabel('「Pococha Halloween Party」開催期間：', null), 'Pococha Halloween Party');
assert.equal(pickLabel('👑 プレミアリーグ（S6〜B1）：', null), 'プレミアリーグ（S6〜B1）');
assert.equal(pickLabel('開催期間：', 'POCO LAND 10周年祭'), 'POCO LAND 10周年祭 開催期間');
assert.equal(pickLabel('こんにちは、Pococha運営です！', '世代ウォーズ'), '世代ウォーズ');
assert.equal(pickLabel('本記事では、', null), null);
assert.equal(pickLabel('※', '夏祭り'), '夏祭り');
// 本文の区画だけを読み、見出しは「## 」付きの行になる
{
  const html = '<nav>メインコンテンツへスキップ 1/1〜1/2</nav><div class="note-common-styles__textnote-body isolate"><h2>冬祭り</h2><p>開催期間：2026年12月1日(火) 12:00 〜 2026年12月3日(木) 23:59</p><div><p>12/2(水) 20:30〜21:00 出演</p></div><p>使用期限：2026年12月1日 〜 2026年12月31日</p><p>開催期間：2026年12月1日(火) 12:00 〜 2026年12月3日(木) 23:59</p></div><footer>x</footer>';
  const text = articleText(html);
  assert.ok(!text.includes('メインコンテンツ') && text.includes('## 冬祭り'));
  const p = findPeriods(text, '2026-11-20');
  const ev = p.filter(x => !x.isEntry);
  assert.equal(ev.length, 1, '重複はまとめ、配信枠・使用期限は除く');
  assert.equal(ev[0].label, '冬祭り 開催期間');
  assert.deepEqual(p.filter(x => x.isEntry).map(x => x.kind).sort(), ['other', 'slot']);
  const e = toEvent(SOURCES[0], 'https://report.pococha.com/n/x', '<meta property="og:title" content="【ボイスライバー限定】冬祭り"><script>"datePublished":"2026-11-20T00:00:00+09:00"</script>' + html);
  assert.equal(e.periods.length, 1); assert.equal(e.excluded, 2); assert.deepEqual(e.audience, ['ボイス']);
}
// 名前の整え方：見出しの決まり文句（概要・ルール/詳細・〜について・末尾の開催期間）を外し、決まり文句だけなら記事タイトルの名前
assert.equal(tidyLabel('つなごうPocochaの輪！ポコキャラバン10周年祭 開催期間', 'x'), 'つなごうPocochaの輪！ポコキャラバン10周年祭');
assert.equal(tidyLabel('イベント概要 イベント期間', 'トーク番組出演権'), 'トーク番組出演権');
assert.equal(tidyLabel('ルール/詳細 イベント期間', '始球式'), '始球式');
assert.equal(tidyLabel('この記事でご紹介する内容', 'アイドル応援ミッション'), 'アイドル応援ミッション');
assert.equal(tidyLabel('“チーム対抗”ポコチャバトルについて', 'x'), '“チーム対抗”ポコチャバトル');
assert.equal(tidyLabel('「JOYSOUND認定 歌うまライバー決定戦！2026 Autumn」採点対象楽', 'x'), 'JOYSOUND認定 歌うまライバー決定戦！2026 Autumn');
assert.equal(tidyLabel('5月実施予定！Pococha内イベント「ミューズ プレオーディション」の概要 イベント期間', 'x'), 'ミューズ プレオーディション');
assert.equal(tidyLabel('ついに本戦！「ar30周年企画 年間出演モデルオーディション', 'x'), 'ついに本戦！ ar30周年企画 年間出演モデルオーディション', '閉じていない括弧は記号だけ外す');
assert.equal(tidyLabel('新人戦 予選期間', 'x'), '新人戦 予選期間', '段階名は残す');
assert.equal(tidyLabel('投票期間', 'きせかえコンテスト'), 'きせかえコンテスト', '期間の呼び名だけの名前は記事タイトルの名前に');
assert.equal(tidyLabel('', 'タイトル名'), 'タイトル名');
// 記事タイトルの名前：『』「」の名前を優先、日付・お知らせの【】や「のご紹介」を外す、内容のある【】は残す
assert.equal(titleNameOf('Pococha 年末の一大イベント「POCO LAND 10周年祭」開催決定！〜10年分の、いつもに拍手を〜'), 'POCO LAND 10周年祭');
assert.equal(titleNameOf('【9/16〜9/29】ファミリーみんなで新しいなかまを迎えよう！最大30,000コイン山分け 友達招待キャンペーン'), 'ファミリーみんなで新しいなかまを迎えよう！最大30,000コイン山分け 友達招待キャンペーン');
assert.equal(titleNameOf('【IDOL RISING】 アイドル応援ミッションのご紹介！'), '【IDOL RISING】 アイドル応援ミッション');
assert.equal(titleNameOf('【Music Pococha LIVE!!🎤 -福岡クリスマスアドベント 2026- 開催🌲✨】'), 'Music Pococha LIVE!! -福岡クリスマスアドベント 2026');
assert.equal(titleNameOf('「ヒーロー戦隊」アイテム登場!'), 'ヒーロー戦隊');
// 公式サイトの「お知らせ」：一覧ページの埋め込みデータから記事を取り出し、本文から期間（同じ日の時刻つき＝半日も）を読む
{
  const news = {props: {pageProps: {totalPageCount: 27, newsList: [
    {id: 'abc', title: '半日イベント開催', publishedAt: '2026-11-10T00:00:00Z', revisedAt: '2026-11-11T00:00:00Z', body: '<h3>■概要</h3><ul><li>開催期間：2026年11月20日（金）12:00〜23:59</li><li>対象：S1〜S6</li></ul>'},
    {id: 'def', title: 'お知らせ', publishedAt: '2026-11-01T00:00:00Z', body: '<p>アプリを更新しました。</p>'}]}}};
  const html = '<html><script id="__NEXT_DATA__" type="application/json">' + JSON.stringify(news) + '</script></html>';
  const r = newsItems(html);
  assert.equal(r.pages, 27); assert.equal(r.items.length, 2);
  assert.equal(r.items[0].modified, '2026-11-11T00:00:00Z', '更新日は revisedAt');
  const site = SOURCES.find(x => x.id === 'pococha-official-site');
  assert.ok(site && site.news && site.checked.terms.includes('第10条'), '取得元：公式サイトのお知らせ（規約の確認つき）');
  const ev = eventFrom(site, 'https://www.pococha.com/ja/news/abc', r.items[0], articleText(r.items[0].body));
  assert.deepEqual(ev.periods.map(p => [p.start, p.startTime, p.end, p.endTime]), [['2026-11-20', '12:00', '2026-11-20', '23:59']], '同じ日の12時間（半日）は配信枠として除外しない');
  assert.equal(ev.sourceId, 'pococha-official-site');
  assert.ok(ev.ranks.includes('S1') && ev.ranks.includes('S6'));
  assert.deepEqual(newsItems('<html></html>'), {items: [], pages: 0});
}
// 公式X・インスタの告知（貼り付け）：相対的な日付・「21時」・3時間の開催も読み、共有用の1行にして読み戻せる
{
  assert.equal(snsText('本日21時〜24時', '2026-11-14'), '2026年11月14日 21:00〜24:00');
  assert.equal(snsText('明日12時半スタート', '2026-12-31'), '2027年1月1日 12:30より開始');
  assert.equal(snsText('3時間限定', '2026-12-04'), '3時間限定', '「3時間」は時刻にしない');
  const hoursPost = snsEvent('本日21時から3時間限定ランキング開催！', {posted: '2026-12-04'});
  assert.ok(!hoursPost.periods.some(p => p.endTime === '3:00'), '「21時から3時間」を21:00〜3:00と読まない');
  assert.equal(snsEvent('3時間限定ランキング\n本日21時〜24時', {posted: '2026-12-04'}).title, 'ランキング', '名前に「間」を残さない');
  assert.deepEqual(findPeriods('開催期間：2月30日〜3月2日\n開催期間：2月3日〜3月0日\n開催期間：4月3日〜0月2日', '2026-02-01T00:00:00Z'), [], '暦に無い日は期間にしない');
  const span = text => findPeriods(text, '2026-10-01').map(p => [p.start, p.startTime, p.end, p.endTime]);
  assert.deepEqual(span('開催期間：2026/10/9(金)12:00〜2026/10/13(火)23:59'), [['2026-10-09', '12:00', '2026-10-13', '23:59']], '年付きのスラッシュ日付も読む');
  assert.deepEqual(span('開催期間：2026/12/28〜2027/1/3'), [['2026-12-28', null, '2027-01-03', null]]);
  assert.deepEqual(span('開催期間：2026年10月9日(金)〜13日(火) 23:59'), [['2026-10-09', null, '2026-10-13', '23:59']], '終わりが日だけの期間も読む');
  assert.deepEqual(span('開催期間：10月30日〜2日'), [['2026-10-30', null, '2026-11-02', null]], '日が戻るときは翌月');
  assert.deepEqual(span('開催期間：2月27日〜30日'), [], '暦に無い終わりの日は期間にしない');
  const post = '＼本日開催／\n夜の部ランキングイベント🌙\n本日21時〜24時の3時間限定！\n対象：S1〜S6ランク\n#ポコチャ\nhttps://x.com/pococha_jp/status/123';
  const ev = snsEvent(post, {posted: '2026-11-14', url: 'https://x.com/pococha_jp/status/123'});
  assert.equal(ev.title, '夜の部ランキングイベント', '飾りの行・ハッシュタグ・URLは名前にしない');
  assert.deepEqual(ev.periods.map(p => [p.start, p.startTime, p.end, p.endTime]), [['2026-11-14', '21:00', '2026-11-14', '24:00']], 'SNSでは3時間の開催も配信枠として除外しない');
  const lines = snsLines(ev, {posted: '2026-11-14', url: 'https://x.com/pococha_jp/status/123'});
  assert.deepEqual(lines, ['投稿日 2026-11-14｜夜の部ランキングイベント｜開催期間：2026年11月14日 21:00〜2026年11月14日 24:00｜対象：S1〜S6｜https://x.com/pococha_jp/status/123']);
  assert.ok(!lines[0].includes('限定'), '本文は残さない（事実だけ）');
  const back = snsLineEvent(lines[0]);
  assert.equal(back.sourceId, 'pococha-official-sns'); assert.equal(back.id, '123');
  assert.deepEqual(back.periods.map(p => [p.label, p.start, p.startTime, p.endTime]), [['夜の部ランキングイベント', '2026-11-14', '21:00', '24:00']]);
  assert.deepEqual(back.ranks, ['S1', 'S2', 'S3', 'S4', 'S5', 'S6']);
  const day = snsDayItems(back, '2026-11-14');
  assert.equal(day.length, 1); assert.equal(day[0].ends, true); assert.equal(day[0].phase, 'first');
  assert.deepEqual(snsDayItems(back, '2026-11-15'), []);
  assert.equal(snsLineEvent('# 説明'), null); assert.equal(snsLineEvent('投稿日 2026-11-14｜名前だけ'), null);
  const noUrl = snsLineEvent('投稿日 2026-11-14｜秋祭り｜開催期間：2026年11月20日 12:00より開始');
  assert.ok(noUrl.url.startsWith('https://x.com/pococha_jp#'), 'URLの無い行も区別できる印を付ける'); assert.equal(noUrl.periods[0].end, null);
  // 1行だけの告知：名前に日時・対象・「開催！」を入れない。「12時から24時まで」「B帯」も読む
  const one = snsEvent('本日21時〜24時 夜の部ランキング開催！対象：S1〜S6', {posted: '2026-11-13'});
  assert.equal(one.title, '夜の部ランキング'); assert.deepEqual(one.ranks, ['S1', 'S2', 'S3', 'S4', 'S5', 'S6']);
  assert.equal(snsEvent('11/20 12時〜23時59分 「ハロウィン前夜祭」開催決定！', {posted: '2026-11-13'}).title, 'ハロウィン前夜祭');
  // 「S1ランク〜S6ランク」「S1—S6」・スラッシュの日付（12/5・１２／５）も名前と期間ごとの名前に残さない
  for (const t of ['夜の部ランキング S1ランク〜S6ランク 本日21時〜24時', '夜の部ランキング S1—S6 本日21時〜24時', '夜の部ランキング S1〜S6 本日21時〜24時', '夜の部ランキング 12/5 21:00—24:00 開催', '＼本日開催／\n夜の部ランキング １２／５ 21:00〜24:00']) {
    const e = snsEvent(t, {posted: '2026-12-05'});
    assert.deepEqual([e.title, e.periods.map(p => [p.label, p.start, p.startTime, p.endTime])], ['夜の部ランキング', [['夜の部ランキング', '2026-12-05', '21:00', '24:00']]], t);
  }
  const b = snsEvent('明日12時から24時まで、B帯限定のランキングを開催します', {posted: '2026-11-13'});
  assert.deepEqual(b.periods.map(p => [p.start, p.startTime, p.endTime]), [['2026-11-14', '12:00', '24:00']]); assert.deepEqual(b.ranks, ['B1', 'B2', 'B3']);
  assert.equal(rankText(['A1', 'A2', 'A3', 'S1']), 'A1〜S1'); assert.equal(rankText(['B1', 'B3']), 'B1、B3');
  assert.equal(rankText(findRanks('全ランク')), '全ランク'); assert.equal(rankText([]), '');
  // data/sns-events.txt：毎回作り直す（消した行は消える）・本文を持たない
  const site = SOURCES.find(x => x.id === 'pococha-official-sns');
  assert.ok(site && site.pasted === 'data/sns-events.txt' && /自動収集/.test(site.checked.terms), '取得元：公式X・インスタ（手動の貼り付け、規約の確認つき）');
  const byId = new Map([['old', {sourceId: 'pococha-official-sns', url: 'old'}], ['n', {sourceId: 'pococha-official-note', url: 'n'}]]);
  assert.equal(readPasted(site, byId, '# x\n' + lines[0] + '\nこわれた行'), 1);
  assert.deepEqual([...byId.keys()].sort(), ['https://x.com/pococha_jp/status/123', 'n']);
  assert.equal(byId.get('https://x.com/pococha_jp/status/123').line, undefined);
  assert.equal(readPasted(site, new Map(), readFileSync(new URL('../data/sns-events.txt', import.meta.url), 'utf8')), 0, '説明の行は読まない');
  // data/event-page-events.txt：公式イベントページを人が開いて確認した行。確認日が開催より後でも読み、取得元を分けて記録する
  const page = SOURCES.find(x => x.id === 'pococha-official-event-page');
  assert.ok(page && page.pasted === 'data/event-page-events.txt' && /ログイン/.test(page.checked.terms), '取得元：公式イベントページ（手動の確認、規約の確認つき）');
  const pageById = new Map([['keep', {sourceId: 'pococha-official-sns', url: 'keep'}], ['gone', {sourceId: 'pococha-official-event-page', url: 'gone'}]]);
  const pageLine = '確認日 2026-11-14｜デビューぽこトレ｜開催期間：2026年9月21日 12:00〜2026年9月21日 23:59｜対象：D1〜D3｜https://event.pococha.com/ja-jp/festivals/x_1';
  assert.equal(readPasted(page, pageById, '# x\n' + pageLine + '\n確認日 2026-11-14｜期間のない行｜対象：D1〜D3'), 1);
  assert.deepEqual([...pageById.keys()].sort(), ['https://event.pococha.com/ja-jp/festivals/x_1', 'keep'], '同じ取得元の古い行だけ消える');
  const pageEv = pageById.get('https://event.pococha.com/ja-jp/festivals/x_1');
  assert.deepEqual([pageEv.sourceId, pageEv.confirmedAt, pageEv.published, pageEv.line], ['pococha-official-event-page', '2026-11-14', null, undefined]);
  assert.deepEqual(pageEv.periods.map(p => [p.start, p.end, p.startTime, p.endTime]), [['2026-09-21', '2026-09-21', '12:00', '23:59']]);
  assert.deepEqual(pageEv.ranks, ['D1', 'D2', 'D3']);
  const pageFile = new Map();
  const pageCount = readPasted(page, pageFile, readFileSync(new URL('../data/event-page-events.txt', import.meta.url), 'utf8'));
  assert.ok(pageCount >= 2 && pageFile.size === pageCount, 'data/event-page-events.txt の行はすべて読めて、URLが重ならない');
  assert.ok([...pageFile.values()].every(e => /^https:\/\/event\.pococha\.com\//.test(e.url) && e.periods.length === 1 && e.periods[0].startTime), '公式イベントページのURLと開始時刻つき');
  // data/official-note-events.txt：公式noteを開いて確認した行。URLに #番号 を付け、自動で集めた記事の記録（同じ記事のURL）を上書きしない
  const manual = SOURCES.find(x => x.id === 'pococha-official-note-manual');
  assert.ok(manual && manual.pasted === 'data/official-note-events.txt' && /画像は保存せず/.test(manual.checked.terms), '取得元：公式note（手動の確認、規約の確認つき）');
  const noteFile = new Map([['https://report.pococha.com/n/n803868883e7d', {sourceId: 'pococha-official-note', url: 'https://report.pococha.com/n/n803868883e7d'}]]);
  const noteLines = readFileSync(new URL('../data/official-note-events.txt', import.meta.url), 'utf8');
  const noteCount = readPasted(manual, noteFile, noteLines);
  assert.equal(noteCount, noteLines.split('\n').filter(x => /^確認日/.test(x)).length, 'data/official-note-events.txt の行はすべて読める');
  assert.equal(noteFile.size, noteCount + 1, 'URLが重ならず、自動で集めた記事の記録も残る');
  assert.ok([...noteFile.values()].filter(e => e.sourceId === manual.id).every(e => /^https:\/\/report\.pococha\.com\/n\/n[0-9a-f]+#\d+$/.test(e.url) && e.periods.length === 1 && !e.periods[0].isEntry), '公式noteのURL#番号・期間1つ');
  const xmas = noteFile.get('https://report.pococha.com/n/n803868883e7d#12');
  assert.deepEqual([xmas.title, xmas.periods[0].start, xmas.periods[0].end, xmas.periods[0].startTime], ['Pococha クリスマス', '2026-12-24', '2026-12-25', null], '時刻の無い行は時刻を足さない');
}
// 画面に書き写した読み取り部品が calculator/event-parse.mjs と一致すること（npm run pages:prepare）
{
  const page = readFileSync(new URL('../calculator/index.html', import.meta.url), 'utf8');
  const source = readFileSync(new URL('../calculator/event-parse.mjs', import.meta.url), 'utf8');
  assert.equal(injectEventParse(page, source), page, 'index.html の読み取り部品が古い（npm run pages:prepare）');
  assert.ok(eventParseBlock(source).includes('var PocoEventParse=(function(){'));
}
// ChatGPTの定期タスクの照合記録（docs/pococha-event-sources.md）→ data/task-events.txt → イベント
{
  const {extractTaskEvents, parsePeriod, TASK_SOURCE_ID} = await import('../automation/extract-task-events.mjs');
  const md = [
    '# Pocochaイベント出典・照合記録', '',
    '## 2026-12-28（日本時間）',
    '- 年越しイベント：12/31 12:00〜1/2 23:59:59。対象はS1〜S6。https://report.pococha.com/n/nabc',
    '- 新年リーグは1/1 0:00〜23:59。https://sedai.pococha.com/',
    '- 第三者の告知だけのもの：12/30 12:00〜23:59。https://example.com/x',
    '- 公式詳細は未確認の景品：12/30 12:00〜23:59。E1〜D3の掲載あり。',
    '- 中止になった企画：12/29 12:00〜23:59。https://www.pococha.com/ja/news/a',
    '- 期間の書かれていない告知。https://www.pococha.com/ja/news/b',
    '- 既にある世代ウォーズ：11/13〜11/17。https://report.pococha.com/n/nzz',
    '### 第三者カレンダーで確認した候補',
    '- 候補のイベント：12/29〜12/30、12:00開始・最終日23:59終了、B1〜S6の掲載。https://yotei.ember-w.com/events/2026-12/',
    '### 参考・結果',
    '- 参考の結果：12/30 12:00〜23:59。https://www.pococha.com/ja/news/c',
    '## 2026-12-27（日本時間）',
    '- 年越しイベント：12/31 12:00〜1/2 23:59。https://report.pococha.com/n/nabc',
  ].join('\n');
  const existing = [
    {sourceId: 'pococha-official-note-manual', url: 'https://report.pococha.com/n/n1#7', title: '世代ウォーズ', periods: [{start: '2026-11-13', end: '2026-11-17', label: '世代ウォーズ'}]},
    {sourceId: TASK_SOURCE_ID, url: 'old', title: '新年リーグ', periods: [{start: '2027-01-01', end: '2027-01-01', label: '新年リーグ'}]},
  ];
  const {lines, skipped} = extractTaskEvents(md, existing);
  assert.equal(lines.length, 5, '期間を読める行は公式未確認（第三者・候補・未確認）も入れる（中止・期間なし・既にある行・参考の欄は入れない。同じ事実は1行）');
  const byName = n => lines.find(l => l.includes('｜' + n + '｜'));
  assert.match(byName('第三者の告知だけのもの'), /｜https:\/\/example\.com\/x#task-/, '公式URLが無ければ掲載元のURL');
  assert.match(byName('公式詳細は未確認の景品'), /｜対象：E1〜D3｜https:\/\/github\.com\/Yoshi2026s\/poco-meter\/blob\/HEAD\/docs\/pococha-event-sources\.md#task-/, 'URLの無い行は照合記録へのリンク・「〜の掲載」から対象ランク');
  assert.match(byName('候補のイベント'), /開催期間：2026年12月29日〜2026年12月30日｜対象：B1〜S6｜https:\/\/yotei\.ember-w\.com\/events\/2026-12\/#task-/, '第三者カレンダーの候補の欄も読む');
  assert.ok(!lines.some(l => l.includes('参考の結果')), '参考の欄は読まない');
  assert.equal(extractTaskEvents('## 2026-12-28\n- 掲載：12/30 12:00〜23:59。https://haishin-lab.jp/x', []).lines[0].includes('haishin'), false, 'HAISHIN LAB は掲載元に使わない');
  assert.match(byName('年越しイベント'), /^確認日 2026-12-28｜年越しイベント｜開催期間：2026年12月31日 12:00〜2027年1月2日 23:59｜対象：S1〜S6｜https:\/\/report\.pococha\.com\/n\/nabc#task-[0-9a-f]{10}$/, '年をまたぐ・秒を落とす・最新の確認日');
  assert.match(byName('新年リーグ'), /^確認日 2026-12-28｜新年リーグ｜開催期間：2027年1月1日 00:00〜2027年1月1日 23:59｜https:\/\/sedai\.pococha\.com\/#task-/, '終わりが時刻だけなら同じ日。年は確認日に一番近い年');
  assert.deepEqual(skipped.map(s => s.reason).sort(), ['期間を読めない', '既にあり（https://report.pococha.com/n/n1#7）', '中止・延期などの記載あり'].sort());
  assert.equal(parsePeriod('エントリ 11/26〜', '2026-11-16'), null, '終わりの無い期間は読まない');
  assert.deepEqual(extractTaskEvents('', []).lines, []);
  // イベントの候補（公式未確認）：表と「第三者掲載は…」の箇条書きから、半日・1日・複数日の開催を取り出す。公式の行には混ぜない
  const {extractTableCandidates, proseCandidates} = await import('../automation/extract-task-events.mjs');
  const {forecastBundle, calendarEventDays, EVENTS_PER_DAY} = await import('../automation/build-meter-factors.mjs');
  const cmd = [
    '## 2026-11-25（日本時間）',
    '### 第三者カレンダーで確認した候補（参考・公式未照合）',
    '出典はEMBER。https://report.pococha.com/n/x ・ https://yotei.ember-w.com/events/2026-11/',
    '', '| 候補 | 掲載開催期間（日本時間） | 掲載ランク |', '| --- | --- | --- |',
    '| ポコリンミニ シャイニー | 11/25 12:00〜23:59 | D3〜S6 |',
    '| 複数日の企画 | 11/25 12:00〜11/29 23:59 | D1〜S6 |',
    '| デビューぽこトレ（11/30回） | 11/30 12:00〜23:59 | E1〜D3 |',
    '| 中止の半日 | 11/28 12:00〜23:59 | D3〜S6 |',
    '| 期間なし | 未定 | D3〜S6 |',
    '| 古い掲載 | 11/26 12:00〜23:59 | D3〜S6 |',
    '### 参考・再照合',
    '- 11/24の第三者掲載はウトのつぼ缶（12:00〜23:59、D3〜S6）、WINGプロフィール（12:00〜11/26 23:59、D1〜S6）。https://yotei.ember-w.com/events/2026-11/',
    '- 本日開始の第三者候補は既存表のデビューぽこトレ（12:00〜23:59、E1〜D3）、新人（同時刻、D1〜S6）、複数日（12:00〜11/29 23:59、D1〜S6）。',
    '- 11/29の第三者掲載は年またぎ企画（12:00〜1/3 23:59、S1〜S6）。',
    '| 名前 | 備考 |', '|---|---|', '| 期間列の無い表 | 11/25 12:00〜23:59 |',
    '## 2026-11-20（日本時間）',
    '| 第三者掲載イベント | 開催期間（日本時間） | 掲載ランク |', '|---|---|---|',
    '| 古い掲載 | 11/26 12:00〜22:59 | D3〜S6 |',
  ].join('\n');
  const cand = extractTableCandidates(cmd);
  assert.deepEqual(cand.map(c => [c.date, c.end || '', c.startTime, c.endTime, c.name, c.rankRange || '', c.url, c.confirmed]), [
    ['2026-11-24', '2026-11-26', '12:00', '23:59', 'WINGプロフィール', 'D1〜S6', 'https://yotei.ember-w.com/events/2026-11/', '2026-11-25'],
    ['2026-11-24', '', '12:00', '23:59', 'ウトのつぼ缶', 'D3〜S6', 'https://yotei.ember-w.com/events/2026-11/', '2026-11-25'],
    ['2026-11-25', '', '12:00', '23:59', 'デビューぽこトレ', 'E1〜D3', 'https://github.com/Yoshi2026s/poco-meter/blob/HEAD/docs/pococha-event-sources.md', '2026-11-25'],
    ['2026-11-25', '', '12:00', '23:59', 'ポコリンミニ シャイニー', 'D3〜S6', 'https://yotei.ember-w.com/events/2026-11/', '2026-11-25'],
    ['2026-11-25', '', '12:00', '23:59', '新人', 'D1〜S6', 'https://github.com/Yoshi2026s/poco-meter/blob/HEAD/docs/pococha-event-sources.md', '2026-11-25'],
    ['2026-11-25', '2026-11-29', '12:00', '23:59', '複数日の企画', 'D1〜S6', 'https://yotei.ember-w.com/events/2026-11/', '2026-11-25'],
    ['2026-11-26', '', '12:00', '23:59', '古い掲載', 'D3〜S6', 'https://yotei.ember-w.com/events/2026-11/', '2026-11-25'],
    ['2026-11-29', '2027-01-03', '12:00', '23:59', '年またぎ企画', 'S1〜S6', 'https://github.com/Yoshi2026s/poco-meter/blob/HEAD/docs/pococha-event-sources.md', '2026-11-25'],
    ['2026-11-30', '', '12:00', '23:59', 'デビューぽこトレ', 'E1〜D3', 'https://yotei.ember-w.com/events/2026-11/', '2026-11-25'],
  ], '半日・1日・複数日（年またぎ）を読む・中止・期間なし・期間列の無い表は入れない・掲載元はPococha公式以外のURL・回の表記は名前から外す・「同時刻」は前の項目の時刻・箇条書きの「複数日」は表の「複数日の企画」と期間・時刻・ランクが同じで名前が共通するので表の方だけ');
  assert.deepEqual(proseCandidates('11/24の第三者掲載は中止の企画（12:00〜23:59、D3〜S6）。', '2026-11-25'), [], '中止の記載がある箇条書きは読まない');
  assert.equal(extractTaskEvents(cmd, []).lines.length, 0, '表の行・参考欄の箇条書きは公式の行（task-events）に入れない');
  // 画面用データ：候補は candidate: true で本日のイベラス（lasts）と明日開始（phase first）に入り、公式に同じものがあれば足さない
  const official = {events: [{title: 'ポコリンミニ シャイニー', url: 'https://www.pococha.com/ja/news/s', type: 'item', confidence: 'high', ranks: [], periods: [{start: '2026-11-25', end: '2026-11-25', startTime: '12:00', endTime: '23:59', ranks: []}]}]};
  const fb = forecastBundle({weekday: {}}, official, '2026-11-25', {before: 1, after: 5, candidates: cand});
  const shiny = fb.days['2026-11-25'].lasts.filter(e => /シャイニー/.test(e.title));
  assert.equal(shiny.length, 1, '公式と同じ日・同じ名前の候補は足さない');
  assert.equal(shiny[0].candidate, undefined, '残るのは公式の方');
  const debut = fb.days['2026-11-30'].lasts.find(e => e.title === 'デビューぽこトレ');
  assert.ok(debut && debut.candidate && debut.phase === 'first' && debut.ends && debut.rankRange === 'E1〜D3' && debut.ranks.join() === 'D1,D2,D3' && debut.startTime === '12:00', '候補は1日開催（開始日＝最終日）として入る');
  assert.ok(fb.days['2026-11-30'].events.some(e => e.candidate), '明日開始の一覧（events の phase first）にも入る');
  assert.ok(!Object.values(forecastBundle({weekday: {}}, official, '2026-11-25', {before: 1, after: 5}).days).some(d => [...d.events, ...d.lasts].some(e => e.candidate)), '候補を渡さなければ入らない（予想の答え合わせ・記録は従来どおり）');
  // 複数日の候補：開始日は first（明日開始）、途中は middle（開催中）、終了日は last＋lasts（本日のイベラス）
  const multi = d => fb.days[d].events.find(e => e.title === '複数日の企画');
  assert.deepEqual(['2026-11-25', '2026-11-27', '2026-11-29'].map(d => [multi(d)?.phase, multi(d)?.ends, multi(d)?.start, multi(d)?.end]), [['first', false, '2026-11-25', '2026-11-29'], ['middle', false, '2026-11-25', '2026-11-29'], ['last', true, '2026-11-25', '2026-11-29']]);
  assert.ok(fb.days['2026-11-29'].lasts.some(e => e.title === '複数日の企画' && e.candidate) && !fb.days['2026-11-28'].lasts.some(e => e.title === '複数日の企画'), '複数日の候補は終了日だけイベラス');
  assert.equal(fb.days['2026-11-30'].events.filter(e => e.candidate).length, 2, '掲載元URLが同じ候補も名前が違えば両方残る（デビューぽこトレ・年またぎ企画）');
  // 公式と同じ名前で期間が重なる複数日の候補は足さない（開始日がずれた掲載でも公式だけ）
  const officialMulti = {events: [...official.events, {title: 'WINGプロフィール', url: 'https://www.pococha.com/ja/news/w', type: 'event', confidence: 'high', ranks: [], periods: [{start: '2026-11-25', end: '2026-11-26', ranks: []}]}]};
  assert.ok(!Object.values(forecastBundle({weekday: {}}, officialMulti, '2026-11-25', {before: 2, after: 3, candidates: cand}).days).some(d => d.events.some(e => e.candidate && /WING/.test(e.title))), '公式と期間が重なる同じ名前の候補は出さない');
  // 件数の上限：公式と候補は別々に数え、候補で公式が押し出されない
  const manyOfficial = {events: Array.from({length: 14}, (_, i) => ({title: '公式' + i, url: 'https://www.pococha.com/ja/news/o' + i, type: 'event', confidence: 'high', ranks: [], periods: [{start: '2026-11-20', end: '2026-11-30', ranks: []}]}))};
  const manyCand = Array.from({length: 14}, (_, i) => ({name: '候補イベント' + i, date: '2026-11-20', end: '2026-11-30', url: 'https://yotei.ember-w.com/events/2026-11/'}));
  const busy = forecastBundle({weekday: {}}, manyOfficial, '2026-11-25', {before: 0, after: 0, candidates: manyCand}).days['2026-11-25'].events;
  assert.deepEqual([busy.filter(e => !e.candidate).length, busy.filter(e => e.candidate).length], [EVENTS_PER_DAY, EVENTS_PER_DAY]);
  const cal = calendarEventDays(official, '2026-11-20', '2026-11-30', cand);
  assert.ok(!(cal.days['2026-11-25'].c || []).some(i => /シャイニー/.test(cal.list[i].title)) && (cal.days['2026-11-30'].c || []).length === 2, 'イベントカレンダーの候補（c）も公式と重ねない');
  const wing = cal.list.findIndex(x => x.title === 'WINGプロフィール');
  assert.deepEqual(['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-26', '2026-11-27'].map(d => (cal.days[d]?.c || []).includes(wing)), [false, true, true, true, false], 'カレンダーでも複数日の候補は期間の各日に出る');
  assert.deepEqual([cal.list[wing].start, cal.list[wing].end], ['2026-11-24', '2026-11-26']);
  // 取り込み：collect-events の取得元として読め、同じ記事の自動収集の記録を上書きしない
  const task = SOURCES.find(x => x.id === TASK_SOURCE_ID);
  assert.ok(task && task.pasted === 'data/task-events.txt' && task.kind === 'official', '取得元：ChatGPT定期タスクの確認記録');
  const byId = new Map([['https://report.pococha.com/n/nabc', {sourceId: 'pococha-official-note', url: 'https://report.pococha.com/n/nabc'}]]);
  assert.equal(readPasted(task, byId, lines.join('\n')), 5);
  assert.equal(byId.size, 6);
  assert.equal([...byId.values()].find(e => e.title === '候補のイベント').sourceKind, 'official', '公式未確認も正式イベントとして扱う');
  const ev = [...byId.values()].find(e => e.title === '年越しイベント');
  assert.deepEqual([ev.confirmedAt, ev.periods[0].start, ev.periods[0].end, ev.periods[0].startTime, ev.ranks.length], ['2026-12-28', '2026-12-31', '2027-01-02', '12:00', 6]);
  // リポジトリの data/task-events.txt はすべて読める
  const fileLines = readFileSync(new URL('../data/task-events.txt', import.meta.url), 'utf8');
  assert.equal(readPasted(task, new Map(), fileLines), fileLines.split('\n').filter(x => /^確認日/.test(x)).length, 'data/task-events.txt の行はすべて読める');
}
// 自動処理の入口：照合記録・イベントの記録を読めないとき、出力を空で上書きせずに止める（無いイベントの記録は空として進める）
{
  const {execFileSync} = await import('node:child_process');
  const {mkdtempSync, writeFileSync: write, rmSync, existsSync} = await import('node:fs');
  const {join} = await import('node:path');
  const {tmpdir} = await import('node:os');
  const dir = mkdtempSync(join(tmpdir(), 'poco-task-events-'));
  const script = (await import('node:url')).fileURLToPath(new URL('../automation/extract-task-events.mjs', import.meta.url));
  const run = (...a) => { try { execFileSync(process.execPath, [script, ...a], {stdio: 'pipe'}); return 0; } catch (e) { return e.status || 1; } };
  const out = join(dir, 'task.txt'), cand = join(dir, 'cand.json'), md = join(dir, 'record.md'), broken = join(dir, 'broken.json');
  write(out, 'keep\n'); write(cand, '[]\n'); write(md, '## 2026-11-20\n- 秋のイベント：11/26 12:00〜11/30 23:59\n'); write(broken, '{');
  try {
    assert.notEqual(run(`--record=${join(dir, 'none.md')}`, `--events=${join(dir, 'none.json')}`, `--out=${out}`, `--candidates=${cand}`), 0, '照合記録が無いときは止める');
    assert.notEqual(run(`--record=${md}`, `--events=${broken}`, `--out=${out}`, `--candidates=${cand}`), 0, '壊れたイベントの記録では止める');
    assert.equal(readFileSync(out, 'utf8'), 'keep\n', '止めたときは取り込み用の行を上書きしない');
    assert.equal(run(`--record=${md}`, `--events=${join(dir, 'none.json')}`, `--out=${out}`, `--candidates=${cand}`), 0, 'イベントの記録が無いときは空として進める');
    assert.ok(/秋のイベント/.test(readFileSync(out, 'utf8')) && existsSync(cand));
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
console.log('meter-sources ok');
