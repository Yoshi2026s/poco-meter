# Pocochaイベント出典・照合記録

> この記録は「ボーダー自動更新」（毎日05:00・17:00と、このファイルの更新時）で読み取られ、イベント情報・イベントカレンダーに自動で反映されます（automation/extract-task-events.mjs → data/task-events.txt）。
> 反映されるのは、日付の節（`## YYYY-MM-DD`）の箇条書きのうち、期間が「名前：11/26 12:00〜12/2 23:59」「名前は11/17 10:00〜23:59」「名前：11/13〜11/17」の形で書かれた行です。公式未確認（第三者カレンダーの候補・未確認・保留）の行も正式イベントとして反映します。1行に1つのイベントを書き、期間は名前のすぐ後に置いてください。リンクはPococha公式のURLを優先し、無ければ行内の掲載元URL、URLが無い行はこの記録へのリンクになります。対象ランクは「対象はB1〜S6」「B1〜S6の掲載」の形で読みます。
> 「参考」を見出しに含む小見出し（結果・補足）の下の行と、本文に「中止」「延期」「取りやめ」「予定未定」を含む行は反映されません。HAISHIN LAB のURLは使いません。他の取得元に同じ開催日・同じ名前のイベントがある行も重ねて出しません。
> 第三者掲載のイベント（半日・1日・複数日）は、表「| 名前 | 開催期間（日本時間） | 掲載ランク |」の行（例 `| ポコリンミニ シャイニー | 11/25 12:00〜23:59 | D3〜S6 |`、`| WINGプロフィール | 11/24 12:00〜11/26 23:59 | D1〜S6 |`）か、箇条書き「11/24の第三者掲載はA（12:00〜23:59、D3〜S6）、B（12:00〜11/26 23:59、D1〜S6）。」の形で書くと、「公式未確認」の印つきでメイン画面（開催中・本日のイベラス・明日開始）とイベントカレンダーに出ます（見出しに「参考」があっても読みます。→ data/calendar-event-candidates.json）。掲載元URLは表の直前の行に書きます。公式の行と同じ名前で期間が重なれば公式の方だけを出します。
> 公式で確認できた行は「### 公式本文で確認」、一部が未確認・中止・延期のものは「### 未確認・保留」、第三者のサイトで見つけたものは「### 第三者カレンダーで確認した候補」の下に書きます。

## 2026-12-18（日本時間）

### 公式本文で確認

- GIRLS MEETING KANAZAWA ステージ出演権：1/5〜1/9。2027年開催。エントリ2026/12/24〜2027/1/3、時刻記載なし。対象ステージは1stダイヤモンド1〜6、2ndプラチナ1〜3・ゴールド1〜3、3rdシルバー1〜3（従来ランクへ換算しない）。ランウェイ出演12名、出演2/23・金沢市文化ホール。 https://report.pococha.com/n/n7634d069478c
- tulle アンバサダーオーディション：1/12〜1/16。2027年開催。エントリ2026/12/24〜2027/1/3。対象ステージは1stダイヤモンド1〜6、2ndプラチナ1〜3・ゴールド1〜3、3rdシルバー1〜3・ブロンズ1〜3。撮影審査権8名（順位6名＋選出2名）、プロフ背景23名。撮影審査2/10〜12の1日、アンバサダー1名以上、活動3〜8月・3/22ランウェイとモデル企画1回。選出枠は1st4〜8位かつ80万pt、2nd3〜6位かつ40万pt、3rd2〜3位かつ20万ptから2名。 https://report.pococha.com/n/n7634d069478c
- Kimono MUSE 創刊号 専属モデル出演権：1/19〜1/23。2027年開催。エントリ1/12〜1/18 1:59。対象ステージは1stダイヤモンド1〜6、2ndプラチナ1〜3・ゴールド1〜3。誌面出演5名、撮影2/24・25、表紙は別の新規ライバープロジェクト選出者1名と計2名。 https://report.pococha.com/n/n7634d069478c

### 参考・横断再照合

- 12/18 00:01開始回。直近の既定ブランチ資料保存成功12/14 12:07の24時間前まで重ね、PR244の12/15〜17も照合。既定ブランチ4351ef5574b1f5350026ee79fd27847d14f10320、AGENTS・CODEMAP/HANDOVER・既存入力・公開ビルド対象を確認、最新rootをmergeで統合。レビュー0件、重複PRなし。公式noteの新着12/17 19:41記事本文は検索openではエラー、通常HTTPSで本文を取得し上記3開催を確認。参加方法の個別アプリ画面、一般参加資格・締切時刻など本文外の項目は推測しない。 https://report.pococha.com/n/n7634d069478c
- Voice-1公式LPはmain_v9からmain_v13へ更新。新画像全体を7分割で実視認。全体12/18 10:00〜12/20 23:59、総選挙・配布12/18 10:00〜12/19 23:59、2部門と既存開催期間は同じで重複開催行を追加しない。公認ボイスの申込済み者が対象、申込12/16 23:59終了。他イベントと同時参加可能。各部門3位以内は公式YouTube・バナー・称号。追加確認：配布1票は1人のライバーに1種類1日1個、10コイン1票は1人1日3個、スターは18・19日1人1日3個。20日00:00〜19:59のスターは1人3個で初回ラウンド・総選挙の対象外、20:00以後は個数上限なしという注意書き。スーパースターは審査上位30%の枠のみ・1ライバー10個。画像内のスター利用期間の総括は19:59までと記す一方、後段は20:00以後の利用も記し、項目内に不整合が残る。実使用条件はアプリ確認が必要。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- 画像参照（転載保存なし）：https://images.ctfassets.net/c371c8gifiuw/1PlX6HiQ5vtWVIRJVzCWF8/73feb05ef26627ea3a3dd1a8197656f0/voice1gp_main_v13.png 。grandprix/senkyo/liver-schedule/listener-schedule/ruleの5詳細LPはHTML取得。うち基本ルールv3・ライバー日程v2画像全体も実視認。基本ルール表はスター111コイン→600pt（メイン画像の総選挙注意書きは1111コインと記載）、1票0/10コイン→100pt、スーパースター333コイン→3000pt。スターの20:00〜23:59利用は詳細表でも明示され、総括の19:59までとの食い違いを記録。配布条件・部門は同一、日程変更扱いなし。残り3詳細LPは画像実視認なし。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12-rule ・ https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12-liver-schedule
- 今日の癒し王、Voice-1開始、聖恋LIVE19時開始、Rain Treeの5K判定12/18 23:59、明日以降の現地企画は既存記録継続。20Stars本戦・リスナーミッションの12/17終了分と、受取期限12/23を区別。今回これらのLP画像再確認とは数えない。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://report.pococha.com/n/n6bfccb14eefa
- EMBER同一URLの本文は12/17 11:48版へ変更し、大型4開催のみの難易度カレンダーとなった。以前の131行一覧は今回取得できず、新着全件・明日の各賞品イベントを再確認済みとはしない。旧候補履歴を保全し、消失だけで取りやめと判断しない。 https://yotei.ember-w.com/events/2026-12/

### 参考・事務所主催本文で確認

- LIVESTAR 東京23区ビジョン広告掲載イベント（2027年1月）：2027/1/1 00:00〜1/31 23:59。12/17公開本文を取得。Pocochaは所属登録後2か月以内・2026/12/1以後配信開始、ページ開設時点基準。自動エントリ。開始60日以内C帯到達と期間中80時間の両方で全員掲載対象、過去実績遡及なし。掲載場所・期間等は個別案内、写真・アンケート提出が必要。TikTok条件と混同しない。 https://livestar-tokyo.co.jp/tokyo-23wards-vision-ads-january-2027/

### 未確認・保留

- NEXT松井祐香里オーディション特別企画：12/17 13時DeNA発表本文を通常HTTPSで確認。12/20ほくりくアイドル部定期公演配信を新たに確認したが開始終了時刻は告知待ち。トーク・絶好調W連動配信を約1年間実施。テレビ放送期間2026/12〜2027/12と募集12/16〜1/20をPococha配信の開催期間に転用しない。同一発表PR TIMES転載は独立裏付けに数えない。 https://dena.com/jp/news/5497/ ・ https://prtimes.jp/main/html/rd/p/000000275.000013971.html ・ https://www.pococha.com/ja-jp/lp/mro-hokuriku-idol-202612
- X/Instagram/YouTube・事務所・個人公開投稿は日付・Voice-1・プライズ名を横断検索したが、新しい動画説明欄・直接SNS本文を確認できた範囲に加えない。誕生日ランキング終了、321締切矛盾、Kimono MUSE #3リンク開催回矛盾、Rain Tree翌年視聴条件差異は前回から保留を継続。アプリ内のみの参加画面・重要通知は取得不可。新着・変更・取りやめの全件網羅は保証できず、取得漏れ範囲を次回へ繰越。

## 2026-12-17（日本時間）

### 参考・横断再照合

- 12/17 00:01開始回。既定ブランチb531af5e9f162c0951035aa8dc57ae4de3070ee1、AGENTS・既存資料・CODEMAP/HANDOVER・公開ビルド・自動更新経路を照合。PR244の先頭265c377f28f0aadc6fcd4c2f5c4a184d2b452e2fは未マージ・レビュー0件。直近の既定ブランチ資料保存成功PR241（12/14 12:07日本時間）の24時間前まで重ねて検索し、PR内の12/15〜16記録も照合。Pococha運営公式の新しい開催期間・変更・中止の確定は0件。半日履歴・既存候補を保全し、重複PRや入力の二重登録なし。
- 公式note本文で20Starsリスナーミッションは本日23:59終了、申込不要・ライバー別集計・背景3段階・受取12/23 23:59を再確認。S帯本戦も今日23:59:59終了という既存公式記録を維持。AB等は12/16終了、Voice-1申込12/16 23:59は経過。既存開催行は追加しない。 https://report.pococha.com/n/n6bfccb14eefa ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- 今日の楽器演奏王00:00〜23:59:59は既存公式画像確認を維持、今回はLP検索取得が0行で画像再確認とは数えない。明日12/18は癒し王・Voice-1開始、聖恋LIVE19時開始（終了時刻保留）、12/19〜21 Rain Tree後半、12/25 Celebration Partyは既存記録を継続照合。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- EMBER本文は12/15 19:39版131件。今日12:00〜23:59のデビューぽこトレ（E1〜D3）・ピンキの前髪クリップ（D3〜S6）、明日のファミリー繁栄 お守りプロフィール（D3〜S6）は既存の第三者候補。新人戦・Kimono MUSE・Music Pococha等の同じ開催は再登録せず、参加方法・賞品詳細を推測しない。 https://yotei.ember-w.com/events/2026-12/
- 公式サイト/note・イベントLP、LIVESTAR/321事務所、個人note・Instagram・YouTube関連・公開カレンダーを横断検索。りさこnoteは検索に本文相当の抜粋があるが、直接openは取得エラー。Celebration Party時刻などを抜粋から採用しない。YouTube個人チャンネルの広告掲載投稿は検索のみで、過去イベントの新しい開催回とは扱わない。X/Instagram直接本文、アプリ内お知らせ・参加画面、動画説明欄の追加確認は得られず継続保留。 https://note.com/25risa25/n/ncd47a585baa1 ・ https://www.youtube.com/channel/UCvxg9m6Uhy9OiSei9kOTNSg ・ https://321.inc/event

### 参考・事務所主催本文で確認

- クリスマス スキンケアプレゼントイベント（LIVESTAR）：12/21 00:00〜12/27 23:59。12/14付主催記事本文を確認。PocochaはLIVESTAR所属で12/17時点の配信開始済み〜D2が対象、フォーム申込も12/27 23:59締切。Pococha側は期間内2万pt以上の達成者を順位付けし、1〜2位は3点、3位は2点、4〜6位は1点の韓国ボディーケア用品。商品はランダム、連絡発送は1/4以降。TikTokとは別順位、達成者全員への配布ではない。Pococha運営公式確認やランク一般開放と混同しない。 https://livestar-tokyo.co.jp/christmas-skincare-present-event-2026/

### 参考・昼の再確認

- 12/17 11:59開始回。既定ブランチf819b0b493d05eef03217eb6d3de8b4c5bbd2646、AGENTS・CODEMAP/HANDOVER・既存入力/生成経路を再確認。PR244は先頭16cb402d9bd8b206624954bf2fa901aada8f46e2・未マージ・レビュー0件。直近の既定ブランチ資料保存成功PR241（12/14 12:07日本時間）の24時間前まで重ね、PR内の前回記録も参照して重複を避ける。公式note先頭、EMBER12/15 19:39版131件、321一覧に新開催日程の確定追加なし。 https://report.pococha.com/ ・ https://yotei.ember-w.com/events/2026-12/ ・ https://321.inc/event
- 今日終了の20Stars S帯とリスナーミッション、楽器演奏王、今日12:00開始のデビューぽこトレ/ピンキ候補は前回記録維持。明日Voice-1・癒し王・聖恋LIVE19時、12/19〜21 Rain Tree現地企画を再照合。DeNA記事本文でファミリー申請条件の12/18 23:59時点5Kを再確認。翌年ウォッチパーティーの対象については既存の現行LPと旧記事の矛盾記録を維持し、古い条件を上書き採用しない。 https://report.pococha.com/n/n6bfccb14eefa ・ https://dena.com/jp/news/5484/ ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612
- LIVESTARスキンケア企画の期間・D2までの対象・2万pt・プライズを主催本文再確認、同じ開催として既存記録へ集約。個人note/Instagram/YouTube関連、日付・出演者・プライズ別表記の横断検索も実施。X直接本文・アプリ内通知・新規動画説明欄は追加確認に至らず。SNS転載は発見経路としてのみ扱い、独立した公式裏付けには数えない。 https://livestar-tokyo.co.jp/christmas-skincare-present-event-2026/

### 未確認・保留（昼の新規確認）

- NEXT 松井祐香里オーディション 特別企画：SNS転載本文から公式LPへ追跡し、公開HTML埋込画像f2d5540a-b43e-4586-ac08-2821aca0c3fe.png全体を実視認。特別ライブ・メンバーリレー等のPococha配信を案内、配信アカウントはNEXT松井祐香里オーディション。画像の第1次募集12/16〜1/20は出演者募集の期間で、Pococha配信企画の開始終了とは区別。応募資格は2027/4/1時点12〜30歳・北陸在住または居住可能な方、応募はリンク先主催サイト。主催応募ページは取得エラー、個別配信日時・参加方法詳細・視聴プライズは記載を確認できず、カレンダーの確定開催行には追加しない。 https://www.pococha.com/ja-jp/lp/mro-hokuriku-idol-202612 ・ https://hkrk.jp/next-audition/ ・ https://www.pococha.com/ja-jp/app/users/057e535c-aa36-4025-bc06-5e9b8bd571f4
- 誕生日アイテムランキング12月編の2026年12月終了案内は、公開SNS転載の検索断片で発見。公式X原文と直接LP本文での終了確認には至らず、運営公式確定や321等の事務所誕生日イベント終了と混同しない。やぎ座アイテム復刻12/22〜1/19・新ポコガチャも転載本文にあるが、アプリ内企画の正式期間は直接資料で継続照合。 https://www.teapawt.net/pococha_jp ・ https://www.sotwe.com/pococha_jp

## 2026-12-16（日本時間）

### 参考・横断再照合

- 12/16 11:58開始回。既定ブランチ992ac1d6475b2fea020e4e113f5d51e0477168d0、AGENTS・CODEMAP・HANDOVER・既存保存資料と公開ビルド対象を再確認。PR244の先頭3a99ea15c361d750e80986e23ace63114c65c9e9は未マージ・レビュー0件。直近の既定ブランチ反映成功PR241（12/14 12:07日本時間）の24時間前、12/13昼まで重ねて検索。PR内の12/15記録も照合し、同一開催を再登録しない。新しい公式開催期間・変更・中止の確定0件。
- 今日の重要締切はVoice-1エントリー23:59。公認ボイス対象・音声提出、12/18 10:00〜12/20 23:59の既存公式画像確認を維持。今回の公式LP HTMLは同じvoice1gp_main_v9.pngを参照、画像再実視認とは数えない。公式note先頭はVoice-1・ポイントプライズのまま。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12 ・ https://report.pococha.com/
- POCO LAND公式本文で20Stars AB/Voice B1〜S6は本日23:59:59終了、S1〜S3/S4〜S6は12/17 23:59:59終了と再確認。C/D/Voice C/Dは12/15終了。今日歌うま王、明日楽器演奏王の既存公式日程、12/18以後Voice-1・聖恋・Rain Tree、12/25 Celebration Partyも既存資料参照。 https://report.pococha.com/n/nbf2c1188a729 ・ https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- EMBER本文は12/15 19:39版131件。今日のクッキー菓子詰め合わせ12:00〜23:59（D3〜S6）、Kimono MUSE #3決勝12/16 18:00〜12/20 20:59（E1〜S6）は既存第三者候補。Kimono公式noteは決勝12/16〜20を本文再確認したが、リンク先の別開催回との矛盾を解消したとは数えず、対象・時刻を推測しない。 https://yotei.ember-w.com/events/2026-12/ ・ https://report.pococha.com/n/nf5f06dfb80cb
- LIVESTARのクリスマス配信応援企画は主催本文を再読。12/13 00:00〜12/22 23:59、申込も12/22 23:59、12/8時点B以上・4時間配信・紐付いた所属アカウントが条件。B10万/A15万/S20万ptで1000円、上位3名は追加5000/4000/3000円という既存条件を維持。Pococha運営公式と区別。 https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/
- 321一覧の新規先頭は1月誕生日企画のまま。個別ページは今回は検索ツールで取得エラー、前回の12/31締切05:59/14:59の矛盾が訂正されたとは判断しない。個人りさこnoteも本文取得エラー。X・Instagram・YouTube関連、日付・ボイス・プライズ名で追加検索したが、新しい直接本文・画像・動画説明欄の裏付けなし。アプリ内の参加画面・重要通知は取得不可。検索断片や転載SNSを公式本文・独立裏付けとして数えない。取得漏れ範囲は継続照合。 https://321.inc/event ・ https://321-event.vercel.app/e/birthday-event-2027-january ・ https://note.com/25risa25/n/ncd47a585baa1
- 両出典資料はPR244に継続保存し、既定ブランチ・公開カレンダー・Claude Code側取得の確認とは区別する。 https://github.com/Yoshi2026s/poco-meter/pull/244

## 2026-12-15（日本時間）

### 公式本文で確認

- WHITE SCORPION 香港公演 出発前リレー配信：11/10〜11/18。全5回のメンバー配信。公式12/9記事で実施済みを確認。 https://www.pococha.com/en-us/news/4l_mrdauy-o
- WHITE SCORPION 香港公演 現地オフショット投稿と現地配信：11/20〜11/22。香港公演公式ファミリー限定。公式12/9記事で実施済みを確認。 https://www.pococha.com/en-us/news/4l_mrdauy-o
- WHITE SCORPION 香港公演 ウォッチパーティー：12/9〜12/15。香港公演公式ファミリー限定、全5回のライブ映像視聴企画。加入申請は11/18 23:59終了、同時視聴上限500名。 https://www.pococha.com/en-us/news/4l_mrdauy-o
- Voice-1グランプリ カワボ部門：12/18 10:00〜12/20 23:59。公認ボイスライバー対象、録音音声を添えて12/16 23:59までにエントリー。投票と審査によるランキング、称号・上位3名の公式YouTube紹介とタイムラインバナー掲載。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- Voice-1グランプリ イケボ部門：12/18 10:00〜12/20 23:59。公認ボイスライバー対象、録音音声を添えて12/16 23:59までにエントリー。投票と審査によるランキング、称号・上位3名の公式YouTube紹介とタイムラインバナー掲載。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- Voice-1総選挙：12/18 10:00〜12/19 23:59。エントリー不要、投票したライバー人数を部門別に集計するリスナー企画。3人・7人到達称号と人数ランキング称号。12/20の投票は人数対象外。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- Voice-1 ボイスリスナー限定プレゼントキャンペーン：12/18 10:00〜12/19 23:59。SMS認証済みで11/1〜12/16に公認ボイス配信を1回以上視聴した方に、各日カワボ・イケボの投票アイテム各3個を配布。当日限り有効。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12

### 参考・確認経路と重複照合

- 12/15 00:04開始回。直近保存PR241・62648faaadf1bc31fc29653604ab47accf471b0e（12/14 12:07日本時間）の24時間前、12/13昼まで重ねて検索。期間外の開催中・翌月予告も照合。既定ブランチ(root) 68743c75775240224d67cf3e9393297b7d0d33a7、AGENTS・既存資料・入力・公開ビルドを確認、開始時の開いているPR0件。半日履歴保全、今回公式本文・画像で新規に記録する開催は上記7件（部門・別企画を区別）。既存28候補を再登録しない。
- Voice-1公式noteからLPを追跡。note通常表示は取得エラー、公開note API本文のLPリンク、公式LPの公開埋込データ内告知画像voice1gp_main_v9.png全体を実視認。ファーストラウンド12/18 10:00〜12/19 23:59、上位50%の音声審査12/20 00:00〜19:59、最終決戦12/20 20:00〜23:59。部門変更不可、通常イベントptとは別集計、他イベントと掛け持ち可。審査上位30%は専用アイテム対象。 https://report.pococha.com/n/n3c9c4056a7d6 ・ https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- WHITE SCORPION公式ニュースは検索ツールでは本文0行、公開HTMLの埋込news.bodyを実読。記事公開12/9 18:00:06日本時間。ウォッチパーティー出演は12/9 CHOCO・HANNA、12/10 ALLY・AOI、12/11 ACO・NATSU、12/14 NAVI・NICO、12/15 CHOCO・MOMO。各開始終了時刻は記事に記載なく配信アカウント告知参照。Rain Treeとは別企画で混同しない。 https://www.pococha.com/en-us/news/4l_mrdauy-o ・ https://www.pococha.com/ja-jp/lp/ws-hongkong-202611
- 今日の既存公式はギャル王00:00〜23:59:59、20Stars C/D/Voice C/Dが23:59:59終了。今後は12/16歌うま王と20Stars A/B/Voice B1〜S6終了、12/17楽器演奏王と20Stars S帯終了、12/18以後Voice-1・聖恋LIVE・Rain Tree企画、12/25 Celebration Partyを既存履歴と照合。変更や取りやめを示す新根拠なし。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event ・ https://report.pococha.com/n/nbf2c1188a729
- EMBER本文は12/11 19:33版131行のまま。今日のポコリンミニ ヌヌ12:00〜23:59・D3〜S6、新人戦12/15 12:00〜12/18 23:59・D1〜S6は既存の第三者候補。開催回を同定した追加・変更なし。 https://yotei.ember-w.com/events/2026-12/
- LIVESTAR事務所本文を再読。クリスマス抽選券企画は12/1 00:00〜本日12/15 23:59、申込も同時刻締切。11/29までにD以上、イベントpt15000/60000でノーマル/プレミア1枚、景品100枠、抽選12/23を維持。Pococha運営公式確認とは区別。 https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/
- 公式サイト・note・イベントLP、事務所LIVESTAR/321、個人note、EMBER、X/Instagram/YouTube関連の横断検索。検索転載SNSは独立裏付けや公式本文確認と数えない。X・Instagramの直接本文、アプリ内お知らせ・個別エントリー画面、YouTubeの新規説明欄までは確認に至らず。取得漏れ範囲は次回へ繰越。前回PR241のPages49203166190成功を確認。 https://github.com/Yoshi2026s/poco-meter/actions/runs/49203166190

