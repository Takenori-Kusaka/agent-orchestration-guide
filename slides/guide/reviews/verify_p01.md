# Part 1 確かめたことの記録（verify_p01）

確認日：2026-12-03。一次資料は、この日に取得した本文を読んで確かめた（Claude Code の文書は `.md` 版を全文または該当の節、ヘルプは HTML を文字にして全文）。書籍は `research/notes/10_book-albada.md` の対応表から引いた。画像での見た目の確認はしていない。

略記：costs＝https://code.claude.com/docs/en/costs ／ bp＝https://code.claude.com/docs/en/best-practices ／ cache＝https://code.claude.com/docs/en/prompt-caching ／ status＝https://code.claude.com/docs/en/statusline ／ mon＝https://code.claude.com/docs/en/monitoring-usage ／ pricing＝https://platform.claude.com/docs/en/about-claude/pricing ／ H-limits＝https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work ／ H-cc＝https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan ／ H-pro＝…/8325606-what-is-the-pro-plan ／ H-max＝…/11049741-what-is-the-max-plan ／ H-ultra＝…/17728952-what-is-the-ultra-plan ／ H-best＝…/9797557-usage-limit-best-practices

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 扉 | 1 週間分の利用枠が 2 日で尽きた | `research/brief.md` 背景 | 照合。一般の事実ではなく、きっかけになった環境の話、とノートに書いた | 一致 |
| 1-1 会話は毎回… | リクエストのたびに会話の全体を送る。道具を使うたびに、結果を載せた次のリクエストを送る | costs「Why usage climbs in a long session」Long context：「sends your full conversation with every request, and each time Claude uses tools it sends another request carrying that batch of tool results」 | 全文を読んだ | 一致 |
| 1-1 注記 | 1 日開いたままの会話では、1 行の質問にも会話の全体の分の利用が引かれる | 同じ箇所：「a one-line question in a session that has been open all day still draws usage for the whole conversation」 | 同上 | 一致 |
| 1-1 ノート | 読み直しにはキャッシュの単価が使われる | 同じ箇所：「re-reads that history at the cached token rate」 | 同上 | 一致 |
| 1-1 ノート・根拠の行 | 書籍：いちばん単純な形では、セッションのこれまでのやり取りが丸ごと入る | `research/notes/10` 対応表 Part 1 の 6.1.1（p.110） | 対応表を読んだ | 一致 |
| 1-1 | 文脈・往復の説明 | AUTHORING.md の用語の表 | 照合 | 一致 |
| 1-2 往復が増えると… | 累計＝n·C + a·n(n−1)/2（C＝60,000、a＝2,500）。10・20・30・40・50 往復で 71・168・289・435・606 万。伸びない場合は 60・120・180・240・300 万 | `research/notes/06` 3.1 と 5.2 の式（【推論】）。30 往復の 2,887,500 はメモの値と同じ | 自分で計算した（712,500／1,675,000／2,887,500／4,350,000／6,062,500） | 一致（本ガイドの試算。仮定を面に書き、試算（例示）の注記を付けた） |
| 1-2 | 50 往復で約 2 倍 | 606 ÷ 300＝2.02 | 計算 | 一致（例の値での結果。開き方は仮定で変わる、とノートに書いた） |
| 1-2 題 | 「加速して増える」 | 式の 2 乗の項。a＞0 なら、どの値でも成り立つ | 式から | 一致（度合いは仮定しだい） |
| 1-2 注記 | 送った数であり、利用枠の減り方ではない。定額の契約での重みは書かれていない | costs、H-limits、H-best を読み、重みの記述を探した | 見つからなかった（「調べた範囲では」と書いた） | 一致 |
| 1-3 あとまで響くのは… | 長い出力は、セッションの残りのあいだ付いて回る | bp：「Keeping long output, like a full test run or a wide search, out of your main conversation, where it would otherwise ride along for the rest of the session」 | 本文を読んだ | 一致 |
| 1-3 | 書き込み 1.25 倍、読み出し 0.05 倍（Opus 5.5） | pricing：Opus 5.5 は入力 $4、5 分の書き込み $5、キャッシュの読み出し $0.20。注 2「0.05x the base input price」 | 表と注を読んだ | 一致 |
| 1-3 | 2 万 × 1.25＝2.5 万、2 万 × 0.05＝1,000、50 往復で 5 万、25 往復で同じ量 | 計算（1.25 ÷ 0.05＝25） | 自分で計算した | 一致（本ガイドの試算。試算（例示）の注記つき） |
| 1-3 | 1 時間の書き込みは 2 倍。定額の契約で枠の内側なら、主の会話は既定 1 時間。2 万 × 2＝4 万、2 ÷ 0.05＝40 往復、30 往復では 3 万で届かない | pricing のキャッシュの倍率の表（1-hour cache write 2x）。cache「Which TTL each request gets」の表（Main conversation／Claude subscription, within plan usage：One hour） | 本文を読み、自分で計算した | 直した（点検 A1。1.25 倍を仮定として面に書き、2 倍の値を並べた） |
| 1-2 | 30 往復では約 1.6 倍 | 289 ÷ 180＝1.61 | 計算 | 一致（点検で足した） |
| 1-3 | キャッシュが切れると、次の 1 通で文脈の全体を処理し直す | costs Cache misses：「your first message after a break longer than the cache lifetime misses the cache and reprocesses your full context」 | 本文を読んだ | 一致 |
| 1-3 注記 | テストの出力を末尾 100 行に絞る例 | costs「Offload processing to hooks and skills」：「This PreToolUse hook trims test output to its last 100 lines」 | 本文を読んだ | 一致 |
| 1-4 並列のセッションは… | サブエージェントの消費も、主の会話と同じ利用に数える | bp：「every subagent sends its own requests and they count against the same usage as your main conversation」 | 本文を読んだ | 一致 |
| 1-4 | 利用の上限は Claude のアプリと Claude Code で共有 | H-cc：「These limits are shared across Claude and Claude Code, meaning all activity in both tools counts against the same limits」。H-limits：「all different Claude product surfaces (claude.ai, Claude Code, Claude Desktop) counts towards the same usage limit」 | 本文を読んだ | 一致 |
| 1-4 | 定期のタスク／別のセッションからの連絡は、止まっていても文脈の全体を送る | costs Scheduled tasks、Cross-session messages | 本文を読んだ | 一致 |
| 1-4 | チームの仲間のエージェントは、終わるまで使い続ける | costs Agent teammates：「each active teammate keeps consuming tokens until it exits」 | 本文を読んだ | 一致 |
| 1-4 ノート | キャッシュの寿命：定額の契約の主の会話は既定 1 時間、サブエージェントは既定 5 分 | cache「Which TTL each request gets」の表、「Subagents and the cache」 | 本文を読んだ | 一致（メモ 06 の「要確認」は、この表で解けた） |
| 1-4 題・注記 | 同じ契約のセッションは 1 つの枠。枠を分けるには別の契約が要る | 前半は上の 2 行から。後半は一次資料に無い | ― | 後半は「本ガイドの読み」と面と根拠の行に書いた |
| 1-4 ノート | 並列で何倍の速さで減るか、という数は文書に無い | costs、H-cc を読んだ | 見つからなかった | 一致（数は書いていない） |
| 1-5 消費は…測れる | /usage：セッションのトークン（モデル別）、枠の使用率の棒、サブエージェントなどの割合 | costs「Using the /usage command」（Usage by model の例）、「Plan usage breakdown」Attribution | 本文を読んだ | 一致 |
| 1-5 | 割合はその端末の履歴からの概算。金額は定価での見積もり | costs：「approximate and computed from local session history on this machine」「computes the dollar figure locally from token counts at list price」 | 本文を読んだ | 一致 |
| 1-5 | ステータスライン：5 時間と 7 日の枠の使用率とリセットの時刻。Pro・Max・Ultra などで、最初の応答のあと | status：`rate_limits.five_hour／seven_day` の `used_percentage`・`resets_at`。「appears only for claude.ai Pro, Max, and Ultra subscribers, or behind a Claude apps gateway… only after the first API response」 | 表と注を読んだ | 直した（点検 A3。面は「個人向けの Pro・Max・Ultra で出る。Team・Enterprise は記載なし」。Team などは Settings > Usage の棒で見る：H-best 7 節） |
| 1-5 | OpenTelemetry：`claude_code.token.usage`、属性 `session.id`・`model`・`query_source`（main・subagent ほか）・`type`（input・output・cacheRead・cacheCreation） | mon「Available metrics and events」の表、Standard attributes、Token counter、Cost counter | 本文を読んだ | 一致 |
| 1-5 | 環境変数で有効にし、送り先を用意する | mon Quick start（`CLAUDE_CODE_ENABLE_TELEMETRY=1`、`OTEL_METRICS_EXPORTER`、`OTEL_EXPORTER_OTLP_ENDPOINT`） | 本文を読んだ | 一致 |
| 1-5 ノート | 自分で名付けたエージェントは既定で custom | mon Cost counter：`agent.name` | 本文を読んだ | 載せるのをやめた（点検のあと、ノートの字数のため外した） |
| 1-5 ノート・根拠の行 | 書籍：入力・出力別のトークン使用量を指標に挙げる | `research/notes/10` 対応表 Part 1 の 10.1（表 10-1、p.224） | 対応表を読んだ | 一致 |
| 1-6 週の枠は… | 5 時間の枠と週の枠。週の枠は全モデル共通、アカウントごとの決まった時刻に戻る。一部のプランに Fable 用の週の枠 | H-limits「What are usage limits?」「How do weekly limits work?」、H-pro、H-max | 本文を読んだ | 一致 |
| 1-6 | 確認済みの Ultra には 5 時間の枠が無い。Max・Ultra には Fable 用の週の枠が別にある | H-ultra「Verified Ultra accounts don't have a five-hour limit」。H-cc「Max and Ultra plans also have a separate weekly limit for Fable」 | 本文を読んだ | 直した（点検 A2・A4。面に足した） |
| 1-6 ノート | ステータスラインで Fable 用の枠が取れるとは書かれていない | status の `rate_limits`：`five_hour`・`seven_day`・`spend_limit` だけ | 表を読んだ | 一致 |
| 1-4 ノート | 同じ製品を API の課金で動かすと、定額の枠とは別になる | H-cc：API のクレジットでの利用は「billed at standard API rates (distinct from Pro/Max/Ultra plan pricing)」 | 本文を読んだ | 一致（点検 A9 で足した） |
| 1-5 | ステータスライン＝画面の下に常に出す 1 行 | status の冒頭「a customizable bar at the bottom of Claude Code」 | 本文を読んだ | 一致（言い換え） |
| 1-6 | Max は Pro の 5 倍（5 時間ごと・週ごと）、Ultra は週に Pro の 10 倍 | H-max：「five times the Pro plan's usage every five hours and every week」。H-ultra：「10 times the Pro plan's usage every week」 | 本文を読んだ | 一致 |
| 1-6 | 使用率と戻る時刻は、設定の画面とステータスラインで見られる | H-best 7 節（Settings > Usage）、status | 本文を読んだ | 一致 |
| 1-6 | 枠の絶対量と、数え方の重みは書かれていない | H-pro・H-max・H-ultra・H-limits・H-best・H-cc・costs を全文読み、数と重みを探した。H-pro は「The number of messages you can send will vary…」とだけ書く | 見つからなかった | 題を直した（outline の「公表されていない」→「割合でしか見えない」。面は「2026-12 に調べた公式のページには書かれていなかった」） |
| 1-6 | 上限は提供元の判断で調整されることがある | H-limits「Can usage limits change?」：「We may adjust usage limits at our discretion」 | 本文を読んだ | 一致 |
| 1-6 注記 | 作業の前後で使用率を書き留める | 一次資料に無い | ― | 本ガイドの考え、と面と根拠の行に書いた |
| 1-7 まとめ | 関係のない仕事へ移るときに会話を新しくする | costs「Clear between tasks: Use /clear to start fresh when switching to unrelated work」 | 本文を読んだ | 一致 |
| 1-7 | 使わないセッションを止める | 一次資料は、仲間のエージェントを終わったら止める、まで（costs） | ― | 本ガイドの考え、とノートに書いた |
| 1-3（2 回目の点検で折れ線に） | 読み直しの累計は 10 往復ごとに 1 万（0〜5 万）。水平の線は 2.5 万と 4 万。交わるのは 25 往復と 40 往復 | 上の 1-3 の行と同じ計算 | 計算 | 一致 |
| 1-6（2 回目の点検で横棒に） | Pro 1、Max 5、Ultra（週）10 | H-max、H-ultra | 上の行と同じ | 一致 |
| 1-7（2 回目の点検） | 30 往復の作業で約半分が読み直し（文脈 6 万） | `research/notes/06` 5.3：読み 144,375 ÷ 合計 313,125＝46%（書き込み 1.25 倍） | 計算 | 一致（本ガイドの試算。2 倍なら 144 ÷ 369＝39%） |

