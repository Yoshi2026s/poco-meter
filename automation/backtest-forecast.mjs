// 常時表示パネルの予想ボーダーの補正（model）を過去データから作り、答え合わせする。
// - 画面に載っている meterForecast・forecastBase（calculator/index.html）をそのまま取り出して使う（計算式を二重に持たない）。
// - model は締め時間×ランク帯ごとに、曜日・暦（給料日など）・大型イベントの補正と、目安の幅（p25・p75）を持つ。
//   各補正は「学習期間の前7割で作り、後3割で±10%以内の割合が上がったときだけ使う」（use* フラグ）。
// - 答え合わせ：from より前のデータだけで model を作り、from 以降の各日を前日までの記録で予想して比べる。
// - 画面用 model：全期間のデータで同じ手順で作り直したもの（data/forecast-backtest.json の model → 公開時に予想データへ）。
// 使い方：node automation/backtest-forecast.mjs [--from=2026-01-01（省略時は全期間を月ごとに）] [--out=data/forecast-backtest.json]
import {readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {forecastBundle, calendarTags, FORECAST_TAGS, TAG_LABELS} from './build-meter-factors.mjs';

const arg = (name, def) => { const a = process.argv.find(x => x.startsWith(`--${name}=`)); return a ? a.slice(name.length + 3) : def; };
const DAY = 864e5;
const iso = t => new Date(t).toISOString().slice(0, 10);
const WD = '日月火水木金土';
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const quantile = (a, q) => { const s = [...a].sort((x, y) => x - y); const p = (s.length - 1) * q, i = Math.floor(p); return s[i] + (s[Math.min(i + 1, s.length - 1)] - s[i]) * (p - i); };
const pct = r => Math.round((r - 1) * 1000) / 10;
const MIN_DAYS = 8; // 補正を作るのに必要な実日数

// index.html から関数宣言を名前で取り出す（中括弧の対応で終わりを探す。文字列中に括弧を含まない関数に限る）。
export function extractFunctions(html, names) {
  return names.map(name => {
    const start = html.indexOf(`function ${name}(`);
    if (start < 0) throw new Error(`index.html に function ${name} がありません`);
    let depth = 0, i = html.indexOf('{', start);
    for (; i < html.length; i++) { if (html[i] === '{') depth++; else if (html[i] === '}' && --depth === 0) break; }
    return html.slice(start, i + 1);
  }).join('\n');
}
export function loadMeterForecast(html) {
  const ctx = vm.createContext({});
  vm.runInContext(extractFunctions(html, ['aoIsoDay', 'aoMedian', 'forecastBase', 'meterForecast']), ctx);
  return ctx.meterForecast;
}

// 予想の基準値（補正なし）と、その日の暦タグ・大型イベントの段階を、全系列・全日について並べる。
function baseRows(borders, events, meterForecast, from, to) {
  const logs = {};
  for (const rec of borders.records) (logs[rec.close] ||= {})[rec.date] = rec.ranks;
  const span = Math.round((Date.parse(to) - Date.parse(from)) / DAY);
  const days = forecastBundle({weekday: {}}, events, from, {before: 0, after: span}).days;
  const rows = [];
  for (const [close, log] of Object.entries(logs)) for (const date of Object.keys(log).filter(d => d >= from && d <= to).sort()) {
    const day = days[date] || {tags: [], events: []};
    for (const [rank, vals] of Object.entries(log[date])) vals.forEach((actual, idx) => {
      if (!(actual > 0)) return;
      const f = meterForecast(log, date, rank, idx, close, null);
      if (f.status !== 'ok') return;
      const hit = day.events.find(e => e.type === 'big' && e.ranks.includes(rank));
      rows.push({date, close, band: rank[0], rank, idx, actual, base: f.base, ratio: actual / f.base,
        wd: WD[new Date(date + 'T00:00:00Z').getUTCDay()], tags: calendarTags(date).filter(t => FORECAST_TAGS.includes(t)), phase: hit ? hit.phase : null});
    });
  }
  return rows;
}

// 締め時間×ランク帯ごとの補正を作る（学習用の行だけを使う）。
function fitParts(rows) {
  const days = rs => new Set(rs.map(r => r.date)).size;
  const fac = rs => rs.length && days(rs) >= MIN_DAYS ? pct(Math.exp(median(rs.map(r => Math.log(r.ratio))))) : null;
  const weekday = {};
  for (const w of WD) { const v = fac(rows.filter(r => r.wd === w)); if (v !== null) weekday[w] = v; }
  const adj = r => r.ratio / (1 + (weekday[r.wd] ?? 0) / 100);
  const calendar = {};
  for (const tag of FORECAST_TAGS) {
    const rs = rows.filter(r => r.tags.includes(tag));
    if (days(rs) >= MIN_DAYS) calendar[tag] = {pct: pct(Math.exp(median(rs.map(r => Math.log(adj(r)))))), label: TAG_LABELS[tag]};
  }
  const event = {};
  for (const ph of ['first', 'middle', 'last']) {
    const rs = rows.filter(r => r.phase === ph);
    if (days(rs) >= MIN_DAYS) event[ph] = pct(Math.exp(median(rs.map(r => Math.log(adj(r))))));
  }
  return {weekday, calendar, event};
}
function applyParts(r, parts, use) {
  let ratio = 1;
  if (use.weekday && parts.weekday[r.wd] !== undefined) ratio *= 1 + parts.weekday[r.wd] / 100;
  if (use.calendar) for (const t of r.tags) if (parts.calendar[t]) ratio *= 1 + parts.calendar[t].pct / 100;
  if (use.event && r.phase && parts.event[r.phase] !== undefined) ratio *= 1 + parts.event[r.phase] / 100;
  return ratio;
}
// 誤差は0.1%単位に丸めてから判定する（ちょうど±10%が浮動小数の誤差で外れ扱いになるのを防ぐ。日々の記録と同じ）
const near = (e, limit) => Math.round(Math.abs(e) * 1000) / 1000 <= limit;
const within10 = (rs, parts, use) => rs.filter(r => near(r.base * applyParts(r, parts, use) / r.actual - 1, 0.1)).length / Math.max(1, rs.length);

export function fitModel(rows) {
  const model = {};
  const groups = {};
  for (const r of rows) ((groups[r.close] ||= {})[r.band] ||= []).push(r);
  for (const [close, bands] of Object.entries(groups)) for (const [band, rs] of Object.entries(bands)) {
    // 学習期間を日付で前7割・後3割に分け、後3割で効いた補正だけ使う（貪欲に1つずつ足す）。
    const dates = [...new Set(rs.map(r => r.date))].sort(), cut = dates[Math.floor(dates.length * 0.7)];
    const early = rs.filter(r => r.date < cut), late = rs.filter(r => r.date >= cut);
    const partsEarly = fitParts(early);
    const use = {weekday: false, calendar: false, event: false};
    let best = within10(late, partsEarly, use);
    for (const key of ['weekday', 'calendar', 'event']) {
      const trial = {...use, [key]: true}, score = within10(late, partsEarly, trial);
      if (score > best + 0.002) { use[key] = true; best = score; } // 0.2ポイント以上の改善だけ採用
    }
    const parts = fitParts(rs); // 使う補正は全学習期間で作り直す
    const resid = rs.map(r => r.actual / (r.base * applyParts(r, parts, use)));
    (model[close] ||= {})[band] = {
      useWeekday: use.weekday, useCalendar: use.calendar, useEvent: use.event,
      ...(use.weekday ? {weekday: parts.weekday} : {}), ...(use.calendar ? {calendar: parts.calendar} : {}), ...(use.event ? {event: parts.event} : {}),
      // 目安の幅：予想に対する実際の値の25〜75%点（予想の何%下〜何%上か）
      p25: Math.round((quantile(resid, 0.25) - 1) * 1000) / 10, p75: Math.round((quantile(resid, 0.75) - 1) * 1000) / 10,
      days: new Set(rs.map(r => r.date)).size,
    };
  }
  return model;
}

function stats(rows, predict) {
  if (!rows.length) return {n: 0};
  const errs = rows.map(r => ({e: predict(r) / r.actual - 1, b: r.base / r.actual - 1, r}));
  const abs = errs.map(x => Math.abs(x.e)).sort((a, b) => a - b), babs = errs.map(x => Math.abs(x.b)).sort((a, b) => a - b);
  const share = f => Math.round(errs.filter(f).length / errs.length * 1000) / 10, r1 = x => Math.round(x * 10) / 10;
  const ranged = errs.filter(x => x.r.inRange != null);
  return {
    n: rows.length, days: new Set(rows.map(r => r.date)).size,
    medianAbsErr: r1(abs[abs.length >> 1] * 100), meanAbsErr: r1(abs.reduce((s, x) => s + x, 0) / abs.length * 100),
    within5: share(x => near(x.e, 0.05)), within10: share(x => near(x.e, 0.10)), within20: share(x => near(x.e, 0.20)),
    // 目安の幅が無い行（補正を作る前の初めの月など）は外れに数えず、幅のあった行だけで割合を出す（日々の記録と同じ）。幅のある行が無ければ null。
    inRange: ranged.length ? r1(ranged.filter(x => x.r.inRange).length / ranged.length * 100) : null, baseMedianAbsErr: r1(babs[babs.length >> 1] * 100), baseWithin10: share(x => near(x.b, 0.10)), // 補正ありと同じ丸めで比べる（ちょうど±10%の扱いをそろえる）
  };
}

// 答え合わせ（from 指定なし＝全期間）：記録のある全期間を月ごとに、その月より前のデータだけで補正（model）を作り直して予想する
// （ウォークフォワード。未来のデータを使わない）。各日の基準値はもともと前日までの記録だけで作る。
// from を指定したときは従来どおり「from より前で補正を作り、from 以降を予想」。
// 日ごとの答え合わせ（画面の「的中率カレンダー」用）：締め時間×ランク×ボーダーごとに、日付の並びにそろえた誤差（予想÷実際−1、0.1%単位の整数）。
// 予想値は画面で「実際の値×(1＋誤差)」から復元する。答え合わせが無い日は null。
export function forecastHistory(rows, predict, from, to) {
  const dates = [...new Set(rows.map(r => r.date))].sort(), at = new Map(dates.map((d, i) => [d, i])), series = {};
  for (const r of rows) {
    const key = `${r.close}|${r.rank}|${r.idx}`;
    (series[key] ||= new Array(dates.length).fill(null))[at.get(r.date)] = Math.round((predict(r) / r.actual - 1) * 1000);
  }
  return {schema: 'poco-meter-forecast-history-v1', from, to, unit: '0.1%', dates, series};
}
let history = null;
export function lastHistory() { return history; }
// 締め時間ごとに分ける。各ファイルはその締め時間に答え合わせがある日だけを並べ、系列のキーは「ランク|ボーダー」。
export function splitHistory(h) {
  const out = {};
  if (!h) return out;
  for (const close of [...new Set(Object.keys(h.series).map(k => k.split('|')[0]))].sort()) {
    const keys = Object.keys(h.series).filter(k => k.startsWith(close + '|'));
    const used = h.dates.map((_, i) => keys.some(k => h.series[k][i] !== null));
    const dates = h.dates.filter((_, i) => used[i]);
    const series = Object.fromEntries(keys.map(k => [k.slice(close.length + 1), h.series[k].filter((_, i) => used[i])]));
    out[close] = {schema: 'poco-meter-forecast-history-v2', close, from: dates[0] || null, to: dates.at(-1) || null, unit: h.unit, dates, series};
  }
  return out;
}
export function backtest(borders, events, html, {from = null} = {}) {
  const meterForecast = loadMeterForecast(html);
  const dates = [...new Set(borders.records.map(r => r.date))].sort();
  const first = dates[0], to = dates.at(-1);
  const all = baseRows(borders, events, meterForecast, first, to);
  const walk = !from;
  let test, modelOf, evalModel = null;
  if (walk) {
    test = all;
    const months = [...new Set(all.map(r => r.date.slice(0, 7)))].sort();
    const models = Object.fromEntries(months.map(m => [m, fitModel(all.filter(r => r.date < m + '-01'))]));
    modelOf = r => models[r.date.slice(0, 7)];
  } else {
    test = all.filter(r => r.date >= from);
    evalModel = fitModel(all.filter(r => r.date < from));
    modelOf = () => evalModel;
  }
  const predict = r => { const m = modelOf(r)?.[r.close]?.[r.band]; if (!m) return r.base;
    const parts = {weekday: m.weekday || {}, calendar: m.calendar || {}, event: m.event || {}};
    return r.base * applyParts(r, parts, {weekday: m.useWeekday, calendar: m.useCalendar, event: m.useEvent}); };
  for (const r of test) { const m = modelOf(r)?.[r.close]?.[r.band], p = predict(r); r.inRange = m ? p * (1 + m.p25 / 100) <= r.actual && r.actual <= p * (1 + m.p75 / 100) : null; }
  const by = key => Object.fromEntries([...new Set(test.map(key))].sort().map(k => [k, stats(test.filter(r => key(r) === k), predict)]));
  const testFrom = test.length ? test.map(r => r.date).sort()[0] : from;
  history = forecastHistory(test, predict, testFrom, to);
  return {
    schema: 'poco-meter-forecast-backtest-v2',
    generatedAt: new Date().toISOString(),
    method: [
      '基準値は画面と同じ forecastBase（D帯：指数加重平均α0.5、S6：指数加重中央値α0.5、S1〜S5の±0：同α0.3、A・B・C帯とS1〜S5の+1・+2：同α0.05。前日まで最大42日）。',
      walk
        ? `答え合わせ：記録のある全期間（${testFrom}〜${to}）の各日を前日までの記録で予想した。補正（model）は月ごとに、その月より前のデータだけで作り直した（未来のデータは使わない）。`
        : `答え合わせ：${from} より前のデータだけで補正（model）を作り、${from}〜${to} の各日を前日までの記録で予想した。`,
      '補正（曜日・暦・大型イベント）は締め時間×ランク帯ごとに、学習期間の前7割で作って後3割で±10%以内が上がったものだけを使う。学習データが足りない初めのうちは補正なし。',
      'within10 は誤差±10%以内の割合、inRange は目安の幅（過去の予想で実際の値の25〜75%点）に入った割合。base* は補正なしの場合。',
    ],
    period: walk ? {from: testFrom, to, mode: 'walk-forward-monthly', trainFrom: first} : {from, to, trainFrom: first, trainTo: iso(Date.parse(from) - DAY)},
    overall: stats(test, predict),
    byClose: by(r => r.close),
    byGroup: by(r => `${r.close}|${r.band}`),
    byBand: by(r => r.band),
    // 締め時間×ランク×ボーダーごと（画面の的中率・自信度に使う。同じ帯でも±0やS6は外れやすいため）
    bySeries: by(r => `${r.close}|${r.rank}|${r.idx}`),
    byBorder: by(r => ['±0', '+1', '+2'][r.idx]),
    // 年ごと（前年と今年の当たり方の違いを見る）
    byYear: by(r => r.date.slice(0, 4)),
    ...(evalModel ? {evalModel} : {}),
    // 画面用：全期間で作り直した補正
    model: fitModel(all),
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [borders, events, html] = await Promise.all([
    readFile(arg('borders', 'data/borders.json'), 'utf8').then(JSON.parse),
    // イベントの記録が無いときだけイベント無しで答え合わせする。壊れているときは補正（model）が黙ってイベント無しで作り直されないよう止める。
    readFile(arg('events', 'data/events.json'), 'utf8').then(JSON.parse).catch(e => { if (e?.code === 'ENOENT') return null; throw new Error(`イベントの記録を読めないため、答え合わせを書き換えずに止めます（${e.message}）`); }),
    readFile('calculator/index.html', 'utf8'),
  ]);
  const out = backtest(borders, events, html, {from: arg('from', null)});
  const file = arg('out', 'data/forecast-backtest.json');
  let prev = null; try { prev = JSON.parse(await readFile(file, 'utf8')); } catch {}
  const same = prev && JSON.stringify({...prev, generatedAt: null}) === JSON.stringify({...out, generatedAt: null});
  if (!same) await writeFile(file, JSON.stringify(out, null, 1) + '\n');
  // 日ごとの答え合わせ（的中率カレンダー用）。画面は今の締め時間の分だけ読むので、締め時間ごとのファイルに分けて
  // data/forecast-history-13.json・-22.json・-24.json として配る（1ファイル約1/3の大きさ）。
  const dir = arg('history-dir', 'data'), written = [];
  for (const [close, part] of Object.entries(splitHistory(lastHistory()))) {
    const hfile = `${dir}/forecast-history-${close}.json`, hjson = JSON.stringify(part) + '\n';
    let hprev = null; try { hprev = await readFile(hfile, 'utf8'); } catch {}
    if (hprev !== hjson) { await writeFile(hfile, hjson); written.push(close); }
  }
  console.log(JSON.stringify({period: out.period, overall: out.overall, written: !same, history: written}));
}