### 未確認・保留

- 20Starsの新しいポイントプライズ案内は公開note API本文で確認。必要ポイントはアプリ内お知らせ＞重要の個別通知参照という案内。添付プライズ画像は今回実視認していないため、条件・数値・賞品の追加確定なし。 https://report.pococha.com/n/nbc64e21250b3
- Voice-1のエントリー開始時刻12/11 12:00は検索SNS断片のみで、LP画像は12/11の日付のみ。開始時刻は採用しない。参加ランク範囲・最終決戦アイテム利用条件の細部はアプリ画面も含め継続照合。WHITE SCORPION各回の時刻、聖恋終了時刻、Kimono MUSEリンク先開催回矛盾、321締切矛盾は保留を維持。

### 参考・昼の再確認

- 12/15 12:04開始回。既定ブランチ6591a0cb6f8d3f78d448e21c1313f1fdf115c32a、前回PR244は未マージ・レビュー0件。既定ブランチでの直近資料保存成功PR241（12/14 12:07日本時間）の24時間前まで重ね、12/13昼以降を検索。前回の7開催行は同じPRに保持、重複PR・旧入力への二重登録なし。AGENTS・CODEMAP・HANDOVER・公開ビルド対象を再確認。新しいPococha公式の開催期間確定・変更・中止は0件。
- 公式note先頭はVoice-1とポイントプライズのまま。POCOLAND公式本文で20Stars C/D/Voice C/Dは本日23:59:59終了、AB/Voice B1〜S6は12/16、S帯は12/17終了と再確認。既存の各開催行に集約。ポイントプライズは12/14 19:01公開記事の本文と画像を別々に扱い、必要ptのアプリ内個別通知は未取得。 https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/nbc64e21250b3
- ポイントプライズ案内の公式画像2枚を今回実視認。ライバー向けは必要pt達成で枠限定アイテム利用権・プロフ背景3段階、必要ptはステージ別でアプリ通知参照。リスナーは既存12/11 12:00〜12/17 23:59のミッションで3333/11111/55555アイテムpt、ライバー別集計・合算不可・受取操作必須という既存本文と一致。同じミッションの開催行は追加しない。 https://report.pococha.com/n/nbc64e21250b3
- Voice-1公式LPは同じvoice1gp_main_v9.png参照。今回HTMLの画像URLを照合し、画像の再実視認とは数えない。申込12/16 23:59締切・12/18開始の前回公式画像確認を維持。 https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- EMBERは12/11 19:33版131件のまま。今日12:00開始のポコリンミニ ヌヌ（D3〜S6、本日23:59終了）、新人戦（D1〜S6、12/18 23:59終了）は既存候補。明日クッキー菓子詰め合わせ12:00〜23:59（D3〜S6）、Kimono MUSE #3決勝12/16 18:00〜12/20 20:59（E1〜S6）も候補を維持し、後者の公式記事リンク開催回矛盾は解消根拠なし。 https://yotei.ember-w.com/events/2026-12/
- LIVESTARクリスマス抽選券企画本文で本日23:59の集計・申込締切を再確認。12/23抽選のMCにYusuke・間瀬翔太が記載された点を追加記録、開始時刻・配信先は継続確認。別開催として追加しない。321一覧にも新開催回の確定なし。 https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/event
- MARU LIVE公式note（12/8 19:06公開）の事務所内クリスマス大抽選会を本文確認。エール集計12/1〜12/25 21:00、申込締切12/25 21:00。所属ライバー枠の20K/30K/40K/48K到達で抽選券2/5/10/25枚、複数枠の合算可、所属ライバーがフォームで代理申込。抽選12/26はしの丸Pococha枠、開始・終了時刻は記載なし。Nintendo Switch 2・宿泊ギフト・AirPods等計12賞品、受取1人1点・当日視聴必須ではない。Pococha運営公式ではなく事務所主催の本文確認として保持、終了時刻未定のため公式開催行や候補表には追加しない。 https://note.com/marulive21/n/n841085393e41
- 個人りさこnoteは検索に掲載されるが本文取得エラーで確認扱いにしない。X・Instagram直接本文、アプリ内お知らせ、YouTube新規説明欄は取得に至らず。SNS転載断片は独立裏付けにしない。公式・事務所・個人・公開カレンダーを検索し、旧未取得範囲は次回へ繰越。 https://note.com/25risa25/n/ncd47a585baa1

### 参考・夜の再確認

- 12/15 23:55開始回。既定ブランチ992ac1d6475b2fea020e4e113f5d51e0477168d0、PR244は未マージ・レビュー0件。両資料の既定ブランチ最新記録日は12/14、最後の反映成功PR241の24時間前（12/13昼）まで重ねて検索。PR内の12/15昼記録も照合し重複追記を避ける。AGENTS・CODEMAPの経路を維持し、他者の公開版更新は今回の出典更新と分ける。
- 公式note先頭はVoice-1とポイントプライズのまま。POCOLAND公式本文の20Stars C/D/Voice C/Dの本日23:59:59終了、AB等の12/16・S帯の12/17終了を再確認。今日ギャル王、明日歌うま王は既存公式日程。Voice-1の申込12/16 23:59・12/18開始を維持。新しいPococha運営公式の開催期間確定・変更・中止は0件。 https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://www.pococha.com/ja-jp/lp/voice-1-gp-2026-12
- EMBER本文が12/15 19:39版へ更新、131件。明日のクッキー菓子詰め合わせ12:00〜23:59・D3〜S6、Kimono MUSE #3決勝12/16 18:00〜12/20 20:59・E1〜S6は既存候補。公式noteの決勝12/16〜20は本文再確認したが、準決勝リンクの開催回矛盾の解消は確認に至らず、時刻と対象ランクは第三者候補として区別。新しい候補表の重複生成なし。 https://yotei.ember-w.com/events/2026-12/ ・ https://report.pococha.com/n/nf5f06dfb80cb
- LIVESTAR抽選券企画は本日23:59の集計・申込期限を本文再確認、既存記録維持。321一覧に12/15付の2027年1月誕生日企画が新掲載。下記の締切矛盾ごと保存。X/Instagram・YouTube関連の横断検索は行ったが直接本文・動画説明欄の新規裏付けは追加できず、検索断片を確定事実にしない。アプリ内の通知・個別参加画面も継続して閲覧不可。 https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/event

### 未確認・保留（夜の追記）

- BIRTHDAY EVENT 2027・1月回：事務所公式321一覧から個別本文を確認。開催2027/1/1 00:00〜1/31 23:59、321所属の1月生まれPococha/TikTokライバー対象。公式LINEから届くフォームで申込。Pocochaは1月誕生日アイテム1080cを1個以上でカード・ステッカー、月間100位以内でキーホルダー・くじ1枚、30位以内でぬいぐるみ・くじ2枚等。合同イベントpt1位は配信継続条件付きAWARD招待。申込締切はページ上部・下部05:59、参加方法・注意事項14:59と同一12/31内で矛盾。採用締切を決めず主催確認待ち。Pococha運営公式確認とは区別し、旧12月回とも分離。 https://321-event.vercel.app/e/birthday-event-2027-january ・ https://321.inc/event

## 2026-12-14（日本時間）

### 参考・横断再照合

- 12/14 00:02開始回。直近保存PR239・5e626d161c9e05682bcf1e6ac5fb57e78512163a（12/13 12:06日本時間）の24時間前まで重ね、12/12昼以降を起点に検索。開催中・翌月予告は告知日によらず再確認。既定ブランチ(root) c7edf8acb87170ddd2e53ce6ef9080f5693e527a、AGENTS.md・CODEMAP・HANDOVER・既存入力・自動更新経路・公開ビルドを確認、開いているPR0件。前回保存2資料と生成・Pages成功を照合し半日履歴を保全。今回、新しいPococha公式の開催期間・変更・中止の確定0件。
- 今日00:00〜23:59:59のあなたが〇〇王2026年冬リアクション王は前回公式画像の開催行を維持。ランク判定12/13 20:00は経過、エントリー不要・王アイテム集計、ライバー上位20名/リスナー上位100名称号・背景等の既存条件。明日はギャル王00:00〜23:59:59。公式LP公開HTMLの埋込データの画像URLは前回と同じ（LP.png・80551751719b8ff7e6d1f2eb37de9dcf）。今回は画像再実視認とは数えない。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- 20StarsはC/D/VoiceC/Dが12/15、A/B/VoiceB1〜S6が12/16、S1〜S3/S4〜S6が12/17各23:59:59終了。受付終了済み。リスナーミッション12/11 12:00〜12/17 23:59・エントリー不要・ライバー別集計・背景3段階・受取12/23 23:59は本文再確認。Celebration Partyリスナーミッション12/25昼12:30〜13:45/夜18:15〜19:30・受取12/31 23:59と公式カレンダー更新履歴12/10も既存記録を維持。新開催行の重複追記なし。 https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa ・ https://report.pococha.com/n/n2298c8b3c112 ・ https://report.pococha.com/n/n803868883e7d
- EMBER本文は12/11 19:33版131行のまま。今日開始のデビューぽこトレ12:00〜23:59（E1〜D3）、MISS/MRS HIMEJI審査12:00〜12/20 21:59（各E1〜S6）は前回候補が公開event-daysに各1件。12/15以降の非POCOLAND掲載を開催日・名称と既存資料/公開データで照合し、同じ開催の入力がない28件を下表で補足。これは新規告知28件を意味しない。Music Pococha Live in NAGOYA・レトロ着物撮影会・熊本駅広告・年末年始ぽこチャレ等の既存行は保持、同じ開催を再登録しない。POCOLANDの部門細分は既存統合公式行を参照。131行すべてを公式ID照合済みとは数えない。 https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- LIVESTAR抽選券企画は12/15 23:59開催/申込終了、Pocochaイベントpt15000/60000でノーマル/プレミア1枚、合計100枠・抽選12/23という既存本文。配信応援12/13〜22・12/22 23:59申込締切、12/8時点B以上・4時間配信等の本文条件も継続。321一覧も再読し新しい開催回の確定なし。個人ももの12/4noteは週間目標でありイベント告知とは扱わない。 https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://321.inc/event ・ https://note.com/pococha00224850/n/n011ba32d3071

### 第三者カレンダーで確認した候補

出典本文：https://yotei.ember-w.com/events/2026-12/ （12/11 19:33版、12/14確認）。公式ID・エントリー条件/締切・個別プライズの獲得条件は保留。同名の別開始日を保持。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| ポコリンミニ ヌヌ | 12/15 12:00〜23:59 | D3〜S6 |
| 新人戦 | 12/15 12:00〜12/18 23:59 | D1〜S6 |
| 甘いクッキーのプレゼント♪ クリスマス菓子詰め合わせ | 12/16 12:00〜23:59 | D3〜S6 |
| デビューぽこトレ | 12/17 12:00〜23:59 | E1〜D3 |
| ピンキの前髪クリップ | 12/17 12:00〜23:59 | D3〜S6 |
| ファミリー繁栄！お守りプロフィール | 12/18 12:00〜23:59 | D3〜S6 |
| 復刻版 Blooming Flowersプロフィール ポインセチア編 | 12/19 12:00〜12/21 23:59 | D1〜S6 |
| 【ブロンズ・シルバー】はじめてのオリジナル楽曲制作 | 12/19 12:00〜12/22 23:59 | D1〜C3 |
| イベント限定アイテム 似顔絵バルーン-気まぐれにゃんこ 三毛猫編- | 12/19 12:00〜12/23 23:59 | B1〜S6 |
| Music Pococha! 〜オリジナル曲 for vocals〜 | 12/19 12:00〜12/25 23:59 | B1〜S6 |
| デビューぽこトレ | 12/21 12:00〜23:59 | E1〜D3 |
| 新人戦 〜決勝戦〜 | 12/21 12:00〜12/23 23:59 | D1〜S6 |
| プロフィール背景 My Feeling Profile | 12/22 12:00〜23:59 | D1〜C3 |
| プロフィール背景 POCOTOMO | 12/22 12:00〜12/26 23:59 | D2〜C3 |
| クッションブランケット：ウト | 12/23 12:00〜23:59 | D3〜S6 |
| デビューぽこトレ | 12/24 12:00〜23:59 | E1〜D3 |
| ポコリン（ミニ）ランキング_ワハ | 12/24 12:00〜23:59 | D3〜S6 |
| 推しお守り | 12/25 12:00〜23:59 | D3〜S6 |
| プロフィール背景 感謝 | 12/26 12:00〜23:59 | D3〜S6 |
| 【ブロンズ1〜シルバー3ランク】はじめてのオリジナル楽曲制作 | 12/26 12:00〜12/29 23:59 | D1〜C3 |
| オリジナル写真集を作ろう！ | 12/26 12:00〜12/30 23:59 | A1〜S6 |
| ウコンの力 | 12/27 12:00〜23:59 | D3〜S6 |
| Lucky charm コレクション 昇り龍プロフィール | 12/27 12:00〜12/29 23:59 | D1〜S6 |
| デビューぽこトレ | 12/28 12:00〜23:59 | E1〜D3 |
| ポコリン（ミニ）ランキング_アントニオ | 12/28 12:00〜23:59 | D3〜S6 |
| 【ゴールド1〜ダイヤモンド6ランク】はじめてのオリジナル楽曲制作 | 12/29 12:00〜12/31 23:59 | B1〜S6 |
| キックインセレモニー出演権 | 12/29 12:00〜12/31 23:59 | C1〜S6 |
| ブーディーのフェイス巾着 | 12/30 12:00〜23:59 | D3〜S6 |

### 未確認・保留（参考・追加確認と繰越）

- 聖恋放送直前スペシャルLIVEは、12/11付の東日本放送公式番組ページ本文で12/18 19:00開始、Pocochaとtopoのコラボ、出演伊藤雨音・八重樫美伊咲・柳堀花怜・吉本此那を確認。前回の転載表示/検索のみから主催公式本文へ裏付けが進んだ。終了時刻・アプリ内配信アカウント・参加条件・プライズは追加確定なし、開催期間が完結しないため公式開催行へ入れない。23:15は地上波ドラマ開始で配信終了とは扱わない。topoトップの番宣動画の配信年表示はこのLIVE開始日には転用しない。出演者ブログは再取得不可。 https://www.khb-tv.co.jp/khb/topo/seiren/2026/index.html ・ https://topo-tv.jp/ ・ https://bokuao.com/blog/detail/21872
- Kimono MUSE note公開API本文の#3決勝12/16〜20と、リンク先HTMLの#2準決勝festivalId1001227050は引き続き不整合。別開催の時刻・条件を流用しない。 https://report.pococha.com/n/nf5f06dfb80cb ・ https://note.com/api/v3/notes/nf5f06dfb80cb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050
- Rain Tree公式LPの公開画像URLは前回同一。前回実視認した現行LPのウォッチパーティー誰でも視聴OKと旧DeNA本文のファミリー限定の相違記録を維持、今回は新しい画像確認とは数えない。各回の個別時刻は引き続き保留。321誕生日締切・しゃべくりAWARD交通費年表記の不整合も繰越。 https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321.inc/event
- X・Instagram・YouTubeを日付・出演者・別表記等で横断検索。直接SNS本文/画像、動画説明欄、アプリ限定条件の追加取得なし。検索のみと本文確認を区別し、告知消失から中止とは判断しない。HAISHIN LAB不使用。

### 参考・昼の再確認

- 12/14 12:04開始回。前回PR240・480d0f50412678001a995f2b6f59edd50b4329a3保存の24時間前まで重ねて確認。既定ブランチ9a454216cda15b669befb87ce6904a213c6c0c64・AGENTS.md・既存資料・公開ビルド・関連PR（未マージ0件）を照合。公式noteトップ最新はCelebration Partyのまま。EMBERは12/11 19:33版131件で追加確定なし。前回28候補の保存・公開成功を維持し重複追記なし。今日リアクション王、デビューぽこトレ・MISS/MRS HIMEJI、明日ギャル王・ヌヌ・新人戦は既存開催を参照。今回検索で新しい公式開催・変更・中止の確定0件。SNS直接本文/画像・動画説明欄・アプリ限定条件は追加取得なし、既存の保留を繰越。 https://report.pococha.com/ ・ https://yotei.ember-w.com/events/2026-12/ ・ https://www.pococha.com/ja-jp/lp/2026-winter-king-event

## 2026-12-13（日本時間）

### 公式本文で確認

- Celebration Party リスナーミッション 昼：12/25 12:30〜13:45。エントリー不要。対象ライバー枠のアイテム利用を集計、夜枠と同一ミッション。 https://report.pococha.com/n/n2298c8b3c112
- Celebration Party リスナーミッション 夜：12/25 18:15〜19:30。エントリー不要。対象ライバー枠のアイテム利用を集計、昼枠と同一ミッション。 https://report.pococha.com/n/n2298c8b3c112
- お正月ミッション：1/1〜1/8。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- Pococha 10th Anniversary ミッション：1/10〜1/10。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- Pococha 10th Anniversary ログインボーナス：1/10〜1/10。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- マンスリーエンタメ バブリー ミッション：1/13〜1/16。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- アイドル祭：1/19〜1/23。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- ポコガチャ2周年ミッション：1/30〜1/31。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- 節分ミッション：2/1〜2/3。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- バレンタイン ログインボーナス：2/8〜2/14。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- バレンタインミッション：2/12〜2/14。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d
- マンスリーエンタメ ヒーロー戦隊 ミッション：2/17〜2/21。2027年の公式カレンダー画像で日付を確認。 https://report.pococha.com/n/n803868883e7d

- あなたが〇〇王 2026年冬 リアクション王：12/14 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 ギャル王：12/15 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 歌唱王：12/16 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 演奏王：12/17 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 癒し王：12/18 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 おしゃべり王：12/19 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 爆笑王：12/20 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- あなたが〇〇王 2026年冬 カリスマ王：12/21 00:00〜23:59。エントリー不要、ランク別ランキング・対象王アイテムで集計。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event

### 参考・新着と横断照合

- 12/13 00:03開始回。直近の正本保存は12/10昼PR237・4b1d33fdcb422dad85c1964ec0fe89eca1a17557。24時間重ね12/9昼以降を起点に、開催中・今後も再確認。12/11〜12の調査保存記録は正本で確認に至らず、未取得範囲を繰越。既定ブランチ(root) ecf6fef561a8238b310ad5e1e476455cada828e3・AGENTS.md・CODEMAP・HANDOVER・入力・公開ビルド・関連PR（未マージ0件）を確認。半日履歴と既存データを保全。
- Celebration Party記事の投稿日は12/8 11:28。本文と掲載画像を実読。3段階は3,333／11,111／55,555アイテムptで各Lv.1〜3の応援リスナープロフ背景。複数ライバー分合算不可、20Stars分持越し不可。達成後は自分で受取操作、期限12/31 23:59。ランク制限の追加記載は確認なし。昼夜は同一開催の非連続時間帯として2行に分けたもので別ミッション2件とは数えない。 https://report.pococha.com/n/n2298c8b3c112
- 公式アイテムカレンダーは12/10更新履歴で2027年1月・2月を追加。12月・1月・2月の画像3枚を実視認。上記10予定は画像の日付のみ採用し時刻を補わない。詳細な対象ランク・申込期限・参加操作・プライズは個別告知待ち。12月のクリスマスログインボーナス12/19〜25、Pocochaクリスマス12/24〜25、ダービーミッション12/26〜28は既存開催と照合し重複行なし。画像転載なし。 https://report.pococha.com/n/n803868883e7d
- 今日12:00開始の20Stars S1〜S3/S4〜S6は12/17 23:59:59まで、エントリー期限12/12 01:59:59は経過。C/D/VoiceC/Dは12/15、A/B/VoiceB1〜S6は12/16終了。リスナーミッションは12/11 12:00〜12/17 23:59、受取12/23 23:59、背景3段階・エントリー不要。既存行を維持。 https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa
- LIVESTAR配信応援は今日12/13 00:00〜12/22 23:59、フォーム期限同時刻。連携所属アカウント・12/8時点B以上・4時間配信、S20万/A15万/B10万ptでギフト券1000円、上位3名追加5000/4000/3000円。抽選券企画12/1〜15・締切12/15 23:59・景品23/77計100枠・抽選12/23は継続。事務所公式として区別。 https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/
- EMBER本文は12/11 19:33版131行（前回127）。同名でも開始日が違う下記6件は保存資料・公開event-daysに同開催の行なし。20Stars/Generationsの各細分行は既存の公式統合行に重複登録しない。131行すべてを公式IDで照合済みとは数えない。 https://yotei.ember-w.com/events/2026-12/
- 321一覧、DeNA Rain Tree告知、個人noteも本文確認。Rain Treeリレー12/4〜18は継続。SNS・個人公開投稿を日付・別表記・出演者・プライズで検索し、直接本文・画像や動画説明欄を追加取得したものはない。検索抜粋だけで確定しない。 https://321.inc/event ・ https://dena.com/jp/news/5484/ ・ https://note.com/taiseisan/n/n09c74c37ca82

### 第三者カレンダーで確認した候補