## 載せるのをやめたこと

- メモ 06 の表のうち、`/cost`（costs の文書は `/usage` で説明。ヘルプ 14552983 は `/cost` と書く。関係を確かめられない）、セッションの JSONL（形式が公式に定められていない）、ccusage（第三者）、Usage and Cost API・Analytics API（今回開いていない）
- 「2 日で尽きるなら、リーダーの側を約 7 割減らす」（メモ 06 の 6 章・9 章の推論。枠の重みが分からないので、割合に直せない）
- 入力と出力の比の論文（arXiv:2601.14470）、企業での平均の費用（1 日あたり約 $13。API での課金の目安で、定額の契約の利用枠の話ではない）
- 放置中の消費のうち、セッションの要約・放置中の圧縮・次の入力の提案（文書は「Background token usage」で別に書く。面は 4 つに絞った）

## 一次資料と、メモ・構成案が食い違って見えた点（直さずに列挙）

1. メモ 06 の 3.2 は主の会話の既定のキャッシュの寿命を「要確認」とする。cache の表では、定額の契約（枠の内側）で主の会話は 1 時間、ほかは 5 分。1 時間の書き込みの単価は入力の 2 倍（pricing）で、本ガイドの試算（Part 1〜3）が使う 1.25 倍は 5 分の書き込みの値。定額の契約の主の会話に当てるなら、書き込みの重みは 2 倍のほうが近い（どちらも代わりの重み）
2. メモ 06 の 3.4 と メモ 02 の 2.5 は、放置中の消費の例に「セッションの要約、放置中の圧縮、次の入力の提案」を並べて「文脈の全体を送る」と書く。costs は、次の入力の提案を「mostly cache reads plus a few output tokens」と書き、3 つを別の節に置く
3. メモ 06 の 2 章は `/usage` の内訳を「5 時間枠・週枠のバー」と書く。costs は「plan usage bars」と書くだけで、5 時間・週の別はステータスラインとヘルプの側にある
4. outline 1-6 の題「週の枠の大きさは公表されていない」。相対値（Pro の 5 倍・10 倍）は公表されているので、題を「週の枠は、割合でしか見えない。増え方を記録する」に変えた
5. outline 1-3 の証拠「出力そのもの／文脈に残る出力」。モデルの出力も文脈に残るので、「入った時の量／残って読み直される量」の対置に組み替えた（題は変えていない）