出典本文：https://yotei.ember-w.com/events/2026-12/ （12/11 19:33版、12/13確認）。参加方法・締切・個別プライズ条件・公式IDは保留。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| ファミリーとおそろいが嬉しい！ちゅるんピンクプロフィール | 12/12 12:00〜12/16 23:59 | D3〜S6 |
| POCOTOMO プロフ for ブロンズ〜シルバー | 12/13 12:00〜12/17 23:59 | D2〜C3 |
| デビューぽこトレ | 12/14 12:00〜23:59 | E1〜D3 |
| MISS HIMEJI 2026 ファイナリスト Pococha審査 | 12/14 12:00〜12/20 21:59 | E1〜S6 |
| MRS HIMEJI 2026 ファイナリスト Pococha審査 | 12/14 12:00〜12/20 21:59 | E1〜S6 |
| 関西ウォーカー レポーター就任権 | 12/19 12:00〜12/23 23:59 | B1〜S6 |

### 未確認・保留（参考・繰越）

- Kimono MUSE #3の12/16〜20決勝とリンク先#2の対応矛盾、Rain Tree後半の個別時刻、321誕生日締切の本文内矛盾を繰越。今回それら個別詳細の再取得完了とは扱わない。X・Instagram直接本文／画像、YouTube説明欄、アプリ限定条件は取得範囲外。告知消失から中止とは判断しない。 https://report.pococha.com/n/nf5f06dfb80cb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050 ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december

### 参考・昼の横断再照合（12:00開始回）

- 前回保存PR238・29eda24e2532fa4f3a6f3e7ac513cedd37a53b19（12/13 00:08日本時間）の24時間前まで重ね12/12 00:08以降を起点に検索し、既存開催・翌月予告も再確認。既定ブランチ(root) d7a4b8bf816c49364b5963efcc97268d69257d29、AGENTS.md・CODEMAP・HANDOVER・関連PR（開いているPR0件）・公開ビルドを確認。前回PR238と生成・Pages成功、両出典資料の日付12/13を再読込。既存の半日資料・入力・履歴を保全。
- 公式〇〇王LPの公開HTML埋込データから告知画像を取得し全体を実視認、上記8日分を確認。全日終了秒は23:59:59。ランク判定は12/13 20:00、期間中配信者を自動対象とし通常イベントとの同時参加に制限なし。対象アイテム10/111/1080コインの利用コイン総数で日別集計。ライバーはS4〜S6・S1〜S3・A・B・C・D各上位20名に王称号、5千/2万/5万/10万ptで背景4段階。リスナー上位100名に王ナイト称号、500/3000/7000/10000利用コインで段階称号。累計称号条件も画像にあり。称号は終了後1週間以内目安で自動付与。タイムライン掲載は別の事前申込が必要、8日から1つ選択・掲載保証なし、申込期限は画像に明示なし。画像の転載なし。 https://www.pococha.com/ja-jp/lp/2026-winter-king-event
- 事務所公式本文で初確認：321ライバー限定 しゃべくりライバー決定戦-2027-、歌ライバー決定戦-2027-は各2027/1/13〜1/19（日付のみ）、申込期限1/11 14:59。321所属・顔出しで各雑談/歌を主とするライバー対象、V/Live2D対象外、2企画の併用エントリー不可。Pocochaイベントポイント等の合計ランキング、複数アプリ参加可。各1位AWARD表彰・リスナー3名招待・くじ3枚、2〜3位招待・くじ2枚、4〜10位くじ1枚。しゃべくり優勝は321CM出演、歌優勝はCMまたは東京ライバー祭りオープニングアクトを選択。LINE連携フォームから申込。ランク制限の記載なし。しゃべくり本文の優勝交通費説明のみAWARD2026表記が残り2027と不整合、当該年は保留。Pococha運営公式とは区別し公開用公式入力には混在させない。 https://321.inc/event ・ https://321-event.vercel.app/e/liver-talk2027-effs9v-9ed7m6-bbo92a-n6d18p-mnepaa ・ https://321-event.vercel.app/e/liver-sing2027-effs9v-9ed7m6-bbo92a-n6d18p
- 公式noteトップの最新はCelebration Partyのまま。POCOLAND本文・FAQを再読。今日開始S部門は12/13 12:00〜12/17 23:59:59、申込期限経過。Celebration Partyの昼A/B/C・夜S1〜S6、会場不参加時の当該イベント強制リタイア（20Stars/Generations入賞は維持）、参加者1万ダイヤを2027年1月中配布というFAQも参照。リスナーミッションの昼夜2枠は前回行を維持、再登録なし。 https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n1b6f3ddadd91 ・ https://report.pococha.com/n/n2298c8b3c112
- LIVESTAR配信応援12/13〜22は本文条件継続。EMBERは12/11 19:33版131行のまま、前回候補6開催は公開event-daysに反映。今日POCOTOMO12/13〜17、明日デビューぽこトレ12/14半日・MISS/MRS HIMEJI12/14〜20は第三者候補を維持。新しい同開催行は重複登録しない。個人ももの12/4公開note本文は週間目標でありイベント告知ではない。 https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json ・ https://note.com/pococha00224850/n/n011ba32d3071

### 未確認・保留（参考・昼の繰越）

- X直接本文・Instagram画像・YouTube説明欄は追加取得なし。Sotweの公式アカウント転載表示は第三者資料としてのみ参照、公式X本文確認とは数えない。そこから公式LPをたどって〇〇王の画像を確認。Rain Tree転載表示を起点に公式LPの公開HTML埋込データから画像を取得し、全体を実視認できた。ウォッチパーティー（2027年2月上旬頃〜・全8回）は誰でも視聴OK、リレー（12/4〜18・全8回・各45分）も誰でも視聴OKと公式画像で確認。DeNA11/26本文のウォッチパーティーのファミリー限定表記とは異なり、現行LPの対象を採用し旧履歴を保持。12/19〜21の現地オフショット・現地配信のみファミリー限定、配信1〜2回予定・個別時刻は未指定。12/18 23:59時点5Kエール級到達者が申請可能、公式アカウントの韓国公演公式ファミリーから参加申請・メッセージ送信、12/19 12:00まで順次承認。視聴人数上限あり。申請送信期限自体は明記なし。プライズ記載なし。公式LP本文画像へのアクセス復旧を確認し、画像は転載しない。原投稿日時・変更適用日は推定しない。 https://www.sotwe.com/pococha_jp ・ https://dena.com/jp/news/5484/ ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612
- 聖恋の12/18 19時コラボ配信（伊藤雨音・八重樫美伊咲・柳堀花怜・吉本此那）は転載表示で発見。出演者公式ブログは検索結果のみ、直接本文取得不可につき終了時刻・対象・参加条件・プライズを確定せず保留。転載画像・本文は保存しない。 https://www.sotwe.com/pococha_jp ・ https://bokuao.com/blog/detail/21872
- Kimono MUSE #3とリンク先#2の対応、321誕生日締切の矛盾、アプリ内限定条件は継続保留。HAISHIN LABの結果は使用せず、公式確認済み・事務所公式・第三者・検索のみを区別。

## 2026-12-10（日本時間）

### 参考・0時台の横断再照合

- 12/10 00:04開始回。直近保存PR234・8fd46ca4d3d445d4d2067bcbe8489fa60e0c1383（12/9 12:06日本時間）の24時間前まで重ねて検索。正本ad0da61286ce44bc23abb40e727bb61bbbb53b0a・AGENTS.md・既存入力・CODEMAP・公開ビルドを確認、開いているPRは0件。既存半日資料・履歴・自動更新経路を保全。
- 事務所公式の重要更新：LIVESTARクリスマス抽選券獲得イベント2026の景品一覧が本文・画像代替テキストに掲載。現在はプレミア全10種23枠・ノーマル全18種77枠、合計100枠。既存11/26確認記録の20・80から内訳が変更。選べるゲーム機・ディズニーペアチケット各1枠、Insta360 Link 2 Pro3枠、ノーマルのギフトカード1000円15枠・500円30枠等。画像の実視認とは区別し画像転載はしない。開催12/1 00:00〜12/15 23:59・フォーム締切同時刻、11/29までD以上・1人1アプリ1アカウント、抽選12/23という既存条件は継続。旧記録は履歴として保全し、本文現行内訳を採用。所属範囲・抽選開始時刻と配信先は追加確定なし。https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/
- 20Stars C1〜C3・D1〜D3・VoiceC/Dのエントリー締切は本日01:59:59、開催は12/11 12:00〜12/15 23:59:59。A1〜A3・B1〜B3・VoiceB1〜S6は12/11 01:59:59締切・12/12〜16開催、S1〜S3/S4〜S6は12/12 01:59:59締切・12/13〜17開催（各12:00開始・23:59:59終了）。リスナーミッションは12/11 12:00〜12/17 23:59、エントリー不要・ライバー枠ごとに集計・プロフ背景3段階・受取12/23 23:59という既存公式本文。重複入力しない。https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa
- EMBERは12/9 08:58版127件。今日12:00〜23:59のMy Feeling Profile（D1〜C3）・デビューぽこトレ（E1〜D3）は前回保存済みで公開event-daysに2件維持。今日終了のYamaha AG01（23:59、D3〜S6）、MISS/MRS HIMEJI審査（21:59、E1〜S6）は既存候補。明日開始のアニバーサリープロフ・オリジナル曲は保存資料と公開event-daysに同開始日の行がなく下表で補足。公式ID・参加方法・締切・プライズ条件の追加確定なし。掲載127行全部を公式ID照合済みとは数えない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- SKE48アフタートーク本日20:30は赤堀君江・太田彩夏・太田愛恵、終了時刻保留・アーカイブなし。Kimono MUSE公式note/API本文は#3準決勝12/5〜11・決勝12/16〜20のまま、リンク先HTMLはfestivalId=1001227050・#2準決勝で不整合継続。新日程・中止の確定なし。DeNA Rain Tree12/4〜18リレー配信、LIVESTAR配信応援12/13〜22、321一覧、個人note11/29更新も本文再確認。https://ske48.co.jp/news/detail/60709 ・ https://report.pococha.com/n/nf5f06dfb80cb ・ https://note.com/api/v3/notes/nf5f06dfb80cb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82

### 第三者カレンダーで確認した候補

出典本文：https://yotei.ember-w.com/events/2026-12/ （12/9 08:58版、12/10確認）。公式個別条件は保留。楽曲の12/3開始回とは日付で区別。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| 2月の記念日！アニバーサリーオリジナルプロフィール | 12/11 12:00〜12/15 23:59 | D3〜S6 |
| Music Pococha! オリジナル曲 for vocals | 12/11 12:00〜12/17 23:59 | B1〜S6 |

### 未確認・保留（参考・繰越）

- Rain Tree公式LP・321誕生日詳細は再取得不可。公式SNS・個人公開投稿を日付・出演者・別表記・プライズ名で横断検索したが、X/Instagramの直接本文・告知画像、YouTube説明欄・アプリ限定条件は追加確認に至らず。検索断片だけで確定せず、Kimono MUSEリンク・Rain Tree後半時刻・321締切の矛盾を繰越。告知消失から中止とは判断しない。HAISHIN LAB不使用。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december

### 参考・昼の再照合

- 12/10 12:04開始回。直近保存PR236・53bd5f3e2d1e69cd1f5d75890957ba109f56490b（12/10 00:07日本時間）の24時間前まで重ねて検索。既定ブランチ60a7f08e493a445d1b9ec9abf5b8ff4bb45ec220・AGENTS.md・既存入力・公開ビルド・関連PRを確認、未マージPR0件。今回新しい公式開催期間・変更・中止の確定0件、既存開催行の重複追記なし。
- 20Stars C/D/VoiceC/Dの申込期限12/10 01:59:59は経過。明日12/11 01:59:59締切はA1〜A3・B1〜B3・VoiceB1〜S6で、開催12/12 12:00〜12/16 23:59:59。S1〜S3/S4〜S6締切12/12 01:59:59・開催12/13〜17も既存条件。明日12/11開始のC/D/VoiceC/D（12:00〜12/15 23:59:59）、Generations連動、リスナーミッション（12:00〜12/17 23:59、エントリー不要・別ライバー分合算不可・背景3段階・受取12/23 23:59）を本文再確認。https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa
- EMBERは12/9 08:58版127件のまま。今日開始My Feeling Profileとデビューぽこトレの2件、前回追加した明日開始アニバーサリープロフ（12/11 12:00〜12/15 23:59・D3〜S6）とオリジナル曲（12/11 12:00〜12/17 23:59・B1〜S6）は公開event-daysに各1件。今日終了Yamaha AG01（23:59）・MISS/MRS HIMEJI審査（21:59）も既存候補として照合。申込方法・締切・個別プライズの追加確定なし。127掲載行全部を公式確認済みとはしない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- SKE48本日20:30の赤堀君江・太田彩夏・太田愛恵は既存日程、終了時刻保留・アーカイブなし。LIVESTAR抽選の現行23/77枠・合計100枠と景品代替テキスト、配信応援12/13〜22の条件も前回から変わらず。321一覧、DeNAのRain Tree12/4〜18リレー配信、個人note11/29更新も本文で照合。新しい開催行は登録しない。https://ske48.co.jp/news/detail/60709 ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://321.inc/event ・ https://dena.com/jp/news/5484/ ・ https://note.com/taiseisan/n/n09c74c37ca82
- Kimono MUSEは公開note API本文の#3準決勝12/5〜11・決勝12/16〜20、リンク先HTMLの#2準決勝・festivalId1001227050という不整合が継続。別開催の条件を転用しない。Rain Tree公式LP・321誕生日詳細は再取得不可。X・Instagram・YouTube・個人公開投稿を日付・出演者・別表記・プライズで横断検索したが直接SNS本文／画像・動画説明欄・アプリ限定条件の追加取得なし。未取得範囲と既存矛盾を繰越、検索断片だけで確定しない。https://report.pococha.com/n/nf5f06dfb80cb ・ https://note.com/api/v3/notes/nf5f06dfb80cb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050 ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december


## 2026-12-09（日本時間）

### 参考・昼の横断再照合

- 12/9 12:03開始回。直近保存PR232・7a84e91256ce5eed663a8dc655a69e78ecabd1ab（12/9 00:00日本時間）の24時間前まで重ねて検索。既定ブランチb7aa498d9ef41b7d50477a8b755125bb21748518・AGENTS.md・CODEMAP・既存入力・公開ビルドを確認、開いているPRは0件。前回2資料の反映履歴を保持し、同じ開催の重複入力を避ける。新しい公式開催期間・日程変更・中止の確定は0件。
- 公式noteトップの最新はKimono MUSE #3記事のまま。公開note API本文は準決勝12/5〜12/11・決勝12/16〜12/20、紹介ライバーはそら・さり・婀華音で前回と同じ。リンク先HTMLのfestivalId=1001227050・名称#2準決勝も変わらず、記事#3との不整合を保留。時刻・ランク・申込締切・個別プライズを別開催から流用しない。公式アイテムカレンダー本文も再確認し新日程追加の確定なし。https://report.pococha.com/ ・ https://report.pococha.com/n/nf5f06dfb80cb ・ https://note.com/api/v3/notes/nf5f06dfb80cb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050 ・ https://report.pococha.com/n/n803868883e7d
- EMBERは12/7 23:55版・127件のまま。本日12:00〜23:59のポコリンミニピンキ（D3〜S6）は公開event-daysに1件維持。今日23:59終了のbis・浜松駅広告（C1〜S6）、Music Pocochaオリジナル曲（B1〜S6）・ワンコーラス楽曲（D1〜B3）は既存候補。明日12/10開始の2件は前回文章で参照済みだが、公開event-daysに開始日一致の行なし。下表で入力書式を補足する。個別公式ID・参加方法・エントリー締切・プライズ獲得条件は追加確定なし。127件全部を個別公式確認済みとは数えない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- 20StarsのC/D/VoiceC/Dは12/10 01:59:59締切、A/B/VoiceB1〜S6は12/11 01:59:59、S1〜S3/S4〜S6は12/12 01:59:59締切。開催は各12/11〜15・12/12〜16・12/13〜17の12:00開始・23:59:59終了という既存公式条件。SKE48アフタートーク本日20:30は松川みゆ・南澤恋々、明日20:30は赤堀君江・太田彩夏・太田愛恵、終了時刻保留・アーカイブなし。https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709
- LIVESTAR抽選券は12/15 23:59まで開催・申込、景品発表12/9という既存本文案内を維持。今回本文から具体的景品一覧の追加確定には至らず、未発表とは断定しない。配信応援12/13 00:00〜12/22 23:59・同時刻申込締切、12/8時点B以上・4時間配信等も同じ。321一覧・DeNAのRain Tree12/4〜18リレー配信・個人note（11/29更新）を再読込し新日程の追加確定なし。個人記事や転載を独立した公式裏付けには数えない。https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://321.inc/event ・ https://dena.com/jp/news/5484/ ・ https://note.com/taiseisan/n/n09c74c37ca82

### 第三者カレンダーで確認した候補

出典本文：https://yotei.ember-w.com/events/2026-12/ （12/7 23:55版、12/9昼確認）。前回の文章参照に対応する入力行を補足。同名別開催と日付で区別。公式ID・申込締切・参加方法・プライズ詳細は保留。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| あなたの気分を教えて？ My Feeling Profile | 12/10 12:00〜23:59 | D1〜C3 |
| デビューぽこトレ | 12/10 12:00〜23:59 | E1〜D3 |

### 未確認・保留（参考・繰越）

- Rain Tree公式LP・321誕生日詳細は再取得不可。公式X・Instagram・YouTube、事務所・個人の公開投稿を日付・別表記・出演者・プライズで横断検索したが、直接SNS本文・告知画像・動画説明欄とアプリ限定条件の追加確認には至らず。検索結果だけで確定せず、Rain Tree後半の時刻・Kimono MUSEリンク・321締切矛盾を繰越。告知消失で中止とはしない。HAISHIN LABは不使用。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december

## 2026-12-08（日本時間）

### 参考・0時台の再照合

- 12/8 00:04開始回。直近保存PR228・8536f0dbddc641a41082db18b477514214949b02（12/7 12:03日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND、SKE48、DeNA、LIVESTAR、321一覧、個人note、EMBER本文を照合。新規公式開催期間・日程変更・中止の確定0件。同じ開催は重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- 本日12:00開始のポコリンミニココ（23:59まで、D3〜S6）とPOCOTOMOプロフforブロンズ〜シルバー（12/12 23:59まで、D2〜C3）は前回追加済み候補で公開event-daysにも2件維持。EMBERは12/6 09:47版127件のまま。きらぷるバタフライGothic編・もちエナガプロフィール（12/6 12:00〜本日23:59、D1〜S6）、TGCしずおかステージ出演権（12/4 12:00〜本日23:59、C1〜S6）は既存第三者掲載。参加方法・締切・プライズ詳細は追加確定なし、127件全部を公式確認済みと数えない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- 本日20:30のSKE48アフタートークは伊藤実希・奥野心羽、12/9 20:30は松川みゆ・南澤恋々、終了時刻保留。20StarsはC/D/VoiceC/Dが12/10 01:59:59、A/B/VoiceB1〜S6が12/11 01:59:59、S1〜S3/S4〜S6が12/12 01:59:59までの既存受付条件。開催は各12/11〜15、12/12〜16、12/13〜17の12:00開始・23:59:59終了。https://ske48.co.jp/news/detail/60709 ・ https://report.pococha.com/n/nbf2c1188a729
- LIVESTARクリスマス配信応援は12/13 00:00〜12/22 23:59・同時刻申込締切、本日12/8時点B以上・合計4時間・フォーム等という既存本文条件のまま。Rain TreeはDeNA本文の12/4〜18リレー配信・12/19〜21現地投稿等を維持。個人noteは11/29更新のまま、独立した公式裏付けに数えない。https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://dena.com/jp/news/5484/ ・ https://note.com/taiseisan/n/n09c74c37ca82

### 未確認・保留（参考・繰越）

- Rain Tree公式SNSの検索ミラーには後半4回の日程公開・12/9配信時刻等が現れるが、直接公式本文・画像は取得確認に至らず新日程として確定しない。関連検索と公式LP再取得でも裏付けに至らず保留。321誕生日リンク先も取得不可で既存の締切矛盾を維持。SNS直接本文・動画説明欄・アプリ限定条件・未取得告知画像は繰越、告知消失で中止としない。HAISHIN LABは使用しない。https://x.com/RainTree_RT ・ https://x.com/RainTree_1242 ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december

### 参考・昼の再照合

- 12/8 11:56開始回。前回0時台の取得範囲から24時間重ねて再確認。未反映PR229は今回マージし、既定ブランチの両資料を再読込して反映を確認。公式noteトップ・20Stars・SKE48・DeNA・LIVESTAR・321・個人note本文を再確認し、新しい公式開催期間の追加・変更確定は0件。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- EMBERは12/7 23:55版・127件。今日12:00開始のココミニとPOCOTOMOプロフ、今日23:59終了のきらぷるバタフライGothic・もちエナガ・TGCしずおかは既存候補と照合し重複追記しない。SKE48本日20:30と翌日20:30、20Stars各受付締切も0時台の記録から変更なし。127件全部を個別公式確認済みとは扱わない。https://yotei.ember-w.com/events/2026-12/

### 第三者カレンダーで確認した候補

出典本文：https://yotei.ember-w.com/events/2026-12/ （12/7 23:55版、12/8昼確認）。公式ID・エントリー方法と締切・プライズ獲得条件は保留。

| イベント名 | 開催期間（日本時間） | 対象ランク |
| --- | --- | --- |
| ポコリンミニ ピンキ | 12/9 12:00〜23:59 | D3〜S6 |

### 参考・昼の未取得範囲と繰越

- Rain Tree公式LP・321誕生日詳細は再取得不可。公式X・Instagramの直接本文／画像、YouTube説明欄、アプリ限定詳細は追加確認に至らず。検索抜粋やミラーのみの時刻を確定せず、Rain Tree後半日程と321締切矛盾を繰越。事務所・個人・SNS・カレンダーの横断検索では追加の確定情報に至らず、中止とは判断しない。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december


### 参考・23時台の公式記事・横断再照合

- 12/8 23:55開始回。直近保存PR230・e79e37ae04d25320cca64323507f209c36ca8ef1（12/8 11:59日本時間）の24時間前まで重ねて検索。既定ブランチdbd1c98cbd628d95dd9baafe4ad5e8f04153f43a・AGENTS.md・既存入力・自動更新経路・公開ビルドを確認。開いているPRは0件。半日資料と履歴を保持し、既存開催は再入力しない。
- 新しい公式note（12/8 11:19投稿）はKimono MUSE #3の準決勝12/5〜12/11、決勝12/16〜12/20を本文で案内。検索ツールのopenは取得不可だったが、公開HTMLと公開note API本文を直接取得し一致を確認。新規ライバー向け誌面モデル企画で、予選ブロック1位のそら・さり・婀華音を紹介。既存の第三者2開催に公式出典が加わったものとして照合し、同じ開催の行を重複登録しない。公式記事本文に時刻・対象ランク・申込締切・具体的プライズ条件の追加記載はなく、第三者の18:00〜20:59・E1〜S6を公式条件へ転用しない。https://report.pococha.com/n/nf5f06dfb80cb ・ https://note.com/api/v3/notes/nf5f06dfb80cb
- EMBERは12/7 23:55版・127件のまま。12/9ポコリンミニピンキ（12:00〜23:59・D3〜S6）は昼に保存済み、公開event-daysにも1件。12/10のMy Feeling Profile（12:00〜23:59・D1〜C3）とデビューぽこトレ（同時刻・E1〜D3）、12/9終了のbis・楽曲2部門・浜松駅広告も既存候補で追加確定なし。127件全部を個別公式確認済みとは数えない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- 20StarsのC/D/VoiceC/D締切12/10 01:59:59、A/B/VoiceB1〜S6締切12/11 01:59:59、S1〜S3/S4〜S6締切12/12 01:59:59を公式本文で再確認。各開催12/11〜15・12/12〜16・12/13〜17（12:00開始・23:59:59終了）は変更なし。SKE48アフタートーク12/9 20:30松川みゆ・南澤恋々、12/10 20:30赤堀君江・太田彩夏・太田愛恵も既存日程、終了時刻は保留。アーカイブなし。https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709
- 事務所公式はLIVESTAR配信応援（12/13〜22・B帯以上等）、抽選券（12/15 23:59申込締切・12/9景品発表）、SML（12/4〜5終了・D2以上・HP掲載）、321一覧を再読込。SML公式ランキングリンク先は取得不可。DeNAのRain Tree12/4〜18リレー配信等は同内容。個人note2件も本文確認しSKE48等は既存公式へ結び付けた。転載元を独立票には数えず追加の確定開催なし。https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://321.inc/event ・ https://dena.com/jp/news/5484/ ・ https://note.com/taiseisan/n/n09c74c37ca82 ・ https://note.com/livechat_15/n/ne1fa9887a49e

### 未確認・保留（参考・23時台）

- Kimono MUSE #3記事からイベント詳細リンクをたどると、公式ページのHTMLタイトル・公開pagePropsは #2 準決勝、festivalId=1001227050と表示。記事の#3とリンク先の#2が食い違う。12/8確認。別開催のID・条件を#3へ流用しない。記事本文の日付は確認済みだが、リンク先の整合と#3個別条件は保留。https://report.pococha.com/n/nf5f06dfb80cb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050
- Rain Tree公式LP、321誕生日詳細、非公式SKEカレンダー本文は取得不可。X・Instagram直接本文／告知画像、YouTube応援バースト動画説明欄、アプリ限定詳細は今回追加確認に至らず。公式SNS検索ミラーの新時刻は確定しない。日付・出演者・プライズ・別表記での横断検索は実施したが、取得漏れと既存矛盾を次回へ繰越。告知消失で中止とはしない。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december ・ https://ske48cal.com/?ym=2026-12 ・ https://youtube.com/shorts/ZWpT7YS6n3Y


## 2026-12-07（日本時間）

### 参考・昼の横断照合

- 12/7 11:59開始回。直近保存PR227・17958c9876f64fe0821bdbb9b47bfceb00414e19（12/6 23:59日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND、SKE48、DeNA、LIVESTAR、321一覧、個人note、EMBER本文を照合。新規公式開催期間・変更・中止の確定0件。同一開催・同条件は重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- 本日デビューぽこトレ（12:00〜23:59、E1〜D3）は既存第三者候補で公開event-daysにも維持。きらぷるバタフライGothic編・もちエナガプロフィール（12/6 12:00〜12/8 23:59、D1〜S6）、Yamaha AG01（12/6 12:00〜12/10 23:59、D3〜S6）は同じ日程。EMBERは12/6 09:47版127件のまま。明日12/8開始のポコリンミニココ・POCOTOMOプロフは既存入力と公開データに対応行なしのため下表で補足。参加方法・締切・プライズ詳細は追加確定なし。127件全部を公式確認済みとは数えない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- SKE48アフタートーク本日20:30は杉本りいな・山村さくら、明日12/8 20:30は伊藤実希・奥野心羽。終了時刻保留、アーカイブなし。20Stars受付はC/D/VoiceC/Dが12/10 01:59:59、A/B/VoiceB1〜S6が12/11 01:59:59、S1〜S3/S4〜S6が12/12 01:59:59という既存条件。開催は各12/11〜15、12/12〜16、12/13〜17の12:00開始・23:59:59終了。https://ske48.co.jp/news/detail/60709 ・ https://report.pococha.com/n/nbf2c1188a729
- Rain Tree12/4〜18リレー配信、LIVESTARクリスマス配信応援12/13 00:00〜12/22 23:59・同時刻申込締切（12/8時点B以上、合計4時間配信、フォーム等）は既存本文条件を維持。個人noteは11/29更新のまま、独立した公式裏付けに数えない。SKE48劇場の12/8交流イベントは会場催事でアプリ内開催の根拠がなく、Pococha内イベントへ登録しない。https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://note.com/taiseisan/n/n09c74c37ca82 ・ https://ske48.co.jp/schedule/detail/59783

### 第三者カレンダーで確認した候補

出典本文： https://yotei.ember-w.com/events/2026-12/ （12/6 09:47版）。公式未確認、エントリー締切・参加方法・プライズ獲得条件の詳細は保留。同名の12/1回等とは開催日で区別。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| リスナーももらえる ポコリンミニ ココ | 12/8 12:00〜23:59 | D3〜S6 |
| POCOTOMO プロフ for ブロンズ〜シルバー | 12/8 12:00〜12/12 23:59 | D2〜C3 |

### 未確認・保留（参考・繰越）

- 日付・別表記でSNS、個人公開投稿、動画を横断検索したが、直接SNS本文・動画説明欄・アプリ限定条件・未取得告知画像の確認漏れは繰越。Rain Tree公式LPと321誕生日リンク先は今回も取得不可で既存の視聴対象変更・締切矛盾は保留。検索要約だけで確定せず、告知の消失を中止と扱わない。HAISHIN LABは使用しない。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december

## 2026-12-06（日本時間）

### 参考・23時台の再照合

- 12/6 23:56開始回。直近保存PR226・c78c889059caeb6b60328c8960ab129dcfdd21b6（12/6 12:07日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND、SKE48、DeNA、LIVESTAR、321一覧、個人note、EMBERを本文照合。新規公式開催期間・日程変更・中止の確定0件。同一開催は重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- EMBERは12/6 09:47版127件のまま。12/7デビューぽこトレ（12:00〜23:59、E1〜D3）は前回追加済みで公開event-daysにも1件維持。12/6開始のきらぷるバタフライGothic編・もちエナガプロフィール（12/8 23:59まで、D1〜S6）、Yamaha AG01（12/10 23:59まで、D3〜S6）は既存候補。Pococha Profile Collection・TEAM CUPは12/6 23:59終了の既存掲載予定。参加方法・締切・プライズ詳細は追加確定なし。127件を全件公式確認済みとは扱わない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- 12/7 20:30のSKE48は杉本りいな・山村さくら、12/8 20:30は伊藤実希・奥野心羽、終了時刻保留。20StarsはC/D/VoiceC/Dが12/10 01:59:59、A/B/VoiceB1〜S6が12/11 01:59:59、S1〜S3/S4〜S6が12/12 01:59:59までの既存受付条件。Rain Tree12/4〜18リレー配信、LIVESTARクリスマス配信応援12/13 00:00〜12/22 23:59・同時刻申込締切（12/8時点B以上・合計4時間・フォーム等）も既存条件を維持。https://ske48.co.jp/news/detail/60709 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/

### 未確認・保留（参考・繰越）

- SNS・個人公開投稿・動画を日付や別表記で横断検索したが、直接SNS本文・動画説明欄・アプリ限定条件・未取得告知画像の取得確認には至らない。検索だけの資料は確定に使わない。Rain Tree公式LPと321誕生日リンク先は今回も取得不可で既存の視聴対象変更・締切矛盾は保留。個人noteは11/29更新のままで独立した公式裏付けに数えない。HAISHIN LABは出典に使用しない。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december ・ https://note.com/taiseisan/n/n09c74c37ca82


### 参考・12時台の再照合

- 12/6 12:04開始回。直近保存PR223・cd9886e62b9c3528e8f1fd0610e44a8bca63d097（12/6 00:09日本時間）の24時間前まで重ねて検索し、開催中・翌日予告を再確認。公式noteトップ・POCO LAND、SKE48、DeNA、SML、LIVESTAR、321一覧、個人note、EMBER本文を照合。新規公式開催期間・変更・中止の確定0件。本文に新しい内容のない開催は重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- 本日19:00のSKE48アフタートークは竹下茉莉花・中尾楓華・矢島凪、明日12/7 20:30は杉本りいな・山村さくら。終了時刻保留。20StarsはC/D/VoiceC/Dが12/10 01:59:59、A/B/VoiceB1〜S6が12/11 01:59:59、S1〜S3/S4〜S6が12/12 01:59:59までの受付という既存条件。開催は各12/11〜15、12/12〜16、12/13〜17の12:00開始・23:59:59終了。https://ske48.co.jp/news/detail/60709 ・ https://report.pococha.com/n/nbf2c1188a729
- SMLは12/5 23:59終了という既存告知のまま、結果本文の追加確認なし。Rain Tree12/4〜18リレー配信、LIVESTAR Uber Eatsギフトカード企画12/13 00:00〜12/22 23:59・同時刻申込締切（12/8時点B以上、4時間配信、フォーム等）は既存本文条件を維持。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/
- EMBERは12/6 09:47版127件。今日12:00開始のきらぷるバタフライGothic編・もちエナガプロフィール（12/8 23:59まで、D1〜S6）、Yamaha AG01（12/10 23:59まで、D3〜S6）は同日程で公開event-daysにも維持。Pococha Profile Collection（12/2 12:00開始・D3〜S6）とTEAM CUP（12/4 12:00開始・D1〜S6）は今日23:59終了という既存掲載。翌日デビューぽこトレは既存入力と公開データに行がなく下表で補足。127件全部を公式確認済みと扱わない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json

### 第三者カレンダーで確認した候補

出典本文： https://yotei.ember-w.com/events/2026-12/ （12/6 09:47版）。公式未確認、参加方法・エントリー締切・プライズ詳細は保留。同名の12/3回とは別開催。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| デビューぽこトレ | 12/7 12:00〜23:59 | E1〜D3 |

### 未確認・保留（参考・取得範囲）

- X・Instagram・YouTube・個人公開投稿を日付や企画名で横断検索。直接SNS本文・動画説明欄・アプリ限定条件・未取得告知画像の確認漏れは繰越。検索抜粋だけで確定しない。Rain Tree公式LPと321誕生日リンク先は今回も取得不可で視聴対象変更・締切矛盾は保留。個人noteは11/29更新のまま、独立した公式裏付けに数えない。HAISHIN LABは出典に使用しない。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december ・ https://note.com/taiseisan/n/n09c74c37ca82


### 参考・0時台の横断照合

- 12/6 00:01〜00:08確認。全イベントの直近保存PR222・784b050fbe9376e0f64bdf9f723045ff4a2c5529（12/5 12:08日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND・アイテムカレンダー、DeNA、SKE48、SML、LIVESTAR、321一覧、個人note、EMBER本文を再確認。新しい公式開催期間・日程変更・中止の確定0件。同じ開催回は再入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n803868883e7d ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- SML公式HPイベントは既存告知12/4 00:00〜12/5 23:59の終了時刻経過。所属D2以上・上位3名HP2か月掲載という本文条件のまま、結果確定とは区別する。20StarsはS1〜S3／S4〜S6の受付開始予定時刻12/5 16:00を経過、締切12/12 01:59:59、開催12/13 12:00〜12/17 23:59:59という既存日程。アプリ内エントリー実操作は確認していない。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://report.pococha.com/n/nbf2c1188a729
- 本日19:00のSKE48は竹下茉莉花・中尾楓華・矢島凪。終了時刻は本文に記載なし、アーカイブなしの案内を維持。Rain Treeの12/4〜18リレー配信、LIVESTARクリスマス配信応援12/13 00:00〜12/22 23:59（同時刻申込締切・12/8時点B以上・4時間配信・フォーム等）の既存条件に変化なし。https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/
- EMBERは12/5 13:46版127件へ表示更新。前回追加した本日12:00開始のきらぷるバタフライGothic編・もちエナガプロフィール（12/8 23:59まで、D1〜S6）・Yamaha AG01（12/10 23:59まで、D3〜S6）は同日程で公開event-daysにも3件を維持。本日23:59終了のPococha Profile CollectionとTEAM CUP、開催中のワンコーラス楽曲・Kimono MUSE準決勝等も既存掲載として照合。127件は非公式一覧の掲載行数であり、公式ID127開催を確定した件数ではない。参加方法・締切・プライズ詳細は追加確定なし。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json

### 未確認・保留（参考・繰越）

- X・Instagram・YouTubeを日付・企画名で検索したが、直接SNS本文・動画説明欄の取得確認には至らない。検索ミラーや抜粋だけで公式確定にしない。Rain Tree公式LPと321誕生日リンク先は取得不可で前回の視聴対象変更・締切矛盾は保留。アプリ限定条件、未取得告知画像・動画説明欄は繰越。公式アイテムカレンダーは本文取得したが月別具体的日程を抽出できず、別日程の根拠にしない。HAISHIN LABは使用しない。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december ・ https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

## 2026-12-05（日本時間）

### 参考・12時台の再照合

- 12/5 12:04開始回。直近保存PR219・36ace5d63dc0405799775ac51b06bafe31ef653c（12/5 00:06頃日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND・SML・SKE48・Rain Tree・LIVESTAR新企画・321一覧・個人note・EMBERを照合。新規Pococha公式開催期間・日程変更・中止の確定0件。新しい内容のない開催は重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- 本日16:00からS1〜S3・S4〜S6の20Stars受付開始予定、締切12/12 01:59:59、開催12/13 12:00〜12/17 23:59:59。SMLは今日23:59まで、所属D2以上・上位3名にHP2か月掲載の既存条件。SKE48は本日19:00石黒友月・倉島杏実・坂本真凛、明日19:00竹下茉莉花・中尾楓華・矢島凪で終了時刻保留。https://report.pococha.com/n/nbf2c1188a729 ・ https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://ske48.co.jp/news/detail/60709
- LIVESTARのUber Eatsギフトカード企画は12/13 00:00〜12/22 23:59開催・同時刻申込締切、12/8時点B以上・合計4時間以上等の本文条件に変化なし。前回確認済みの事務所企画として維持。個人noteは11/29更新、321一覧は掲載項目に追加確認なし。https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/ ・ https://note.com/taiseisan/n/n09c74c37ca82 ・ https://321.inc/event
- EMBERは12/4 18:38版127件のまま。今日開始のワンコーラス楽曲・Kimono MUSE準決勝は既存候補で維持、申込・プライズ詳細は追加確定なし。明日12/6開始の3件は公開event-daysに行なしで、既存入力と重複照合して下表を補足。127件全件の公式IDを確認したという意味ではない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json

### 第三者カレンダーで確認した候補

出典本文： https://yotei.ember-w.com/events/2026-12/ （12/4 18:38版）。公式未確認、参加方法・締切・プライズ詳細は保留。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| イベント限定アイテム あなたとともに きらぷるバタフライ Gothic編 | 12/6 12:00〜12/8 23:59 | D1〜S6 |
| シマエナガがぴょっこりかくれんぼ もちエナガプロフィール | 12/6 12:00〜12/8 23:59 | D1〜S6 |
| 配信の幅を広げよう Yamaha人気配信機材 AG01 | 12/6 12:00〜12/10 23:59 | D3〜S6 |

### 未確認・保留（参考・繰越）

- 検索ミラーだけの新企画・変更は公式確定に使用しない。SNS直接本文、アプリ内限定条件、未取得画像や動画説明欄の確認漏れは繰越。告知消失を中止とは扱わない。HAISHIN LAB不使用。


### 参考・新規事務所告知の本文確認

- LIVESTARクリスマス配信応援イベント Uber EatsギフトカードをGETしよう：事務所公式の12/3記事本文で開催12/13 00:00〜12/22 23:59、フォーム申込締切12/22 23:59を確認。対象はLIVESTAR紐付けPocochaアカウント・12/8時点B帯以上・期間内合計4時間以上配信・エントリーの4条件。S帯20万、A帯15万、B帯10万ポイント以上で全員に1,000円分、合同ランキング1位5,000円・2位4,000円・3位3,000円分を追加。途中申込も初日から集計、終了後に登録メールへ送付。本文の集計対象は獲得ポイント表記で、応援／イベントポイントのどちらかは推測しない。Pococha公式開催ページ本文とは区別して事務所企画として記録。本文画像転載なし。https://livestar-tokyo.co.jp/pococha-christmas-ubereats-event-2026/

### 参考・当日と今後の再照合

- 12/5 00:03開始回。直近保存PR217・a61adcfcf36fbb464cf542dbffbfeb4bf671c6c5（12/4 12:07頃日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND・SML・SKE48・Rain Tree・321・個人note・EMBERを本文で照合。新規Pococha公式開催期間・日程変更・中止確定0件、事務所の新規本文確認は上記1件。同一開催を重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/taiseisan/n/n09c74c37ca82
- 今日16:00からS1〜S3・S4〜S6の20Stars受付開始予定。締切12/12 01:59:59、開催12/13 12:00〜12/17 23:59:59。SMLは今日23:59終了（所属D2以上・上位3名にHP2か月掲載）。SKE48は今日19:00石黒友月・倉島杏実・坂本真凛、明日19:00竹下茉莉花・中尾楓華・矢島凪、終了時刻保留。Rain Treeは12/4〜18リレー配信等の既存日程。https://report.pococha.com/n/nbf2c1188a729 ・ https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/
- EMBERは12/4 18:38版へ更新、127件は同数。本日12:00のワンコーラス楽曲（12/9 23:59まで・掲載D1〜B3）と18:00のKimono MUSE準決勝（12/11 20:59まで・掲載E1〜S6）は既存候補で重複追記しない。おでんプロフィールは本日23:59終了の既存候補。申込・プライズ詳細は追加確定なし。127件全ての個別公式ID確認済みとは扱わない。https://yotei.ember-w.com/events/2026-12/

### 未確認・保留（参考・媒体別取得範囲）

- 公式X検索ミラーの誕生日ランキング終了・新規企画断片は検索のみで確定しない。Instagram・YouTube直接本文、アプリ内限定詳細、未取得画像・動画説明欄は繰越。個人解説noteは11/29更新のままで独立した公式裏付けに数えない。HAISHIN LAB不使用。https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://note.com/taiseisan/n/n09c74c37ca82

## 2026-12-04（日本時間）

### 参考・12時前後の再照合

- 12/4 11:58開始回。前回保存PR214・2f6ac7e9ac8ba55c5505d0766713d19d62ffffc9（12/4 00:04頃日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND・Rain Tree・SKE48・SML・LIVESTAR・321・個人note・EMBERを照合。新規公式開催期間・日程変更・中止の確定0件。新しい事実のない開催を公式入力へ重複登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://ske48.co.jp/news/detail/60709 ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://note.com/taiseisan/n/n09c74c37ca82
- 本日16:00からA1〜A3・B1〜B3・VoiceB1〜S6の20Stars受付開始予定（12/11 01:59:59締切、開催12/12 12:00〜12/16 23:59:59）。明日12/5 16:00はS1〜S3・S4〜S6受付開始予定（12/12 01:59:59締切、開催12/13 12:00〜12/17 23:59:59）。C・D・VoiceC/D受付は12/10 01:59:59までという既存公式条件のまま。https://report.pococha.com/n/nbf2c1188a729
- SMLは12/5 23:59まで開催・所属D2以上・HP掲載特典という事務所本文のまま。Rain Treeは12/4〜18リレー配信、開始時刻の追加確定なし。SKE48は本日20:30北川愛乃・佐藤佳穂、明日19:00石黒友月・倉島杏実・坂本真凛、終了時刻保留。LIVESTARは12/15 23:59まで開催・受付。個人noteは11/29更新のままで独立した公式根拠に数えない。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://dena.com/jp/news/5484/ ・ https://ske48.co.jp/news/detail/60709 ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://note.com/taiseisan/n/n09c74c37ca82
- EMBERは12/3 22:17版127件のまま。前回追加した本日開始候補5件は公開データに維持、申込方法・締切・プライズ詳細の公式確定なし。明日開始のKimono MUSE準決勝は既存公開行あり（12/5 18:00〜12/11 20:59、掲載E1〜S6）。Music Pocochaワンコーラスは公開生成データに行がなかったため下表で補足。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json

### 第三者カレンダーで確認した候補

出典本文： https://yotei.ember-w.com/events/2026-12/ （12/3 22:17版）。同名別開催と既存入力を照合し、12/5開始の1件を補足。公式未確認、申込・プライズ詳細は保留。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| Music Pococha! ワンコーラスオリジナル楽曲 for vocals | 12/5 12:00〜12/9 23:59 | D1〜B3 |

### 未確認・保留（参考・取得継続）

- Rain Tree公式LPは今回も取得不可、ウォッチパーティー視聴対象変更は公式本文確認に至らず保留。321誕生日専用サイトも取得不可で前回の締切矛盾を解消したとはしない。アプリ内限定条件、SNS直接本文、未取得画像・動画説明欄は繰越。HAISHIN LAB不使用。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december


### 参考・新着と開始日の照合

- 12/4 00:00開始回。直近保存PR212・8ddc7d8daf79aadbe87020dc57a93db0ed4f4674（12/3 12:05頃日本時間）の24時間前まで重ねて検索。公式noteトップ・POCO LAND・Rain Tree・SKE48・SML・LIVESTAR・321・個人note・EMBERを照合。新規Pococha公式開催期間・日程変更・中止の確定0件。検索要約だけの変更案内は保留。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://ske48.co.jp/news/detail/60709 ・ https://note.com/taiseisan/n/n09c74c37ca82
- SMLは本日00:00から12/5 23:59まで、所属D2以上、上位3名HP2か月掲載という事務所本文のまま。Pococha公式ID01M8TKJA4H88PRGBA6VKKDMNDSの開催本文は取得保留、事務所確認扱いを維持。Rain Treeは本日から12/18までのリレー配信（時刻不明）、12/19〜21の現地投稿など既存日程。本日16:00にA1〜A3・B1〜B3・VoiceB1〜S6の20Stars受付開始予定、締切12/11 01:59:59、開催12/12 12:00〜12/16 23:59:59。SKE48は本日20:30北川愛乃・佐藤佳穂、終了保留。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://dena.com/jp/news/5484/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709
- EMBERは初回取得105件・12/2 10:15版、同回の再取得で127件・12/3 22:17版へ変化。取得時点差を記録し、公式追加22開催とは数えない。12/25 Celebration PartyのClassic／Modern、ABC／S、各Generations区分の12:30〜13:44／18:15〜19:29等が一覧化されたが、既存公式開催との部門照合が必要で重複入力しない。既存候補の別表記もあり127件すべての公式IDを確認したという意味ではない。https://yotei.ember-w.com/events/2026-12/

### 第三者カレンダーで確認した候補

出典本文： https://yotei.ember-w.com/events/2026-12/ （12/3 22:17版）。過去の文章記録と生成候補を横断し、本日開始で生成入力になかった5件を表形式で補足。公式未確認、参加方法・締切・プライズは追加確定なし。TGCは既存第三者告知のステージ別条件と一括ランク表記を混同しない。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| 甘いクッキーのプレゼント クリスマス菓子詰め合わせ | 12/4 12:00〜23:59 | D3〜S6 |
| TEAM CUP | 12/4 12:00〜12/6 23:59 | D1〜S6 |
| SDGs推進 TGC しずおか 2027 ステージ出演権 | 12/4 12:00〜12/8 23:59 | C1〜S6 |
| MISS HIMEJI 2026 ファイナリスト Pococha審査 | 12/4 12:00〜12/10 21:59 | E1〜S6 |
| MRS HIMEJI 2026 ファイナリスト Pococha審査 | 12/4 12:00〜12/10 21:59 | E1〜S6 |

### 未確認・保留（参考・取得制約と矛盾継続）

- Rain Treeウォッチパーティーの視聴対象変更が検索ミラーに現れるが、対応公式LP本文は取得不可。公式変更として確定せず保留。321誕生日・クリスマス専用サイトは今回取得不可で、前回本文の締切矛盾を解消したとはしない。Instagram・YouTube・Xの直接本文、アプリ内限定詳細・未取得画像／動画説明欄は繰越。個人解説noteは11/29更新のまま、独立した公式根拠には数えない。HAISHIN LAB不使用。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://321-event.vercel.app/e/birthday-event-2026-december ・ https://321christmas2026.studio.site/ ・ https://note.com/taiseisan/n/n09c74c37ca82

## 2026-12-03（日本時間）

### 参考・12時台の本文照合と重要補足

- 12/3 12:02開始回。直近保存PR211・fd7891ea51c0311543dde5b362211b5e61e27128（12/3 00:01日本時間）の24時間前まで重ね、前月からの継続・本日開始と締切・翌日予告を再確認。公式noteトップ、POCO LAND、SKE48、SML、Rain Tree、LIVESTAR、321一覧とリンク先、個人note、EMBERを本文照合。新しいPococha公式開催期間・変更・中止の確定は0件。公式入力への重複追記なし。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://note.com/taiseisan/n/n09c74c37ca82
- 本日16:00開始予定の20Stars受付はC1〜C3・D1〜D3・VoiceC・VoiceD、締切12/10 01:59:59。開催12/11 12:00〜12/15 23:59:59とは別。明日12/4 16:00はA1〜A3・B1〜B3・VoiceB1〜S6の受付開始予定。SKE48本日20:30荒野姫楓・篠原京香、明日20:30北川愛乃・佐藤佳穂、終了時刻は保留。アーカイブは残らない旨を公式本文で確認。https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709
- EMBERは12/2 10:15版・105件のまま。本日12:00開始の候補6件は前回追加済み、公開event-daysにも6件存在。本日23:59終了のエー着ぐるみキャップ・デビューぽこトレ、12/5終了のおでんプロフィール、12/9終了のMusic Pococha・bis・浜松駅広告という既存候補を維持。明日12/4候補はクリスマス菓子詰め合わせ（12:00〜23:59、D3〜S6）、TEAM CUP（12:00〜12/6 23:59、D1〜S6）、TGCしずおか2027（12:00〜12/8 23:59、C1〜S6）。第三者条件であり公式確定へ昇格しない。https://yotei.ember-w.com/events/2026-12/ ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json
- SMLは12/4 00:00〜12/5 23:59・所属D2以上・上位3名HP2か月掲載の本文条件に変化なし。公式ランキングID01M8TKJA4H88PRGBA6VKKDMNDSの本文は今回も取得不可で、事務所告知を根拠とする。Rain Treeは12/4〜18配信・12/19〜21投稿の既存日程、LIVESTARは12/15 23:59まで開催・受付という本文のまま。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://www.pococha.com/ja-jp/organizer-event/01M8TKJA4H88PRGBA6VKKDMNDS/ranking ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/

### 未確認・保留（参考・事務所リンク先を新規本文確認）

- 321 BIRTHDAY EVENT 2026 December：321一覧の12月告知から専用サイトへ移動して本文確認。開催12/1 00:00〜12/31 23:59、321所属・12月生まれPococha／TikTokLIVEライバー限定。Pocochaは誕生日アイテム獲得とアイテム別マンスリー順位に応じ、カード・ステッカー・マスコット・ぬいぐるみ・321ジャンボくじ等。1個以上・100位以内・30位以内の段階。公式LINEからのフォーム申込。申込締切は同一本文内で11/30 05:59（帯・末尾）と11/30 14:59（参加説明・注意事項）が矛盾し、採用時刻は保留。いずれも現在は経過、受付中とはしない。最終結果は2027/1/1予定。Pococha公式本文での開催裏付けとは区別し、本文画像は転載しない。https://321.inc/event ・ https://321-event.vercel.app/e/birthday-event-2026-december
- 321クリスマス大抽選会2026：321公式一覧から専用ページへ移動して本文確認。Pocochaの応援期間は12/1〜12/20（日付のみ）、ライバー登録12/19 23:59、実績画像撮影12/21 01:00、提出12/21 12:00まで。ライバーとリスナーのペアで10K=1口、20K=2口、25K=3口、30K=5口（最大5口）。応募はライバー、リスナー登録不要。抽選発表12/23 18:00からYouTube予定、終了時刻は保留。全部賞はPococha確定口数上位10位等が対象。画面の画像部分は未検証でプライズ全品を確定しない。https://321.inc/event ・ https://321christmas2026.studio.site/
- Instagram・YouTubeの直接本文は取得不可、X本文・アプリ内詳細・未取得画像や動画説明欄は繰越。個人noteは11/29更新の公式情報解説で独立した公式根拠には数えない。HAISHIN LAB不使用。https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://note.com/taiseisan/n/n09c74c37ca82


### 第三者カレンダーで確認した候補

出典本文： https://yotei.ember-w.com/events/2026-12/ （12/2 10:15版）。過去の文章記録は存在するが、生成候補40件と公開event-daysに12/3開始6件がないことを今回確認したため、既存開催と照合して表形式へ補足。公式確認済みではない。

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| POCOTOMOコレクション みんなでメリークリスマス エー着ぐるみキャップ | 12/3 12:00〜23:59 | D3〜S6 |
| デビューぽこトレ | 12/3 12:00〜23:59 | E1〜D3 |
| ほっと一息 POCOTOMOおでんプロフィール | 12/3 12:00〜12/5 23:59 | D1〜S6 |
| Music Pococha! オリジナル曲 for vocals | 12/3 12:00〜12/9 23:59 | B1〜S6 |
| bis誌面出演権 | 12/3 12:00〜12/9 23:59 | C1〜S6 |
| 浜松駅広告 | 12/3 12:00〜12/9 23:59 | C1〜S6 |

### 参考・日付変更後の状態

- 12/2 23:57開始回の確認中に日付変更。ぽこチャレの公式終了日時12/2 23:59:59を経過。申込締切後として扱う。上記候補は本日12:00開始、参加方法・締切・プライズ詳細は追加確定なし。公式本文・画像は転載しない。https://report.pococha.com/n/nbf2c1188a729

## 2026-12-02（日本時間）

### 参考・23時台の再確認と保存経路照合

- 12/2 23:57開始回。直近保存PR210・87eeed10bfcabefeaf5d76492a12ad70cf965253（12/2 12:09頃日本時間）の24時間前まで重ね、公式noteトップ・POCO LAND・SKE48・SML・LIVESTAR・321・個人note・EMBERを検索と本文で照合。新規Pococha公式開催期間・日程変更・中止確定は0件、既存開催は重複登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/info/event/9479 ・ https://note.com/taiseisan/n/n09c74c37ca82
- SML告知のPocochaランキング欄が準備中から公式URLへ変更。公式IDは01M8TKJA4H88PRGBA6VKKDMNDS。リンク先本文は取得不可のため、公式本文確認へ昇格せず既存事務所イベントの補足として保存。事務所本文の12/4 00:00〜12/5 23:59、所属D2以上、上位3名のHP2か月掲載という条件は同じ。申込方法・締切は追加記載なし。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/ ・ https://www.pococha.com/ja-jp/organizer-event/01M8TKJA4H88PRGBA6VKKDMNDS/ranking
- POCO LANDぽこチャレの開催・申込終了は12/2 23:59:59のまま。12/3 16:00〜12/10 01:59:59にC1〜C3・D1〜D3・VoiceC・VoiceDの20Stars受付、開催は12/11 12:00〜12/15 23:59:59。D1〜D3とVoiceはCelebration Party出場対象外という公式注意を再確認。個人解説noteは11/29更新表示で、ぽこチャレ開始12:00は公式と一致するが独立した公式根拠とは数えない。https://report.pococha.com/n/nbf2c1188a729 ・ https://note.com/taiseisan/n/n09c74c37ca82
- EMBERは12/2 10:15版・105件のまま。12/3 12:00から過去に文章で記録した候補6件（エー着ぐるみキャップD3〜S6・デビューぽこトレE1〜D3は同日23:59まで、おでんプロフィールD1〜S6は12/5 23:59まで、Music Pococha B1〜S6・bis C1〜S6・浜松駅広告C1〜S6は12/9 23:59まで）を再確認。申込・プライズ詳細は公式追加確定なし。105件全部を個別検証済みとは扱わない。https://yotei.ember-w.com/events/2026-12/
- 前回公開data/events.json・calendar-event-candidates.jsonの404を公開障害とする根拠はない。scripts/build-pages.mjsは元入力からdata/meter-forecast.json・data/event-days.jsonを生成して配信する設計で、今回この2URLは取得成功。コード変更不要、元入力JSONをそのまま配信する仕様と誤認しない。https://yoshi2026s.github.io/poco-meter/data/meter-forecast.json ・ https://yoshi2026s.github.io/poco-meter/data/event-days.json

### 未確認・保留（参考・取得範囲）

- 誕生日ランキング公式LP・SML公式ランキング本文は取得不可。321誕生日企画ページは見出しのみで日程条件の本文なし。X・Instagram・YouTube直接本文、アプリ内限定・未取得画像・動画説明欄は繰越。検索ミラーの終了案内だけで確定しない。HAISHIN LAB不使用。https://www.pococha.com/ja/lp/birthday-ranking-01-202612 ・ https://321.inc/info/event/9479


### 参考・12時台の追加確認

- 12/2 12:04開始回。直近保存PR209（12/2 00:01日本時間）の24時間前から重ねて検索。公式noteトップ、POCO LAND本文・FAQ、SKE48、LIVESTAR、Rain Tree、個人note、第三者12月カレンダーを再読。新しいPococha公式開催回・日程変更・中止の確定は0件。既存開催は再登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n1b6f3ddadd91 ・ https://ske48.co.jp/news/detail/60709 ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://dena.com/jp/news/5484/ ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- 今日終了のPOCO LAND 2026ぽこチャレは11/26 12:00〜12/2 23:59（秒までの終了値23:59:59）、申込も同時刻まで。クリアで20Stars参加ステージに応じたボーナス、20Stars参加自体にぽこチャレ参加は必須ではない。明日12/3 16:00からC1〜C3・D1〜D3・VoiceC・VoiceDの20Stars申込開始、締切12/10 01:59:59、開催12/11 12:00〜12/15 23:59:59。今日20:30のSKE48川村昇子・田村真悠は予定を再確認、終了時刻は保留。
- EMBERの更新表示は12/2 10:15へ進み、一覧は105件。今日12:00からのウトのがま口ポーチ（〜23:59、D3〜S6）とProfile Collection（〜12/6 23:59、D3〜S6）は既存候補のまま。申込締切・プライズ条件・公式IDは追加確定なし。105件を全件個別確認したという意味ではない。https://yotei.ember-w.com/events/2026-12/
- TGCしずおか2027は申込締切12/2 01:59を経過、開催12/4〜12/8という第三者本文を再確認。受付中とは表示しない。https://livetimes.jp/article/67555/

### 未確認・保留（参考・事務所本文の新規確認）

- SML 12月公式HPイベント：事務所公式本文で12/4 00:00〜12/5 23:59、全締め共通、SML所属のPococha D2以上を確認。上位3名は公式HPへ2か月プロフィール掲載。参加者欄はノエル・まり子先生。PocochaランキングURLは準備中、参加方法・申込締切・公式イベントIDは本文に記載なし。ColorSing部門とPococha部門を混同しない。Pococha公式URLによる開催裏付けはなく公式本文欄に登録しない。投稿日表示は取得本文で確認できない。https://sml.sheer.jp/lp/12%E6%9C%88%E5%85%AC%E5%BC%8Fhp%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/
- WASABI×Activation特設サイトは再取得も本文0行で、検索抜粋を開催確定に使用しない。X・Instagram・YouTubeの直接本文、アプリ内限定詳細、未取得画像・動画説明欄は確認範囲外として繰越。HAISHIN LAB不使用。https://activation-cp202412.my.canva.site/christmas2026 ・ https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha


### 参考・新しい本文追記と直近締切

- タイトル未定ツアー応援企画の公式公開noteに11月のコアファン合計208人が掲載されたことを確認。前回の発表予定から結果掲載へ状態を更新。期間11/11〜2027/2/22・12月のコアファン限定ファミリー条件は同じ。ファミリー内部にはアクセスせず公開本文のみを確認、画像・本文転載なし。https://report.pococha.com/n/n00250f9f9546
- POCO LANDぽこチャレは本日12/2 23:59:59に開催・エントリー終了。対象・同時参加可・金のぽこボックス等は既存公式記録を参照、第三者15:00表記を公式12:00開始へ上書きしない。https://report.pococha.com/n/nbf2c1188a729
- TGCしずおか2027出演権の申込締切はライブタイムズ本文で12/2 01:59、開催12/4〜12/8を再確認。1st S1〜S6の上位2名、2nd C1〜A3の1名、事前審査必要という既存候補条件。Pococha公式個別ページ・IDと終了時刻の裏付けは追加取得できず、第三者の期限案内として保持。開催期間と申込期限を混同しない。https://livetimes.jp/article/67555/

### 参考・再照合と確認範囲

- 12/1 23:58開始、日付変更後の12/2記録。直近保存e96bdeb11478b3e00d3bd9946c59c23cec324496（12/1 11:59日本時間）の24時間前まで重ね、前月継続・今月予告・直近締切を再検索。公式noteトップ、ダービー、POCO LAND、SKE48、Rain Tree、LIVESTAR、321一覧、個人note、EMBER12月を本文照合。新しい開催期間・日程変更・中止の確定0件。同開催は重複入力しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n64534a505d23 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- 本日のSKE48アフタートークは20:30川村昇子・田村真悠、終了時刻は保留。12/1の開始予定を実施済みと断定しない。LIVESTARは12/15 23:59まで開催・受付、ダービーアイテムは12/31 23:59まで提供、ミッションは12/26〜12/28の別期間という既存条件のまま。
- EMBER12月は11/30 22:24版・105件。今日12/2開始の既存候補はウトのがま口ポーチ（12:00〜23:59、D3〜S6）とPococha Profile Collection 2026 December（12:00〜12/6 23:59、D3〜S6）。12/3候補はエー着ぐるみキャップとデビューぽこトレ（各12:00〜23:59、前者D3〜S6・後者E1〜D3）、おでんプロフィール（12:00〜12/5 23:59、D1〜S6）、Music Pocochaオリジナル曲（12:00〜12/9 23:59、B1〜S6）、bis誌面と浜松駅広告（各12:00〜12/9 23:59、C1〜S6）。既存候補表を参照しID・申込・プライズ条件は推測しない。掲載105件を個別全件確認済みとはしない。https://yotei.ember-w.com/events/2026-12/

### 未確認・保留（参考）

- 誕生日ランキングLP本文・Instagram・YouTubeは取得不可。SNS検索ミラー・検索抜粋は公式本文の代替にしない。個人マイイベは期間本文なし。アプリ内限定開催・画像条件・動画説明欄の取得漏れは次回繰越、HAISHIN LAB不使用。https://www.pococha.com/ja/lp/birthday-ranking-01-202612 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

## 2026-12-01（日本時間）

### 参考・11時台からの再照合

- 11:56開始回。前回保存7873741ef64f926865b8582cf64b7b21d729bf67（12/1 00:03日本時間）の24時間前まで重ね、11月から継続する開催・12月予告・直近締切を再確認。公式noteトップ、ダービー個別記事、POCO LAND、SKE48、タイトル未定、Rain Tree、LIVESTAR、321一覧、個人note、EMBER12月の本文を確認。新しい開催期間・変更・中止の公式確定0件。既存開催回は追記登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n64534a505d23 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://report.pococha.com/n/n00250f9f9546 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- ダービー記事は今回ウェブ閲覧経路でも可読本文を取得。前回の直接GET・画像確認と区別し、アイテム提供12/1 00:00〜12/31 23:59、ミッション集計12/26 12:00〜12/28 23:59、ランク判定12/25 20:00、称号受取2027/1/4 23:59の条件に変更確認なし。記事本文・画像転載なし。https://report.pococha.com/n/n64534a505d23
- 今日12/1はLIVESTAR企画開催中（〜12/15 23:59、同時刻まで申込）、タイトル未定ファミリーのコア限定切替日、SKE48初回20:30青木莉樺・西井美桜（終了時刻保留）。ぽこチャレは明日12/2 23:59:59まで受付・開催。Rain Treeは12/4〜12/21各段階のまま。タイトル未定の11月集計は本日発表予定の記載を確認したが、今回取得本文に結果数の追記は確認せず、予定と発表済みを混同しない。
- EMBER12月一覧の版が11/30 22:24へ進み、一覧総数105件は同じ。本日12:00開始の既存候補は楽曲制作B1〜S6（12/3 23:59終了）、D1〜C3（12/4 23:59終了）、POCOTOMOプロフD2〜C3（12/5 23:59終了）。初心者ミッションは15:00開始・1/15 23:59終了掲載で同名2行を独立開催と増やさない。明日12/2はウトのがま口ポーチ（12:00〜23:59、D3〜S6）とProfile Collection（12:00〜12/6 23:59、D3〜S6）の既存候補。公式ID・申込条件・プライズ詳細は追加確定なし、105件全件を個別確認済みとはしない。https://yotei.ember-w.com/events/2026-12/

### 未確認・保留（参考・本文と検索の区別）

- 誕生日ランキング12月編の開始案内が検索ミラーに出るが、対応LP本文は取得不可。X直接403、Instagram・YouTube取得失敗につき公式確認に昇格しない。個人マイイベは期間記載なしで現在開催中とは断定しない。アプリ内限定条件・未取得の告知画像・動画説明欄は繰越。HAISHIN LAB不使用。https://www.pococha.com/ja/lp/birthday-ranking-01-202612 ・ https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://note.com/tanaka_deke813/n/nb300b83e0f67


### 公式本文で確認

- ダービーアイテム：12/1 00:00〜12/31 23:59。復刻3種と新作ランダムアイテムの提供期間。ミッションのポイント集計期間とは別。https://report.pococha.com/n/n64534a505d23
### 参考・既存ミッションの詳細確定（重複登録なし）

- 今年最後の大一番 開幕 ポコダービーミッション：12/26 12:00〜12/28 23:59。エントリ不要、期間中に配信した全ライバーと対象アイテム使用リスナーが自動対象。ランクブロックは12/25 20:00時点。ライバー達成特典は自動付与、リスナーは称号受取操作とSMS認証が必要。称号受取期限2027/1/4 23:59。https://report.pococha.com/n/n64534a505d23

### 参考・新着本文と画像の確認

- ダービー記事は11/30 17:00公開。ウェブ閲覧経路は取得不可だったが、公式HTMLを直接GETして可読本文を確認。記事内のミッション画像も閲覧し、開催時刻が本文のポイント獲得対象期間と一致することを照合。指定アイテムのコイン数に応じたポイント、ブロック別の達成条件、ライバー・リスナーの称号説明は元画像を参照。画像・記事本文は転載しない。https://report.pococha.com/n/n64534a505d23 ・ https://assets.st-note.com/img/1795064959-Se2ivhctkL03Xnla6qd7Zr9U.png

### 参考・月境界の再照合

- 確認開始11/30 23:59、日付変更後に12/1記録として保存。前回保存45279ef49efada62d681d6256bd6b5a0f9474a7b（11/30 12:06日本時間）の24時間前まで重ね、公式note・POCO LAND・タイトル未定・SKE48・Rain Tree、LIVESTAR、321一覧、個人note、EMBER12月を本文再読込。新着は上記同一記事の2期間、既存日程の変更・中止の新確定0件。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n00250f9f9546 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- 12/1はLIVESTAR抽選券企画開始（00:00〜12/15 23:59、同時刻まで申込）、タイトル未定ファミリーのコアファン限定切替、SKE48アフタートーク初回20:30（終了時刻保留）。ぽこチャレは12/2 23:59:59まで。11/30期限のコスプレ申請・候補デビューぽこトレ等は日付変更により期限経過として扱い、告知消失から中止とはしない。既存開催回は重複登録しない。
- EMBER12月一覧は11/27 23:44版・105件のまま。12/1開始の既存候補は楽曲制作B1〜S6（12/3終了）、D1〜C3（12/4終了）、POCOTOMOプロフD2〜C3（12/5終了）、各12:00開始・終了日23:59掲載。初心者ミッションは12/1〜1/15・15:00〜23:59掲載で同名重複あり、公式ID未特定につき独立開催と増やさない。既存候補表を参照し公式確認に昇格しない。https://yotei.ember-w.com/events/2026-12/

### 未確認・保留（参考）

- 誕生日ランキングLP本文・Instagram・YouTubeは取得不可。個人マイイベの正確な期間は本文なし。公式SNS検索ミラーを本文確認扱いしない。アプリ内限定の開催・告知画像・動画説明欄の未取得範囲を繰越、HAISHIN LAB不使用。https://www.pococha.com/ja/lp/birthday-ranking-01-202612 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

## 2026-11-30（日本時間）

### 参考・12時台の再照合

- 12:03開始回。前回保存c7a808875115a8b75d27de58963d3c8b69d33735（11/30 00:07日本時間）の24時間前まで重ね、開催中・本日締切・12月と年越し予告を再確認。公式noteトップ・POCO LAND・タイトル未定・SKE48・Rain Tree、LIVESTAR、321一覧、ONECARATコスプレ、個人note2件、EMBER11月／12月を本文照合。新たな公式日程変更・中止の確定0件、同じ開催回は追加しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n00250f9f9546 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/
- 本日12:00開始の既存第三者候補デビューぽこトレ（E1〜D3、23:59終了）を再確認。メッセージ花火制作権（フラッシュミントグリーン×ガーガー、A1〜S6）、LILY Classic（S3〜S6）、夜のバラ編（D1〜S6）も本日23:59終了の掲載。EMBERの11/27 23:44版、11月94件・12月105件に版の更新確認なし。掲載総数を全件個別確認済みと数えない。明日12/1の楽曲制作2部門・POCOTOMOプロフ・初心者ミッションなどは既存候補表参照、条件・申込・公式IDは追加確定なし。https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- ぽこチャレ12/2 23:59:59終了・同時刻まで受付、公式開始12:00と第三者15:00の差は維持。タイトル未定は明日12/1からコアファン限定、SKE48は明日20:30青木莉樺・西井美桜から、Rain Treeは12/4〜12/21各段階のまま。LIVESTARは12/1 00:00〜12/15 23:59、エントリー同終了時刻まで、景品100点。ONECARATコスプレ企画の申請は本日23:59締切、達成前申請可・抽選7名。参加条件・注意事項は同日既存記録を参照。https://one-carat.com/campus/archives/90198 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n00250f9f9546
- 個人noteのPOCO LAND解説（11/6公開）は公式と同開催を扱う二次解説、独立した開催の追加と数えない。田中デケのマイイベはミニポコナイト以上の本文を再確認、正確な期間の記載がなく現在開催中とは断定しない。https://note.com/taiseisan/n/n09c74c37ca82 ・ https://note.com/tanaka_deke813/n/nb300b83e0f67

### 未確認・保留（参考・年越し配信と取得制約）

- SPACE DISCO COUNTDOWN KAGOSHIMA 2026 → 2027 supported by Pocochaは主催Afro&Co.の11/26公開リリース本文を確認。現地開催12/31 21:00〜2027/1/1 01:00、PocochaのMBC南日本放送アカウントで現地配信予定。配信そのものの開始終了時刻は別に明記なく、現地開催時間をアプリ配信時間と確定しない。会場入場無料・事前登録案内は現地参加の条件。アプリ内ランキング・ランク・プライズは記載なく、Pocochaドメインの対応告知も今回特定していないため正式入力行へ追加せず参照保持。https://prtimes.jp/main/html/rd/p/000000125.000112819.html
- 誕生日ランキングLPは本文取得不可、X直接403、Instagram取得失敗、YouTube取得不可、合同クリスマスCanva本文0行。検索抜粋・ミラーを公式確認に昇格しない。動画説明欄・告知画像だけの条件・アプリ内のみの開催を取得漏れとして繰越。HAISHIN LAB不使用。https://www.pococha.com/ja/lp/birthday-ranking-01-202612 ・ https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://activation-cp202412.my.canva.site/christmas2026


### 参考・既存公式企画の参加条件再照合

- タイトル未定 LIVE HOUSE TOUR 2026-2027 × Pococha ツアー応援企画：11/11〜2/22。2026年開始・2027年終了。メンバー5人の月末コアファン人数で翌月の差し入れが変わる。11月はオープンファミリー、12/1からコアファン限定へ切替。コアファンになりプロフィールから参加申請後に承認。月1回程度の限定配信予定。11月分は12/1発表予定。ファミリー内情報の保存・スクリーンショット・転載は禁止。https://report.pococha.com/n/n00250f9f9546

### 参考・再照合と確認範囲

- 00:03開始回。前回保存037915b19153caf95035e6429eb989341080c668（11/29 12:07日本時間）の24時間前まで重ね、月末と翌月予告を再確認。公式noteトップ・POCO LAND・SKE48全10回・Rain Tree各段階、LIVESTAR、321一覧、個人note、EMBER11月／12月の本文を確認。新しい日程変更・中止の確定0件。既存開催回は重複登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- POCO LANDぽこチャレは12/2 23:59:59まで、エントリーも同時刻。EMBERは部門別に15:00開始・E1〜S6と掲載するが、公式全体告知は12:00開始。項目単位の差として保持し、第三者の時刻・ランクを公式値に採用しない。11/29の肉の日、もこもこ猫耳ヘアバンド、LILY Modern、しらスタ、楽曲制作、新人戦決勝は既存記録の終了日を経過。消失から中止と判断したものではない。https://report.pococha.com/n/nbf2c1188a729 ・ https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- 11/30は既存候補デビューぽこトレが12:00開始、23:59終了・E1〜D3掲載。同日23:59終了の既存候補はメッセージ花火制作権（フラッシュミントグリーン×ガーガー、A1〜S6）、LILY Classic（S3〜S6）、夜のバラ編（D1〜S6）。申込・プライズ獲得条件・公式IDは保留。EMBER版は11/27 23:44、11月94件・12月105件の一覧件数を個別確認件数としない。候補表の追加・重複はなし。https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- 今後はSKE48アフタートーク12/1〜12/10（初回20:30青木莉樺・西井美桜）、LIVESTAR抽選券企画12/1〜12/15、Rain Tree12/4〜12/21各段階。既存条件を再確認。LIVESTARの11/29までのD以上到達条件日は経過、参加申請は12/15 23:59まで。個人マイイベは期間の本文記載なく現開催とは断定しない。各詳細は既存記録と上記出典を参照。

### 未確認・保留（参考・事務所企画と取得制約）

- ONECARATのクリスマスコスプレ企画は既存開催回（11/1〜11/30）を再照合。申請フォーム経由の締切は11/30 23:59、達成前申請可、条件達成者から抽選7名。告知の対象条件画像を閲覧し、11月の配信8時間以上と期間内C1到達、11/1時点E1〜D3対象、同日時点C1以上は対象外という記載を確認。画像・本文は転載せず参照のみ。事務所固有企画をPococha全員対象に扱わない。https://one-carat.com/campus/archives/90198?salary=true ・ https://one-carat.com/campus/wp-content/uploads/40.jpg
- 12月誕生日ランキングLPは今回も本文取得不可。公式X直接403、Instagram取得失敗、YouTube取得不可。SNS検索抜粋・ミラーを公式本文として採用しない。アプリ内限定条件・未取得告知画像・動画説明欄を次回へ繰越。タイトル未定企画のファミリー内部にはアクセスせず公開noteのみ確認。HAISHIN LAB不使用。https://www.pococha.com/ja/lp/birthday-ranking-01-202612 ・ https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

## 2026-11-29（日本時間）

### 参考・12時台の再照合

- 直近保存0f58ed28346a8813f39ef292b698c1249ff3c61e（11/29 00:07日本時間）の24時間前まで重ね、開催中・直近締切・11月から12月の予告を再確認。公式noteトップ、POCO LAND、SKE48出演者公式、Rain Tree運営発表、LIVESTAR、321一覧、個人note、EMBER11月／12月を再読込。新しい公式開催期間の変更・中止の確定0件。同じ開催回は再登録せず既存公式行・候補表を参照する。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- 本日の肉の日3アイテムは公式oEmbedで再取得し11/29 00:00〜23:59、既存告知と一致。ぽこチャレは12/2 23:59:59まで、SKE48アフタートーク12/1〜12/10の全10回開始予定とRain Tree各段階の日付も変更確認なし。各配信の終了時刻は追加確認できていない。https://x.com/pococha_jp/status/2125537483567878358 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://ske48.co.jp/news/detail/60709 ・ https://dena.com/jp/news/5484/
- 本日開始の第三者候補はもこもこ猫耳ヘアバンド（12:00〜23:59、D3〜S6）。本日終了の既存候補はLILY Modern（S3〜S6）、しらスタ審査編（D1〜S6）、ブロンズ・シルバー楽曲制作（D1〜C3）、SAB楽曲制作（B1〜S6）、新人戦決勝（D1〜S6）で、終了はいずれも23:59掲載。申込締切・獲得条件・公式IDは未確認。EMBER11/27 23:44版の11月94件・12月105件という一覧件数を今回の個別照合件数とは数えない。https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- LIVESTARのPococha参加は11/29までにDランク以上到達、申込は12/15 23:59まで。対象期間12/1 00:00〜12/15 23:59・景品100点という既存条件に変更確認なし。今回本文に獲得枚数確認へのリンクが表示されるが、個別実績の照合は行わない。個人マイイベの正確な期間は本文記載なく、現在開催中とは断定しない。https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://note.com/tanaka_deke813/n/nb300b83e0f67

### 未確認・保留（参考・誕生日ランキングの公式SNS部分取得）

- 11/25付公式X投稿2125522382739898810を公式oEmbed APIで取得し、投稿者pococha_jp・投稿URL・日付を照合。12月編の予告と誕生月限定称号は本文確認できたが、取得本文の末尾は「※…」で省略されており、2026年12月で終了という全文はこの経路でも確認できていない。検索ミラーの終了記載を公式本文確認に昇格させない。https://x.com/pococha_jp/status/2125522382739898810 ・ https://publish.twitter.com/oembed?url=https%3A%2F%2Fx.com%2Fpococha_jp%2Fstatus%2F2125522382739898810&omit_script=true
- 上記本文内短縮リンク2kBW4pwS82をたどり、実際の転送先がbirthday-ranking-01-202612であることを確認。LPの取得HTMLはタイトルのみで本文・画像なし。従来参考の02ページとは区別して正しいリンクを保持し、開催開始終了日時・ランク・受取締切・企画終了日を推測しない。https://t.co/2kBW4pwS82 ・ https://www.pococha.com/ja/lp/birthday-ranking-01-202612
- X直接本文は403、Instagram・YouTubeは取得不可。肉の日は公式oEmbed全文、誕生日は同APIの部分本文という確認状態を区別。合同クリスマスCanvaも本文0行、動画説明欄・告知画像・アプリ内全件の未取得範囲を繰り越す。HAISHIN LAB不使用。https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://activation-cp202412.my.canva.site/christmas2026


### 公式本文で確認

- SKE48 18周年振り返りアフタートーク：12/1〜12/10。全10回、各回メンバーがコンサートを振り返る。SKE48公式11/9記事本文で日付を確認。https://www.pococha.com/ja-jp/lp/ske48-18th-202611 ・ https://ske48.co.jp/news/detail/60709

### 未確認・保留（参考・公式SNSと配信の補足）

- いい肉の日アイテムは公式X投稿2125537483567878358を公式oEmbed APIで本文取得し、投稿者pococha_jp・投稿URLを照合。11/29 00:00〜23:59に肉の日ばんざい、焼肉（肉の日）、厚切りステーキ（肉の日）が登場する告知。API内の日付リンクは11/25。ランキングやミッションの条件・対象ランク・プライズ・申込は本文に記載なく、価格も推測しない。Pocochaドメインの対応告知URLを特定できていないため公式入力行へは追加しない。検索ミラーを根拠とした確認ではなく、公式埋め込み本文の確認として区別。告知画像は未取得。https://x.com/pococha_jp/status/2125537483567878358 ・ https://publish.twitter.com/oembed?url=https%3A%2F%2Fx.com%2Fpococha_jp%2Fstatus%2F2125537483567878358&omit_script=true
- SKE48各回は下表の開始予定のみ本文確認、終了時刻・個別申込締切・配信IDは未特定。全体企画11/9〜12/10、1K到達でファミリー申請可能、11/20までの5K到達者向け舞台裏特別配信と推しチーム称号の既存条件は過去期限のため現在の新規参加条件と混同しない。特設LPと別SKE48サイトは取得不可／本文0行。https://ske48.co.jp/news/detail/60709 ・ https://www.pococha.com/ja-jp/lp/ske48-18th-202611 ・ https://ske48theater.pococha.com/

| 配信日 | 開始（日本時間） | 出演者 |
| --- | --- | --- |
| 12/1 | 20:30 | 青木莉樺・西井美桜 |
| 12/2 | 20:30 | 川村昇子・田村真悠 |
| 12/3 | 20:30 | 荒野姫楓・篠原京香 |
| 12/4 | 20:30 | 北川愛乃・佐藤佳穂 |
| 12/5 | 19:00 | 石黒友月・倉島杏実・坂本真凛 |
| 12/6 | 19:00 | 竹下茉莉花・中尾楓華・矢島凪 |
| 12/7 | 20:30 | 杉本りいな・山村さくら |
| 12/8 | 20:30 | 伊藤実希・奥野心羽 |
| 12/9 | 20:30 | 松川みゆ・南澤恋々 |
| 12/10 | 20:30 | 赤堀君江・太田彩夏・太田愛恵 |

### 参考・再照合と確認範囲

- 検索は直近保存2870ba54dd303a695eab0733788cba951629a327（11/28 12時台）の24時間前まで重ね、月末・12月予告も対象。公式noteトップ、POCO LAND、おいも、Rain Tree運営発表、SKE48出演者公式、LIVESTAR、321一覧、個人note、EMBER11月／12月を本文再確認。おいもは公式11/28 23:59終了を経過、称号受取12/5 23:59まで。ぽこチャレは12/2 23:59:59までで受付同時刻。既存開催回の重複行は追加しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- LIVESTARのDランク以上到達条件は11/29まで、申込は12/15 23:59までのまま。本日の第三者候補は既存表のもこもこ猫耳ヘアバンド（11/29 12:00〜23:59、D3〜S6）、明日11/30はデビューぽこトレ（12:00〜23:59、E1〜D3）。LILY Modern、しらスタ、楽曲制作、新人戦決勝など本日終了の既存候補もカレンダー本文で再確認。公式ID・獲得条件・締切は未確認。EMBER11/27 23:44版から変更確定なし。https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- X直接本文は取得拒否、Instagram・YouTubeも取得不可。肉の日1投稿だけは別経路の公式oEmbedで本文確認。公式お知らせ一覧・合同Canvaは本文0行、321詳細サイトは今回取得不可。動画説明欄・画像だけの条件・アプリ内全件は未確認で取得漏れ範囲を繰越し。HAISHIN LAB不使用。https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://www.pococha.com/ja/news ・ https://activation-cp202412.my.canva.site/christmas2026 ・ https://321christmas2026.studio.site/

## 2026-11-28（日本時間）

### 参考・12時台の再照合と確認範囲

- 直近保存a9b44267427717c86d2e5b0b5bdaf1656f96e052（11/28 00:02日本時間）の24時間前まで重ね、11月末・12月予告も再検索。公式noteトップ、おいも大収穫祭、POCO LAND、Rain TreeのDeNA公式本文、LIVESTAR事務所公式、321告知ページ、個人noteを再読込。新しい公式開催日程の変更・中止の確定0件。同じ開催回の公式行は再登録しない。おいもは11/28 23:59終了、ぽこチャレは12/2 23:59:59終了・同時刻までエントリ可のまま。各対象・特典・注意点は既存公式行を参照。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://dena.com/jp/news/5484/ ・ https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321.inc/info/event/9485 ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- 本日11/28開始の第三者掲載は既存表の激辛麺セット（12:00〜23:59、D3〜S6）と夜のバラ編（12:00〜11/30 23:59、D1〜S6）。11/29はもこもこ猫耳ヘアバンド（12:00〜23:59、D3〜S6）、11/30はデビューぽこトレ（12:00〜23:59、E1〜D3）を本文再確認。EMBER11月94件・12月105件の一覧の版は11/27 23:44へ更新されたが、件数は今回個別照合した件数ではない。公式個別ID・エントリ・獲得条件は未確認で、既存候補に重複追加しない。https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- 12月のTEAM CUPは12/4 12:00〜12/6 23:59・D1〜S6で掲載。旧候補にあったボイス限定の表記が今回一覧にないため条件相違を保留、制限撤廃とは断定しない。TGCしずおか2027は12/4 12:00〜12/8 23:59・C1〜S6掲載で、既存ライブタイムズ記事の予選別条件と一括の掲載ランクを混同しない。https://yotei.ember-w.com/events/2026-12/ ・ https://livetimes.jp/article/67555/
- LIVESTARはPococha参加に11/29までのDランク以上到達が必要、申込は12/15 23:59までという既存条件のまま。321詳細サイトは今回取得不可、個人マイイベは本文に正確な期間がなく現在開催中と断定しない。https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/ ・ https://321christmas2026.studio.site/ ・ https://note.com/tanaka_deke813/n/nb300b83e0f67

### 未確認・保留（参考・SNSとアプリ内限定範囲）

- 誕生日アイテムランキング12月編の終了告知という検索抜粋は継続保留。公式X投稿2125522382739898810本文と短縮リンク、12月LPは今回取得不可で、ミラーの表示だけから2026年12月終了を公式確認済みにしない。Instagram・YouTubeも取得不可。公式お知らせ一覧・合同クリスマスCanvaは本文0行。アプリ内条件、告知画像だけの条件、動画説明欄は追加確認なし。HAISHIN LAB不使用。未取得範囲は次回へ繰り越す。https://x.com/pococha_jp/status/2125522382739898810 ・ https://t.co/IQAfT6Ovsn ・ https://www.pococha.com/ja/lp/birthday-ranking-02-202612 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://www.pococha.com/ja/news ・ https://activation-cp202412.my.canva.site/christmas2026

### 第三者カレンダーで確認した候補（参考・終了済み事務所対抗戦の追加照合）

- ギルドカップ2026はPococha for Businessの4/8告知本文で9/10開始〜11/14最終総力戦終了、全6団体戦と確認。TOP10はエントリ時S1〜S6を10名、DRAFT10はB1〜B3を2名・A1〜A3を4名・S1〜S6を4名。両ステージ参加可・同一ライバー重複不可、団体戦期間中は他アプリ内イベント参加不可。事務所ポイント同点時は団体戦イベントpt合算で判定。各団体戦の開始終了時刻・エントリ締切・画像内プライズ条件は未確認。副将戦の公式ID guildcup2026_top10_fukusho_1_001_224920はページ本文0行で今回の細日程を確定せず、参考記録に置く。https://note.com/pocochaforbiz/n/nd46e3309ce13 ・ https://event.pococha.com/en-us/festivals/guildcup2026_top10_fukusho_1_001_224920
- Randiantの11/15事務所公式本文はTOP10総合3位と同期間を掲載し運営側ルール記事へリンクしている。個人minnminnの9/15公開noteは代表選出を記載するが日程・最終順位の独立裏付けには使わない。いずれも現在開催中・新規開催として扱わず、事務所対抗という種別を除外しないための終了済み照合。https://www.randiant.com/news/guild-cup-2026/ ・ https://note.com/minnminn0221/n/n7a3f036cf78c

### 公式本文で確認

- Rain Tree 韓国公演特別企画 リレー配信：12/4〜12/18。メンバー16名が2人1組で全8回のトーク配信。11/26のDeNA公式発表で期間を確認。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://dena.com/jp/news/5484/
- Rain Tree 韓国公演特別企画 オフショット投稿と現地配信：12/19〜12/21。ファミリー限定チャンネルに毎日投稿、現地からの限定配信も予定。参加申請は12/18 23:59時点でRain Tree公式アカウントの5Kエール級コアファンに到達した方。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://dena.com/jp/news/5484/

### 未確認・保留（参考・公式発表の補足）

- Rain Tree全体企画は12/4〜2027年2月末という公式表記。ウォッチパーティーは2027年2月上旬頃から全8回のファミリー限定配信予定で、各回の日時・出演者・終了日は未特定。特設LPは本文0行で個別アカウント・画像条件を取得できず。申請操作方法・各回の申込期限・ランク条件・プライズの記載は今回確認できていない。日時は変更の可能性あり。DeNA公式サイト本文と同社配信リリースを照合したが同じ発表なので独立した裏付け2件とは数えない。https://dena.com/jp/news/5484/ ・ https://prtimes.jp/main/html/rd/p/000000268.000013971.html ・ https://www.pococha.com/ja-jp/lp/raintree-seoul-202612
- SPACE DISCO COUNTDOWN KAGOSHIMA 2026→2027 supported by Pocochaは主催Afro&Co.発表で12/31 21:00〜2027/1/1 01:00の会場開催、MBC南日本放送アカウントでPococha配信予定。これは会場日時で、アプリ配信の開始終了とは断定しない。出演マーク・パンサー、afromance、GO、Satoshi Miya、k;tea、U-hey。会場入場無料・LINE事前登録は近日受付予定、アプリ視聴のランク条件・エントリ・プライズは未確認。Pococha公式個別ページの裏付けは未取得なので公式入力行へ入れない。https://prtimes.jp/main/html/rd/p/000000125.000112819.html ・ https://spacedisco.jp/

### 未確認・保留（参考・Rain Tree全体と各回詳細）

- Rain Tree企画全体はDeNA本文に12/4〜2027年2月末、ウォッチパーティーは2027年2月上旬頃から全8回とある。各回の日時・出演者、終了時刻、プライズ有無は特定できていない。公式LPはタイトルだけで本文抽出0行、公式X・配信アカウントの詳細は未取得。開催日が確認できた上記2段階だけを公式行に分け、全体の終了日を日付へ推測変換しない。同じDeNA発表のPR TIMES・ORICON掲載は独立した裏付けと数えない。告知日は11/26（PR TIMESは18:00、ORICON転載は19:16表示）。https://www.pococha.com/ja-jp/lp/raintree-seoul-202612 ・ https://dena.com/jp/news/5484/ ・ https://prtimes.jp/main/html/rd/p/000000268.000013971.html ・ https://www.oricon.co.jp/pressrelease/3105755/

### 第三者カレンダーで確認した候補（参考・事務所主催と追加開催回）

- LIVESTARクリスマス抽選券獲得イベント2026。事務所公式11/26本文を確認。集計12/1 00:00〜12/15 23:59、フォーム申込も12/15 23:59までで期間初日へ遡及。Pocochaは11/29までにDランク以上へ到達が条件、1人1アプリ1アカウント。イベントptでノーマル抽選券15000ptごと1枚、4枚分でプレミア1枚へ自動換算（同じptの二重付与なし）、上限プレミア15枚・ノーマル50枚。景品100点（プレミア20・ノーマル80）、景品一覧は12/9、抽選12/23（時刻・配信先は後日）。当選上限は1人プレミア1点・ノーマル5点、抽選対象はライバーのみで受取先を本人が選べる。所属条件の具体的範囲は本文で特定できず。Pococha運営公式イベントとは分離。https://livestar-tokyo.co.jp/christmas-lottery-ticket-event-2026/

EMBER12月本文（11/26 22:36版）に掲載。既存#3予選とは別段階として保存。各回の参加方法・締切・プライズ条件・公式IDは未確認。https://yotei.ember-w.com/events/2026-12/

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| Kimono MUSE 創刊号 専属モデル出演権 #3 準決勝 | 12/5 18:00〜12/11 20:59 | E1〜S6 |
| Kimono MUSE 創刊号 専属モデル出演権 #3 決勝 | 12/16 18:00〜12/20 20:59 | E1〜S6 |

### 参考・23:57開始の確認範囲

- 直近保存9e3aab6618b8d902dc1fece35697502a241ec691（11/27 12時台）の24時間前まで重ねて再検索。公式noteトップ・おいも大収穫祭・POCO LAND、321一覧、個人note、EMBER11月／12月本文を再確認。おいも11/28 23:59、ぽこチャレ12/2 23:59:59終了は変更なし。同じ開催回は再登録せず既存行参照。明日11/28開始の第三者候補は既存表の激辛麺セットと夜のバラ編で公式化しない。公式開始12:00と第三者ぽこチャレ15:00の相違を保留継続。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/
- 公式Xは403、Instagram・YouTubeは取得不可。公式お知らせ一覧、Rain Tree特設LP、合同クリスマスCanvaページは本文0行で画像・動画説明欄も確認できず。検索抜粋やミラーを公式本文確認に数えない。HAISHIN LABは利用しない。全アプリ内イベントの網羅確認には至らず、未取得範囲は次回へ繰り越す。https://x.com/pococha_jp ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha ・ https://www.pococha.com/ja/news ・ https://activation-cp202412.my.canva.site/christmas2026
## 2026-11-27（日本時間）

### 参考・11:55開始の再照合

- 公式noteトップ、POCO LAND、おいも大収穫祭、20Starsリスナーミッションの本文を再確認。新しい公式開催日程・変更・中止の確定は0件。おいもは11/28 23:59まで、ぽこチャレは12/2 23:59:59まででエントリ期限も同時刻。同じ開催回の公式行は追加しない。対象部門・獲得ポイント等のアプリ内条件は追加確認なし。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa
- 前回の保存成功a703201b5ea000d442ed096337c220d61213e720の11/27 00時台から24時間重ね、開催中・11月末・12月予告も対象に再検索。321一覧、個人note本文の既存情報に確定した変更なし。公式X本文・Instagram・YouTubeは取得不可、動画説明欄・画像のみ条件・アプリ内全件は確認できていない。検索だけの情報を本文確認に数えず、HAISHIN LAB不使用。https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://x.com/pococha_jp/status/2124412575731294210 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

### 第三者カレンダーで確認した候補（参考・12月予告の追加）

掲載元本文は11/26 22:36更新表示。下表5開催は公式ID・参加方法・締切・プライズ条件を照合できていない第三者掲載。開催日順に保存し、公式確認済み入力へ重複登録しない。https://yotei.ember-w.com/events/2026-12/

| 名前 | 開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| Music Pococha Live!! in NAGOYA | 12/19 12:00〜12/23 23:59 | C1〜S6 |
| 大変身！レトロ着物撮影 | 12/19 12:00〜12/23 23:59 | C1〜S6 |
| 熊本駅広告 | 12/24 12:00〜12/30 23:59 | C1〜S6 |
| 年末年始ぽこチャレ | 12/28 15:00〜2027/1/3 23:59 | E1〜S6 |
| キックオフセレモニー出演権 | 12/29 12:00〜12/31 23:59 | C1〜S6 |

- 上表は5開催。カレンダー掲載の既存11月ぽこチャレ15:00開始と公式12:00開始の相違は継続し、公式時刻を優先。11/27開始候補のSAB楽曲制作・新人戦決勝は既存記録を参照して重複を避ける。https://yotei.ember-w.com/events/2026-11/
- Activation Group・WASABI合同クリスマス企画という検索結果を発見。検索抜粋に12/1開始・11/27 10:00エントリ締切との表示があるが、リンク先本文は0行で確認できず、名称・主催・開催期間・締切の確定情報にしない。公式アプリ内企画としての裏付けも保留。次回本文取得を繰り越す。https://activation-cp202412.my.canva.site/christmas2026

### 参考・再照合と確認範囲

- 00時台に公式noteトップ、POCO LAND、おいも大収穫祭、20Starsリスナーミッションの本文を再確認。新しい公式日程変更・中止の確定なし。おいも11/25 12:00〜11/28 23:59、ぽこチャレ11/26 12:00〜12/2 23:59:59はいずれも公式開催期間内。ぽこチャレのエントリ期限も12/2 23:59:59、全クリアで20Stars加点・同時エントリ可。対象部門のアプリ内詳細は未確認、第三者15:00開始とは混同しない。既存公式行は重複追記しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/n6bfccb14eefa
- 321一覧、ONECARATの月間75時間企画とコスプレ企画、個人note本文を再照合。既存の期間・締切から新しい変更の確定なし。個人マイイベは正確な期間が記載なく開催中とは断定しない。公式X個別本文・Instagram・YouTubeは取得不可。画像だけの条件、アプリ内詳細、動画説明欄は追加確認なし。検索対象は既定ブランチ保存成功11/25 12時台の24時間前まで重ね、未統合11/26記録も本PRで保全して12月予告を含め再確認。HAISHIN LAB不使用。https://321.inc/event ・ https://one-carat.com/campus/archives/89629 ・ https://one-carat.com/campus/archives/90198 ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://x.com/pococha_jp/status/2124412575731294210 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha
- 端末環境が復旧したため、検証待ちPR #193に今回の差分をまとめて再検証。旧11/26記録中のnpm run check未実施は当時の履歴として保持する。計算・画面・既存ボーダー・生成データは編集しない。

### 第三者カレンダーで確認した候補（参考・開催回の追加）

- Kimono MUSE 創刊号 専属モデル出演権 #3 予選はEMBER本文に11/26 18:00〜12/2 20:59、E1〜S6で掲載。旧#1/#2とは別開催回として参考保持。公式個別ページ・対象条件・締切・プライズ獲得条件は未確認で公式入力には混ぜない。旧版本文の追加表示を確認したがページ版の日付は再特定していない。https://yotei.ember-w.com/events/2026-11/
- 本日11/27開始の既存候補はSABはじめてのオリジナル楽曲制作（12:00〜11/29 23:59、B1〜S6）と新人戦決勝戦（同期間、D1〜S6）。公式詳細・参加締切・報酬条件は未確認。既存表を参照し重複登録しない。https://yotei.ember-w.com/events/2026-11/
- オーディションプラスのKimono MUSE主催掲載を本文確認。募集締切11/22、Pococha予選・準決勝・決勝を含む選抜、本選1stの期間に2027/1/6〜2025/1/10という年の矛盾あり。今回の#3の期間・条件への裏付けには使わず、誤記を推測訂正しない。https://audition.nerim.info/audition-202611/audition-2026090828.html

## 2026-11-26（日本時間）

### 参考・再照合と確認範囲

- 00時台に公式noteトップ、おいも大収穫祭、POCO LAND本文、321一覧、個人note、EMBER11/23 13:32版を再確認。新しい開催日時変更・中止の確定なし。本日11/26 12:00開始予定のぽこチャレは12/2 23:59:59終了、エントリ期限も同時刻。他イベント同時エントリ可。おいもは11/28 23:59までの公式開催期間内。アプリ内稼働は未確認。既存開催回を重複登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/
- 本日開始の第三者候補は既存表のデビューぽこトレ（12:00〜23:59、E1〜D3）、ブロンズ・シルバー楽曲制作（12:00〜11/29 23:59、D1〜C3）、LILY Classic（12:00〜11/30 23:59、S3〜S6）。公式ID・締切・プライズ条件は未確認。ぽこチャレの第三者15:00開始表記と公式12:00の相違は継続保留し、公式時刻を維持する。https://yotei.ember-w.com/events/2026-11/ ・ https://report.pococha.com/n/nbf2c1188a729
- 誕生日アイテムランキングの12月終了という検索抜粋を見つけたが、公式個別本文は取得不可。11月公式LPも本文0行で画像未確認のため終了を確定しない。別企画のアニバーサリープロジェクト公式1/13本文を確認し、タイムライン募集D1以上、誕生月アイテム111コイン相当3個、SMS認証、イベントポイントには反映されないことを参考記録。対象回の終了日時は未特定で公式反映欄には追加しない。https://www.pococha.com/ja/lp/birthday-ranking-02-202611 ・ https://report.pococha.com/n/ne913c1c0c275
- X個別本文・公式Instagram・YouTubeは今回取得不可。検索抜粋やミラーを公式本文確認と数えず、アプリ内詳細・画像のみ条件・動画説明欄は未確認。検索は前回保存11/25 12時台の24時間前まで重ね、月跨ぎと開催中も対象。HAISHIN LAB不使用。端末実行環境が利用できずnpm run checkは今回未実施。確認済み差分は参考資料に限定し、冒頭説明・既存行・生成データ・画面・計算は変更しない。https://x.com/pococha_jp/status/2124412575731294210 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

## 2026-11-25（日本時間）

### 参考・12時台の再照合

- 11/25 12時台に公式noteトップ・おいも大収穫祭・POCO LAND・20Starsリスナーミッションの本文を再読込。新しい日時変更・中止の確定なし。おいもは公式開催期間11/25 12:00〜11/28 23:59に入ったが、アプリ内の稼働状態は未確認。明日開始のぽこチャレは公式11/26 12:00、エントリ期限12/2 23:59:59のまま。既存の同開催回を再登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa
- EMBER12月版は11/23 13:32表示へ更新され、CDE/SAB両部門がE1〜S6掲載となった。旧12月版の部門別ランクと異なるため履歴を保全し、アプリ内条件が確認できるまで採用しない。開始15:00掲載と公式12:00の不一致も継続。11月版の本日開始候補3件（シャイニー、LILY Modern、しらスタ審査編）は先の表から変更確認なし。各申込締切・獲得条件・公式IDは未確認。https://yotei.ember-w.com/events/2026-12/ ・ https://yotei.ember-w.com/events/2026-11/
- 321一覧、個人note本文も再読込。事務所抽選会の詳細サイトは今回取得不可、前回の確認済み条件は履歴参照にとどめ新規変更とは扱わない。個人マイイベの期間は依然記載なし。公式X個別本文・Instagramトップ・YouTubeは再取得不可、アプリ内詳細・画像条件は確認できず。検索抜粋・ミラーを本文確認に数えず、HAISHIN LAB不使用。検索期間は直近保存11/25 00時台の24時間前まで重ね、12月予告と開催中も対象。https://321.inc/event ・ https://321christmas2026.studio.site/ ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://x.com/pococha_jp/status/2124412575731294210 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha

### 第三者カレンダーで確認した候補（参考・事務所企画の本文補足）

- ONECARAT 11月マンスリーキャンペーン。10/30告知、対象期間11/1〜11/30（開始終了時刻は記載なし）。ONECARAT所属の全ランクが対象で月間時間ダイヤ75時間を取り切った方から抽選10名、選べるプライズ。達成後にフォーム申請、締切12/4 23:59。達成前の申請は無効、未申請・期限後は受付不可。マグカップ・文字クッションは12月頃渡し予定。全景品とイラスト条件の画像は今回未確認。Pococha運営公式のアプリ内イベントとは分離する。https://one-carat.com/campus/archives/89629
- ONECARAT クリスマスコスプレ企画の既存参照先を本文で補足。10/30告知、11/1〜11/30（開催時刻記載なし）。条件達成者から抽選7名にクリスマスコスプレ。参加申込締切11/30 23:59、達成前の申請可。対象者・達成条件は画像で本文から読めず未確認、マンスリー企画の全ランク・75時間条件を流用しない。アプリ内イベントとしての公式裏付けは未確認。https://one-carat.com/campus/archives/90198

### 参考・再照合と確認範囲

- 00時台に公式noteトップ、おいも大収穫祭、POCO LAND、20Starsリスナーミッションの本文を再読込。新しい公式日程変更・中止の確定なし。おいもは本日12:00開始、11/24 20:00のランク判定時点は経過。既存の公式行は同じ開催回のため追加しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n6bfccb14eefa
- ぽこチャレは公式本文11/26 12:00〜12/2 23:59:59、第三者のCDE/SAB掲載は15:00開始で相違継続。11月版の両部門E1〜S6表示と12月版のCDE E1〜C3／SAB B1〜S6表示も異なり、部門条件はアプリ内未照合。公式の開始時刻を維持し、第三者のランクは確定値として取り込まない。https://yotei.ember-w.com/events/2026-11/ ・ https://yotei.ember-w.com/events/2026-12/
- 321事務所一覧と個人note本文を再確認。既存のクリスマス大抽選会・12月誕生日回・Music Pococha Live大阪マイイベとの新しい条件差分なし。個人マイイベの正確な開催期間は記載なし。https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67
- 公式Xの個別投稿は取得拒否、公式Instagramトップは取得失敗、YouTube候補URLも取得拒否。対象投稿本文・告知画像・動画説明欄は今回確認できず、検索抜粋やミラーを公式本文確認に数えない。アプリ内詳細と画像だけの達成ポイントも未確認。https://x.com/pococha_jp/status/2124412575731294210 ・ https://www.instagram.com/pococha_jp/ ・ https://www.youtube.com/@pococha
- 検索対象は直近保存11/24 12時台の24時間前まで重ね、開催中・月末から12月の予告も確認。下表は本文で新たに拾った候補の事実要約。全アプリ内イベントの網羅を保証する件数ではない。HAISHIN LAB不使用。

### 参考・Code向けの取り込み仕様照合

- 対象automation/extract-task-events.mjs、既定ブランチ(root)・44ff7c2491b400e100988a5978d3ba4d70ab0e67。最新版の依頼は第三者候補を公式入力に混ぜない条件だが、現行extractTaskEventsは候補見出しの非公式URL付き期間行もpococha-official-taskとして出力する。メモリ内のダミーMarkdownを関数に渡す読取専用再現で1行出力、同じ見出しに参考を付けると0行を確認。今回の候補は全て参考欄に隔離して回避し、コード・生成データ・既存履歴は変更しない。Code向け完了条件は公式本文で確認欄と許可公式ドメインだけを取り込み、候補・保留を取り込まないこと、および既存公式行の日時・重複排除を保つ検証。追加の作業依頼・タスクは作成していない。https://github.com/Yoshi2026s/poco-meter/blob/44ff7c2491b400e100988a5978d3ba4d70ab0e67/automation/extract-task-events.mjs

### 第三者カレンダーで確認した候補（参考・公式未照合）

出典はEMBERの11/23 13:32版。以下12開催回の名称・期間・ランクは第三者掲載のみ。エントリ方法・締切・個別プライズ獲得条件・公式IDはいずれも未確認。既存の開催中候補は過去節を参照し重複登録しない。https://yotei.ember-w.com/events/2026-11/

| 候補 | 掲載開催期間（日本時間） | 掲載ランク |
| --- | --- | --- |
| ポコリンミニ シャイニー | 11/25 12:00〜23:59 | D3〜S6 |
| Black Profile LILY Modern Rule | 11/25 12:00〜11/29 23:59 | S3〜S6 |
| 歌うまオリジナル楽曲 〜しらスタ審査編〜 | 11/25 12:00〜11/29 23:59 | D1〜S6 |
| デビューぽこトレ（11/26回） | 11/26 12:00〜23:59 | E1〜D3 |
| はじめてのオリジナル楽曲制作 ブロンズ・シルバー | 11/26 12:00〜11/29 23:59 | D1〜C3 |
| Black Profile LILY Classic Rule | 11/26 12:00〜11/30 23:59 | S3〜S6 |
| はじめてのオリジナル楽曲制作 SAB | 11/27 12:00〜11/29 23:59 | B1〜S6 |
| 新人戦 決勝戦 | 11/27 12:00〜11/29 23:59 | D1〜S6 |
| 配信で激辛チャレンジ！激辛麺セット | 11/28 12:00〜23:59 | D3〜S6 |
| 復刻版 Blooming Flowersプロフィール 夜のバラ編 | 11/28 12:00〜11/30 23:59 | D1〜S6 |
| もこもこ猫耳ヘアバンド | 11/29 12:00〜23:59 | D3〜S6 |
| デビューぽこトレ（11/30回） | 11/30 12:00〜23:59 | E1〜D3 |

- TGCしずおか2027ステージ出演権はライブタイムズ11/12本文で12/4〜12/8、エントリ11/26〜12/2 01:59を確認。1st S1〜S6の1・2位、2nd C1〜A3の1位に出演権、事前審査合格が必要との掲載。開催時刻・公式イベントID・その他条件は未確認、Pococha公式裏付けには数えない。https://livetimes.jp/article/67555/

## 2026-11-24（日本時間）

### 第三者カレンダーで確認した候補（参考・事務所資料）

- 321 AWARDのPococha年間ランキング。事務所公式ページの本文で集計期間2026/1/1〜12/31、TOP10招待・TOP5表彰を確認。ページ更新表示11/23 06:24日本時間。集計の開始終了時刻・詳細な対象条件・応募締切・点数算出基準は同本文で未確認。掲載順位は中間状況で最終結果とは扱わず、ライバー名・順位の転載はしない。Pococha運営の公式イベントとは分離して参照保存。https://award.321.inc/2027/liver

### 参考・再照合

- 11/24 12時台：公式noteトップ、おいも本文、POCO LAND本文、321一覧、個人note、EMBER11/23 13:32版を再読込。新たな日程変更・中止の確定なし。おいも対象ランク判定は今日20:00、開催は明日11/25 12:00〜11/28 23:59で変更確認なし。既存の同開催回は再登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/
- 今日開始候補のウトのつぼ缶、WINGプロフィール、メッセージ花火制作権は前回の第三者掲載と期間・ランク一致。公式ID・締切・プライズ条件は未確認。検索期間は前回保存11/24 00時台の24時間前まで重複し、12月予告も再確認。SNS対象個別本文・動画説明欄・アプリ内詳細・画像だけの条件は追加確認なし。HAISHIN LAB不使用。

- 11/23 23時台に公式noteトップ、おいも大収穫祭本文、きせかえ人気投票、321一覧、個人note、EMBER11/21 21:40版を再読込し、新しい開催日時変更・中止の確定なし。きせかえ投票の公式案内期間は11/23までだが終了時刻・フォーム閉鎖状態は未確認。おいも対象ランク判定は11/24 20:00、開催11/25 12:00〜11/28 23:59のまま。既存同開催回は重複登録しない。https://report.pococha.com/ ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/n0f40d159ce34 ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/
- 11/24の第三者掲載はウトのつぼ缶（12:00〜23:59、D3〜S6）、WINGプロフィール（12:00〜11/26 23:59、D1〜S6）、メッセージ花火制作権フラッシュミントグリーン×ガーガー（12:00〜11/30 23:59、A1〜S6）。公式ID・締切・プライズ条件は未確認で既存候補と照合継続。https://yotei.ember-w.com/events/2026-11/
- 検索期間は前回保存11/23 12時台の24時間前まで重複。開催中と12月予告も再確認。個人X/Instagramの対象個別本文、YouTube説明欄、アプリ内詳細、画像だけの条件は追加確認なし。検索抜粋は確定資料に使わずHAISHIN LAB不使用。

## 2026-11-23（日本時間）

### 参考・公開反映と再照合

- 11/23 12時台：Kimono MUSE創刊号専属モデル選抜#2の公式11/10記事本文で、準決勝11/7〜11/13、決勝11/18〜11/22を確認。旧候補#1と今回#2の回の相違は公式の#2を根拠として記録。時刻・ランク・締切・プライズ獲得条件は同本文で未確認、第三者の時刻と混ぜて公式確定にしない。別開催を断定せず旧履歴保全。公式リンク先の準決勝ページは本文抽出0行。https://report.pococha.com/n/n9a17730b03fb ・ https://event.pococha.com/ja-jp/festivals/Kimono_MUSE_1_001_227050
- きせかえ人気投票は今日11/23まで（終了時刻記載なし）。アプリ内フォーム、1アカウント1回、複数アカウント投票不可、送信後の変更・取消不可。おいも大収穫祭の開催11/25 12:00〜11/28 23:59、対象ランク判定11/24 20:00の条件を再確認。既存同開催回への補足で重複追記しない。https://report.pococha.com/n/n0f40d159ce34 ・ https://report.pococha.com/n/n642997ac8aa1
- 公式noteトップ、321一覧、個人note、EMBER11/21 21:40版を再読込。前回確認から新しい開催日時変更・中止の確定なし。今日のピンキミニタオル・デビューぽこトレ・ルーキーバナーは既存の第三者候補で公式詳細未確認。検索期間は前回保存11/23 00時台から24時間重複。SNS個別本文・動画説明欄・アプリ内詳細・画像のみの追加条件は今回確認なし。https://report.pococha.com/ ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/

- 11/22 23時台〜11/23 00時台に公開event-days.jsonを再取得。ダービーはマンスリーエンタメミッション（ダービー）の1件（12/26〜12/28）に統合され、前回の別名重複は解消。20Starsリスナーミッションも公式記事URLの1件、12/11 12:00〜12/17 23:59で日付時刻一致。公開データでの確認であり、カレンダー画面の実操作は未実施。https://yoshi2026s.github.io/poco-meter/data/event-days.json ・ https://report.pococha.com/n/n6bfccb14eefa
- 公式リスナーミッション本文、321一覧、個人note、EMBER11/21 21:40版を再読込し、新たな日程変更・中止の確定なし。公式SKE48特設サイトは本文抽出0行のため詳細未確認。https://report.pococha.com/n/n6bfccb14eefa ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/ ・ https://ske48theater.pococha.com/
- 11/23開始の第三者掲載はおねんねミニタオルピンキ（12:00〜23:59、D3〜S6）、デビューぽこトレ（同時刻、E1〜D3）、ルーキーバナー（12:00〜11/27 23:59、C1〜C3）。11/22開始POCOTOMOプロフforブロンズ〜シルバーは11/26 23:59終了、D2〜C3の掲載。公式ID・締切・プライズ獲得条件は引き続き未確認。既存候補と照合し新規の公式行には追加しない。https://yotei.ember-w.com/events/2026-11/
- 検索は前回保存11/22 11時台の24時間前まで重複、開催中と12月予告も対象。個人noteは本文確認、個人X・Instagram等の検索抜粋は確定に使わず、SNS対象個別本文・YouTube説明欄・アプリ内詳細・画像だけの条件は追加確認なし。HAISHIN LAB不使用。取得した公式記事のimg要素は見出し画像のみで必要ポイント表を確認できず、3段階の値は引き続き保留。

## 2026-11-22（日本時間）

### 公式本文で確認

- 20Stars リスナーミッション：12/11 12:00〜12/17 23:59。20Stars参加ライバーの枠でアイテムを使ったリスナーが自動対象、エントリ不要。ライバーごとにポイント集計し別枠分は合算不可。3段階の応援リスナープロフ背景を獲得し、Lv3達成ならLv1〜3を受取可能。受取操作は12/23 23:59まで。告知11/20 09:30。https://report.pococha.com/n/n6bfccb14eefa

- 11月誕生日アイテムランキング：11/1〜11/30。公式11月カレンダー画像の日付配置で確認。https://report.pococha.com/n/n803868883e7d
- 12月誕生日アイテムランキング：12/1〜12/31。公式12月カレンダー画像の日付配置で確認。https://report.pococha.com/n/n803868883e7d
- クリスマスログインボーナス：12/19〜12/25。公式12月カレンダー画像の日付配置で確認。https://report.pococha.com/n/n803868883e7d
- マンスリーエンタメミッション（ダービー）：12/26〜12/28。公式12月カレンダー画像の日付配置で確認。https://report.pococha.com/n/n803868883e7d

### 参考・画像照合と未確認条件

- 11/22 11時台：公式20Starsリスナーミッション記事の本文を追加確認。本文中にミッション1の3333pt例があるが、3段階の表画像は未読のため全必要値を確定しない。12/25のCelebration Party版も予告あり、開催時間の詳細は未確認。https://report.pococha.com/n/n6bfccb14eefa
- 公開event-days.jsonを再取得し、11月・12月誕生日ランキングとクリスマスログインは各1件で日付一致、ダービーは既存名と前回追加名の2件を確認。今回、資料の名称を既存入力のマンスリーエンタメミッション（ダービー）に統一し、自動生成で重複解消を追跡。生成JSONは直接編集しない。https://yoshi2026s.github.io/poco-meter/data/event-days.json
- POCO LAND本文、321一覧、EMBER11/21 21:40版、公式noteトップの本文を再確認。新しい中止・日時変更の確定なし。今日12時開始候補POCOTOMOプロフforブロンズ〜シルバーはD2〜C3・11/26 23:59終了の第三者掲載、公式詳細は未確認。検索期間は前回保存11/22 00時台の24時間前まで重複。個人note・SNS個別本文、Instagram・YouTube説明欄・アプリ内詳細の追加確認なし。https://report.pococha.com/n/nbf2c1188a729 ・ https://321.inc/event ・ https://yotei.ember-w.com/events/2026-11/

- 上記4件は公式記事の埋込画像を目視確認（転載なし）。時刻・対象ランク・個別参加方法・締切・報酬条件は画像に記載なく未確認。12/24〜25のPocochaクリスマスは既存のクリスマスパーティ2026との同一回候補で新規登録せず、11/25〜28のさつまいもミッションもおいも大収穫祭と重なるため別件にしない。https://report.pococha.com/n/n803868883e7d
- 公式11月画像は https://assets.st-note.com/img/1792576079-6rBi23genTWbIFhvcJqOLjzd.png 、12月画像は https://assets.st-note.com/img/1792576101-pIDYPNnAKUQ7tq1FGVTW4XBy.png 。記事投稿日10/23、日程変更の可能性の注記あり。取得確認11/22 00時台。
- EMBER本文は11/21 21:40版へ更新。11/22 12:00〜11/26 23:59のPOCOTOMOプロフforブロンズ〜シルバーは掲載D2〜C3、11/23のピンキミニタオルは12:00〜23:59・D3〜S6、デビューぽこトレは同時刻E1〜D3、ルーキーバナーは11/23 12:00〜11/27 23:59・C1〜C3。いずれも公式ID・締切・個別プライズ条件は未確認で、参考記録として保持。ぽこチャレCDE・SABは両方E1〜S6表示へ変化したが、部門条件の根拠がなく採用しない。公式本文開始12:00と掲載15:00の相違も保留。https://yotei.ember-w.com/events/2026-11/
- POCO LAND公式本文と321一覧を再読込し、新たな中止・延期の確定なし。個人note・X横断検索では追加の開催確定なし。SNS個別本文・Instagram・YouTube説明欄・アプリ内詳細は今回追加確認なし。検索期間は前回保存11/21 12時台の24時間前まで重ね、開催中と12月予告を再確認。HAISHIN LAB不使用。https://report.pococha.com/n/nbf2c1188a729 ・ https://321.inc/event

## 2026-11-21（日本時間）

### 第三者カレンダーで確認した候補（参考・事務所主催）

- 321クリスマス大抽選会2026のPococha部門。事務所公式一覧11/20掲載、応援期間12/1〜12/20、開始終了の時刻は本文に記載なし。ライバー登録は12/19 23:59まで、実績画像の撮影は12/21 01:00まで、提出は同日12:00まで。登録済みライバーとリスナーのペアで、コア10K・20K・25K・30Kがそれぞれ1・2・3・5口、1ペア最大5口。ライバーがLINEログインの応募ツールから手続きしリスナー登録は不要。12/23 18:00のYouTubeで抽選発表、賞品発送12月〜1月予定。全部賞は通常11点とぬいぐるみの計12点、Pococha確定口数上位10位の応募ペアが対象（同順位含む）。サブアカ応募不可、応募後の名前変更不可。主催事務所の告知として保存しPococha運営の公式確認とは分離。https://321christmas2026.studio.site/ ・ https://321.inc/event

### 参考・再照合

- 12時台に公式noteのPOCO LAND・おいも大収穫祭、SKE48出演者公式、321一覧、個人noteとEMBERカレンダー本文を再確認。新しい公式日程変更・中止の確定なし。ぽこチャレ開始は公式11/26 12:00、第三者CDE・SAB15:00の相違を継続保留。https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n642997ac8aa1 ・ https://ske48.co.jp/news/detail/60709 ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/
- 今日12:00開始の第三者掲載はネクター＆スクエアタンブラーとぷっくりシール（各23:59終了、D3〜S6）、新人戦（11/24 23:59終了、D1〜S6）、ar誌面出演権（11/27 23:59終了、B1〜S6）、渋谷駅広告ブラッククール編（同終了、C1〜S6）。既存回のため二重登録せず、公式ID・締切・プライズ獲得条件は引き続き未確認。https://yotei.ember-w.com/events/2026-11/
- 検索期間は前回保存11/21 00時台の24時間前まで重複。開催中・12月予告も対象。公式・個人X/Instagram個別本文、画像のみの条件、YouTube説明欄、アプリ内詳細の追加確認はなし。検索のみと本文確認を区別し、HAISHIN LAB不使用。

## 2026-11-20（日本時間）

### 公式本文で確認

- SPARK 2026 前夜祭 コラボ配信：9/9〜11/30。参加アイドルグループの16歳以上のメンバーがPocochaで配信。個別の配信予定は各アカウントのプロフィールで案内。フェス会場開催9/21〜9/23とは別の配信期間。https://report.pococha.com/n/nee12da8d8a54

- おいも大収穫祭2026：11/25 12:00〜11/28 23:59。期間中配信する全ライバー・対象アイテム使用リスナーが自動対象、エントリ不要。11/24 20:00のランクでS・A・B・C・D/Eのブロックを判定。限定称号・ぽこスターを獲得、枠TOP3称号は各枠3000pt以上の対象者から判定。称号はSMS認証と12/5 23:59までの受取が必要。告知11/18 16:30。https://report.pococha.com/n/n642997ac8aa1

### 参考・再照合

- 23時台の公式note本文には、ぽこチャレの金のぽこボックス特典をエントリ時点から12/2までと記載。12時台に確認した個人解説の12/3〜12/25という説明とは異なるため、今回の公式本文を優先して記録し、個人説明は独立裏付けにしない。公式本文の更新日時は特定できない。https://report.pococha.com/n/nbf2c1188a729 ・ https://note.com/super_hare749/n/n41dbd345f008
- ぽこチャレ開催開始は公式本文11/26 12:00、第三者カレンダーのCDE・SAB各掲載は15:00で不一致。公式開始時刻を維持し、アプリ内での部門差の根拠は未確認。https://report.pococha.com/n/nbf2c1188a729 ・ https://yotei.ember-w.com/events/2026-11/

- 11/20 23時台の本文再確認：おいも大収穫祭、POCO LAND、きせかえ人気投票に日程変更・中止の追加確定なし。321一覧、田中デケ個人note、EMBERの11/19 15:55版を再確認し、新しい開催回の確定差分なし。公式X・Instagram個別本文、YouTube説明欄、アプリ内詳細・告知画像だけの条件は今回追加確認なし。検索期間は前回保存11/20 12時台の24時間前まで重複。https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n0f40d159ce34 ・ https://321.inc/event ・ https://note.com/tanaka_deke813/n/nb300b83e0f67 ・ https://yotei.ember-w.com/events/2026-11/
- SPARKの配信期間は古い公式記事本文で今回確認。受付締切・配信終了時刻・共通プライズは本文で確定できず。期間外の会場イベントを現在開催中として扱わない。https://report.pococha.com/n/nee12da8d8a54

- 個人note本文を確認：田中デケのMusic Pococha Live大阪期間マイイベはミニポコナイト以上、対象アイテム後のダイスでアイコン等の特典。開催開始・終了の暦日と公式開催IDは本文では確定できず、アプリ公式イベントの参加条件・プライズとは別扱い。https://note.com/tanaka_deke813/n/nb300b83e0f67
- 家猫1stの11/18訂正記事はぽこチャレ受付と金箱の時期を区別。公式記事を元にした二次説明のため独立した裏付けには数えない。https://note.com/super_hare749/n/n41dbd345f008
- SKE48出演者公式の本文で特別配信企画11/9〜12/10、事前配信11/9〜11/21を確認。全体の時刻は記載なし。アプリ内条件・当日出演枠の画像情報は追加確定なし。https://ske48.co.jp/news/detail/60709

- 11/20 12時台：公式noteのおいも大収穫祭・POCO LAND・きせかえ人気投票を再読込し、新しい日程変更・中止は確認なし。第三者カレンダーは11/19 15:55更新表示へ変化。既存の開催回は重複追記しない。https://report.pococha.com/n/n642997ac8aa1 ・ https://report.pococha.com/n/nbf2c1188a729 ・ https://report.pococha.com/n/n0f40d159ce34 ・ https://yotei.ember-w.com/events/2026-11/
- 事務所321の告知一覧と同社の11/16付発表本文を確認。ギルドカップ2026はTOP10・DRAFT10両ステージ1位、総合優勝と同社が発表。主催者の結果確認とは区別し、終了済み結果として参照。https://321.inc/event ・ https://prtimes.jp/main/html/rd/p/000000055.000074564.html
- 検索期間は前回保存11/20 00時台から24時間重複し、開催中・翌月予告は期間外告知も再照合。個人note・X・Instagramを横断検索したが、X・Instagramの対象個別本文、動画説明欄、アプリ内画面・画像だけの条件は取得確認なし。検索抜粋のみの事項は公式確定に用いない。HAISHIN LAB不使用。

- POCO LAND 2026 ぽこチャレ：公式告知の受付予定は11/19 16:00頃〜12/2 23:59:59、開催11/26 12:00〜12/2 23:59:59。アプリ内の受付開始状態は未確認。既存開催回の補足。https://report.pococha.com/n/nbf2c1188a729
- おいも大収穫祭の対象アイテムは11/30 23:59まで利用できるが、収穫ポイントの対象は11/28 23:59まで。枠TOP3はライバーごとに3000pt以上使用したリスナーが母集団。https://report.pococha.com/n/n642997ac8aa1
- 第三者カレンダー本文の掲載は以下。公式ID・締切・個別プライズ条件は未確認。https://yotei.ember-w.com/events/2026-11/

| 第三者掲載イベント | 開催期間（日本時間） | 掲載ランク |
|---|---|---|
| ポコリンミニ フェリ | 11/20 12:00〜23:59 | D3〜S6 |
| Lucky charm コレクション クリスタルプロフィール | 11/20 12:00〜11/22 23:59 | D1〜S6 |
| シンプルホワイトプロフィール | 11/16 12:00〜11/20 23:59 | D3〜S6 |
| ルーキーバナー | 11/16 12:00〜11/20 23:59 | C1〜C3 |
| トークバラエティ ゲスト出演権 | 11/17 12:00〜11/21 23:59 | B1〜S6 |
| トークバラエティ サブMC出演権 | 11/17 12:00〜11/21 23:59 | B1〜S6 |
| 新潟駅広告 | 11/17 12:00〜11/23 23:59 | C1〜S6 |
| Kimono MUSE #2 決勝 | 11/18 18:00〜11/22 20:59 | E1〜S6 |
| Music Pococha! オリジナル曲 for vocals | 11/18 12:00〜11/24 23:59 | B1〜S6 |
| Music Pococha Live!! in OSAKA | 11/19 12:00〜11/23 23:59 | C1〜S6 |
| ネクター＆スクエアタンブラー | 11/21 12:00〜23:59 | D3〜S6 |
| ぷっくりシール | 11/21 12:00〜23:59 | D3〜S6 |
| 新人戦 | 11/21 12:00〜11/24 23:59 | D1〜S6 |
| ar誌面出演権 | 11/21 12:00〜11/27 23:59 | B1〜S6 |
| 渋谷駅広告 ブラッククール編 | 11/21 12:00〜11/27 23:59 | C1〜S6 |

- 第三者本文と保存済み履歴の相違は新潟駅広告の対象（今回C1〜S6、旧B1〜S6）、Kimono MUSEの回（今回#2、旧#1）。同一開催回の公式訂正としての根拠は未確認、旧履歴を保全して照合待ちとする。
- 検索範囲は直近の保存成功11/18 23:59の24時間前まで重ね、翌月開催予告も再確認。公式note、第三者カレンダーは本文確認。事務所321の一覧も検索したが、新しいアプリ内イベントの確定情報は追加なし。個人X・Instagram、公式SNS個別投稿本文、動画説明欄・アプリ内限定画面、本文に出ない画像内条件の追加確認はなし。https://321.inc/event

## 2026-11-18（日本時間）

### 公式本文で確認

- POCO LAND 2026 Generations 12月11日開始区分：12/11 12:00〜12/15 23:59。20Starsの同日程区分にエントリすると配信開始年代別に自動集計。エントリ締切12/10 01:59:59。https://report.pococha.com/n/nbf2c1188a729
- POCO LAND 2026 Generations 12月12日開始区分：12/12 12:00〜12/16 23:59。20Starsの同日程区分にエントリすると配信開始年代別に自動集計。エントリ締切12/11 01:59:59。https://report.pococha.com/n/nbf2c1188a729
- POCO LAND 2026 Generations 12月13日開始区分：12/13 12:00〜12/17 23:59。20Starsの同日程区分にエントリすると配信開始年代別に自動集計。エントリ締切12/12 01:59:59。2026年配信開始者のNewStars部門あり。https://report.pococha.com/n/nbf2c1188a729

### 第三者カレンダーで確認した候補（参考・事務所発表）

- 321 BIRTHDAY EVENT 2026の12月回。事務所告知日11/17。期間12/1 00:00〜12/31 23:59。321所属の12月生まれが対象。Pococha部門は対象アイテム1個以上でカードとステッカー、月間100位・30位以内で特典追加。321公式LINEから応募。締切は同ページで11/30 05:59と14:59が併記され、確定保留。https://321-event.vercel.app/e/birthday-event-2026-december

### 参考・結果

- ギルドカップ2026：Pocochaオーガナイザー事務局の記事で、先鋒戦9/10・最終総力戦11/14まで、各ステージ1位の事務所に優勝旗、団体戦にエントリーしている期間は他のアプリ内イベントに参加不可と確認。https://note.com/pocochaforbiz/n/n7f65f0617c2e
- POCOTOMOパンクッションとKimono MUSE #1決勝は11/18開始と第三者カレンダーに掲載。対象開催回の公式詳細、締切、プライズ条件は未確認。https://yotei.ember-w.com/events/2026-11/
- 既定ブランチでは候補欄も公開カレンダーに取り込まれるため、この節の再照合結果は参考欄に記録した。

### 参考・既存イベントの公式条件

- POCO LAND 2026 ぽこチャレ：11/19 16:00頃からの受付に先立ちFAQを照合。20Stars参加にぽこチャレは必須ではなく、全ミッションクリア時は20Stars参加時のステージに応じて加点。ノーマルとハードは同時エントリ不可。https://report.pococha.com/n/n1b6f3ddadd91
- 20Stars・20Stars Voiceの総合ランキングには大将戦・軍団戦・ルーキー戦・ベテラン戦・団結戦・騎士戦の6部門がある。クラシックとモダン共通。部門結果の持ち越しはCelebration Party対象時のみ。https://report.pococha.com/n/ne9db6a61a79d ・ https://report.pococha.com/n/n1b6f3ddadd91

## 2026-11-17（日本時間）

### 公式本文で確認

- 3色対抗 世代ウォーズ オールスター決勝：11/17 10:00〜23:59。出場は予選の同世代・同組上位10名、計300名。世代ウォーズ本体の開催回の内訳。https://sedai-wars-2026.pococha.com/


- POCO LAND 2026 20Stars C・D・Voice C/D：12/11 12:00〜12/15 23:59。対象はD1〜C3、Voice C・D。エントリは12/3 16:00〜12/10 01:59:59。D・VoiceはCelebration Party出場対象外。https://report.pococha.com/n/nbf2c1188a729
- POCO LAND 2026 20Stars A・B・Voice B以上：12/12 12:00〜12/16 23:59。対象はB1〜A3、Voice B1〜S6。エントリは12/4 16:00〜12/11 01:59:59。VoiceはCelebration Party出場対象外。https://report.pococha.com/n/nbf2c1188a729
- POCO LAND 2026 20Stars S：12/13 12:00〜12/17 23:59。対象はS1〜S6（S1〜S3とS4〜S6で区分）。エントリは12/5 16:00〜12/12 01:59:59。https://report.pococha.com/n/nbf2c1188a729

### 第三者カレンダーで確認した候補

- 新潟駅広告：11/17〜11/23、12:00開始・最終日23:59終了、B1〜S6の掲載。https://yotei.ember-w.com/events/2026-11/
- Kimono MUSE 創刊号 専属モデル出演権 #1 決勝：11/18〜11/22、18:00開始・最終日20:59終了、E1〜S6の掲載。https://yotei.ember-w.com/events/2026-11/

### 参考・結果

- ギルドカップ2026：11/16発表の株式会社321のリリースでは、同事務所がTOP10・DRAFT10の両ステージ1位、総合優勝。https://mantan-web.jp/prtimes/article/20261116prt00m200000892a.html
- 既存掲載のきせかえアイテム人気投票は11/23まで、アプリ内お知らせのフォームで1人1票。2027年1/29〜1/30のきせかえミッション予告も同記事で確認。https://report.pococha.com/n/n0f40d159ce34

## 2026-11-16（日本時間）

### 公式本文で確認

- 3色対抗 世代ウォーズ：11/13 10:00〜11/17 23:59。11/16は予選・決勝・世代リレーミッション・ログインボーナスの実施なし。対象ライバーは原則自動参加、リスナーは指定アイテムで応援。既存生成データの開催回に対する補足。https://sedai-wars-2026.pococha.com/
- POCO LAND 2026 ぽこチャレ：11/26 12:00〜12/2 23:59:59。エントリは11/19 16:00頃〜12/2 23:59:59。公式の周年祭告知。https://report.pococha.com/n/nbf2c1188a729

### 未確認・保留

- アルコ＆ピースのトークバラエティ出演権：既存入力は11/17〜11/21。公式note本文を開いた公開取得結果では今回、同日程を再確認できなかったため既存の記録を保持。https://report.pococha.com/n/n267fac9a3a1c

### 第三者カレンダーで確認した候補

- ポコリンミニ ヌヌ：11/16 12:00〜23:59。D3〜S6の掲載あり。
- デビューぽこトレ：11/16 12:00〜23:59。E1〜D3の掲載あり。
- バイカラーマグカップ クリスマスVer.：11/17 12:00〜23:59（公開カレンダー上の時間）。公式詳細、具体的なプライズ条件・エントリ締切は未確認。
- POCOTOMOパンクッション：11/18 12:00〜23:59（公開カレンダー上の時間）。公式詳細、具体的なプライズ条件・エントリ締切は未確認。
- 11月の開催中・今後の候補一覧（複数日、初心者、広告、コラボ等も含む）。https://yotei.ember-w.com/events/2026-11/ （HAISHIN LAB は無断転載禁止のため出典に使わない。2026-11-16 に記載を削除）
- ONE CARATの対象者向けクリスマスコスプレ企画：本文を確認。Pococha運営主催のアプリ内イベントとしての裏付けは未確認。https://one-carat.com/campus/archives/90198

公式X・Instagramの直接取得は不可。個人SNS、YouTube告知動画、アプリ内限定情報からの確認済み追加はなし。上記候補は公開カレンダー入力へ追加していない。
