# 06 トークン消費の測り方と、委任の損得

調査日: 2026-12-03（URL はすべてこの日に取得）。
凡例: 【公式】= Anthropic の文書・ヘルプ、【論文】= arXiv ほか、【逸話】= 個人ブログ・第三者サイト・第三者ツール、【推論】= この調査での計算・解釈。

## 1. 問い

- 並行で走らせた Claude Code のセッションが、どれだけトークンを使ったかを、セッション別・サブエージェント別・モデル別に測れるか。
- 何が消費を押し上げるのか（入力と出力、キャッシュ、文脈の伸び、ツール出力、思考、長寿命セッション）。
- 「リーダーは指示と検証だけ、手を動かす仕事は別の枠のワーカーへ」という分担で、リーダー側の消費はどれだけ減るか。どの大きさの仕事から得になるか。
- 週の枠を 2 日で使い切る人が、枠を 7 日もたせるための予算の運用は何か。

## 2. 測り方

| 手段 | 取れる粒度 | 注意 | URL |
|---|---|---|---|
| `/usage`（Session ブロック） | セッション単位のトークンと推定金額、モデル別（Usage by model）、キャッシュのヒット率・ミス回数・warm/cold | 金額は定価での手元計算。購読者には請求上の意味はない。`/clear` で 0 に戻る | https://code.claude.com/docs/en/costs 【公式】 |
| `/usage`（プラン利用の内訳） | 5 時間枠・週枠のバー、最近の利用のうち skill／subagent／plugin／MCP サーバー別の割合 | 割合表示であり、トークン数ではない。10% 以上を占めるふるまいに改善案が出る | 同上 【公式】 |
| `/context` | いまの文脈窓を何が占めているか | 累計ではなく現在の断面 | 同上 【公式】 |
| `/cost` | ヘルプセンターの記事は API キー利用者に `/cost` の確認を勧めている | costs の文書は `/usage` で説明している。両者の関係は未確認 | https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code 【公式】 |
| スピナー横のトークン数 | そのターンの出力（前景サブエージェントの出力を含む） | 送信した文脈は含まない。概数 | https://code.claude.com/docs/en/costs 【公式】 |
| ステータスライン | `cost.total_cost_usd`、`context_window.current_usage`（input／output／cache_creation／cache_read）、`used_percentage`、`rate_limits.five_hour`／`seven_day` の `used_percentage` と `resets_at`、`prompt_cache` | セッションごとに常時表示できる。枠の残りを機械で読める唯一の手元の口 | https://code.claude.com/docs/en/statusline 【公式】 |
| セッションの JSONL | `~/.claude/projects/<project>/<session>.jsonl`。サブエージェントは `<sessionId>/subagents/agent-<agentId>.jsonl` に別ファイル | 既定で 30 日後に削除（`cleanupPeriodDays`）。暗号化なし。各行の usage の形式は公式に仕様化されていない（未確認） | https://code.claude.com/docs/en/claude-directory ／ https://code.claude.com/docs/en/sub-agents 【公式】 |
| `claude -p --output-format json` | 実行ごとの `total_cost_usd` とモデル別の内訳、session ID、usage | 手元の推定値。`--continue`／`--resume` では会話全体の累計を返す | https://code.claude.com/docs/en/headless 【公式】 |
| OpenTelemetry メトリクス | `claude_code.token.usage`（単位 tokens）と `claude_code.cost.usage`（単位 USD）。API リクエストごとに加算 | 下の属性の表を参照。`CLAUDE_CODE_ENABLE_TELEMETRY` で有効にする | https://code.claude.com/docs/en/monitoring-usage 【公式】 |
| OpenTelemetry イベント | `claude_code.api_request`（`query_source`、`agent_id`、`parent_agent_id`、`prompt.id`）、`claude_code.subagent_completed`、`claude_code.compaction` | サブエージェント 1 体ずつまで追えるのはイベント側だけ（メトリクスには `agent_id` が付かない） | 同上 【公式】 |
| Usage and Cost API（Admin API） | 組織のトークンを model／workspace／service tier／speed で集計。`/v1/organizations/usage_report/messages` | API 課金の組織向け。Admin キーが要る。セッション単位は取れない | https://platform.claude.com/docs/en/build-with-claude/usage-cost-api 【公式】 |
| Claude Code Analytics API／Console ダッシュボード | ユーザー別・日別の指標、メンバー別の支出と採用行数 | API 課金の組織向け | https://platform.claude.com/docs/en/build-with-claude/claude-code-analytics-api ／ https://code.claude.com/docs/en/analytics 【公式】 |
| Team／Enterprise の分析 | 支出レポート（ユーザー別・モデル別、CSV、日次更新）。Enterprise は Analytics API でユーザー別 | 席の枠の内側の利用はドルで計量されない。usage credits の支出だけが載る | https://code.claude.com/docs/en/costs 【公式】 |
| `/insights` | 最近のセッション（1 回 200 件まで）の働き方のレポート | トークン数の集計ではない。分析そのものがトークンを使う | 同上 【公式】 |
| ccusage（第三者） | 手元の JSONL を読み、日別・月別・セッション別・5 時間ブロック別・モデル別・プロジェクト別に集計 | 非公式。JSONL の形式変更で壊れうる。金額は推定 | https://github.com/ryoppippi/ccusage 【逸話】 |

### OpenTelemetry の属性（公式の監視文書から）

- `claude_code.token.usage`: `type`（`input`／`output`／`cacheRead`／`cacheCreation`）、`model`、`query_source`。`input` はキャッシュの読み書きを含まない。`cacheCreation` は 5 分と 1 時間の書き込みを合算する。
- `claude_code.cost.usage`: `model`、`query_source`（`main`／`subagent`／`auxiliary`／`plugin_model_complete`／`plugin_model_classify`）、`speed`、`effort`（`low`〜`max`）、`agent.name`、`skill.name`、`plugin.name`、`mcp_server.name`、`mcp_tool.name`。
- 共通の属性に `session.id`、`user.account_uuid`、`organization.id`。`OTEL_METRICS_INCLUDE_REPOSITORY=true` でリポジトリも付く。
- 利用者が自作したエージェントの名前は既定で `custom` に置き換わる。実名で見るには `OTEL_LOG_TOOL_DETAILS=1`。
- `subagent_completed` の `total_tokens` は最後の 1 リクエストの大きさで、実行全体の合計ではない。公式は合計を取るなら token／cost のカウンタを `query_source = "subagent"` で絞れと書いている。

### 何を何に帰属できるか

| 切り口 | できるか | 手段 |
|---|---|---|
| セッション別 | できる | `/usage`、ステータスライン、JSONL、OTel の `session.id`、`-p` の JSON |
| モデル別 | できる | `/usage` の Usage by model、OTel の `model`、Usage API |
| メインとサブエージェントの別 | できる | OTel の `query_source`、`/usage` の内訳（割合） |
| サブエージェントの種類別 | できる（自作は `custom` に丸まる） | OTel の `agent.name` |
| サブエージェント 1 体ごと | イベントならできる | `api_request` の `agent_id`、または `subagents/agent-*.jsonl` を数える |
| 並行する別セッション（別ターミナル）の合算 | 手元では自分で足す | `session.id` で集計、または ccusage |
| 別の枠（別アカウント・別プロバイダ）のワーカー | Claude Code 側からは見えない | ワーカー側の計測を別に持つ |
| 週枠の何 % を使ったか | 割合だけ分かる | ステータスラインの `rate_limits.seven_day.used_percentage`、Settings > Usage |
| 週枠が何トークンか | 分からない（非公開） | 7 章 |

## 3. 消費の要因

### 3.1 毎リクエストで会話全体を送り直す

- 公式: Claude Code は毎リクエストで会話全体を送り、ツールを使うたびにその結果を載せた次のリクエストを送る。一日開けたままのセッションでは、1 行の質問でも会話全体の分の利用が引かれる（costs「Why usage climbs in a long session」）。
- 【推論】文脈が C トークン、1 ターンで増える分が a トークンのとき、n ターンで処理する入力の総量はおよそ n·C + a·n²/2。ターン数の 2 乗で効く。キャッシュが効いていれば大半は読み出し単価になるが、0 にはならない。

### 3.2 キャッシュの単価と寿命

- 【公式】書き込みは 5 分 TTL で基準入力の 1.25 倍、1 時間 TTL で 2 倍。読み出しは原則 0.1 倍。Opus 5.5 と Sonnet 5.5 は 0.05 倍、Fable 5.2 は 0.025 倍（https://platform.claude.com/docs/en/build-with-claude/prompt-caching）。
- 【公式】キャッシュはヒットのたびに寿命が延びる。寿命より長く離れると、次のリクエストは全文脈を未キャッシュの入力として処理し直す。
- 【公式】Claude Code は TTL をリクエストごとに 2 つの組に分ける。メインの会話（対話、`-p`、Agent SDK）と、それ以外（サブエージェント、ワークフロー、in-process の teammate、fork、圧縮）。後者は購読でも 5 分が既定。`subagentPromptCacheTtl` で 1 時間にできる（https://code.claude.com/docs/en/prompt-caching）。
- 【公式】サブエージェントは自分のシステムプロンプトとツールで新しい会話を始めるので、親のキャッシュを読めない。fork は親の履歴をそのまま継ぐので読める。
- メインの会話の既定 TTL（購読で 1 時間、API キーで 5 分と読める記述）は、抜粋から断定できなかった。要確認。
- 【推論】ワーカーの完了を TTL より長く待ったリーダーは、戻った最初のターンで文脈全体を書き直す。待ち時間が長い委任ほど、リーダーの文脈を小さくしておく意味が大きい。

### 3.3 購読の枠はキャッシュをどう数えるか

- 【公式】API のレート制限では、キャッシュから読んだトークンは ITPM に数えない（https://platform.claude.com/docs/en/api/rate-limits）。これは API の話で、購読の枠の話ではない。
- 【公式】ヘルプセンターはプロジェクトのキャッシュについて "count less against your limits" と書く（https://support.claude.com/en/articles/9797557-usage-limit-best-practices）。
- 【公式】costs の文書は、長い文脈を "cached token rate" で読み直し、それでも会話全体の分の利用が引かれると書く。
- 購読の週枠・5 時間枠で、入力・出力・キャッシュ読み書きにどんな重みが付くかは公開されていない。**未確認**。5 章の式は API の単価比を代理の重みに使う。

### 3.4 そのほかの要因（すべて costs の文書【公式】）

- ツール出力: テスト・ログ・取得した文書が文脈に残り、以後の全ターンで読み直される。フックで末尾 100 行に切る例が公式にある。
- MCP: ツール定義は既定で遅延読み込み。名前とサーバーの説明だけが文脈に入る。CLI（`gh` など）のほうが文脈の効率がよいと書かれている。
- CLAUDE.md: セッション開始時に全文が入る。200 行未満が目安。手順は skill に移す。
- 思考: 思考トークンは出力として課金される。既定の予算は 1 リクエストで数万トークンになりうる。Opus 5.5／Sonnet 5.5／Haiku 5.5／Fable は思考を切れないので、effort で下げる。
- 圧縮: `/compact` は要約する会話を読むので、大きい文脈の圧縮はそれ自体が大きいリクエスト。キャッシュが切れた古いセッションの再開時が最も高い。`/clear` は無料。
- 放置中の消費: session recap、idle compaction、prompt suggestions、セッション内のスケジュールタスク、別セッションからのメッセージ着信、goal の check-in。どれも文脈全体を送る新しいターンになる。
- サブエージェントと teammate: それぞれが自分のリクエストを送る。teammate は終了するまで使い続ける。
- モデル: Opus を既定のまま放置することが、想定外の消費の典型として挙げられている。

### 3.5 入力と出力の比（論文）

- ChatDev を GPT-5 の推論モデルで 30 タスク走らせた計測では、入力 53.9%、出力 24.4%、推論 21.6%。コードレビュー段階が全体の 59.4% を占めた（arXiv:2601.14470、MSR '26 の work-in-progress）。著者は入力の多さを "communication tax" と呼ぶ。対象は 1 フレームワーク・1 モデルで、Claude Code の計測ではない。

## 4. 公開された数値（文脈つき）

| 数値 | 文脈 | 出典 |
|---|---|---|
| 1 開発者・稼働 1 日あたり平均約 $13、月 $150〜250、90% の利用者は 1 日 $30 未満 | 企業導入の全体平均。定価換算。並行実行や自動化で大きく振れると明記 | https://code.claude.com/docs/en/costs 【公式】 |
| エージェントはチャットの約 4 倍、マルチエージェントは約 15 倍のトークン | Anthropic の Research 機能（調査タスク）の社内データ。コーディングの数値ではない | https://www.anthropic.com/engineering/multi-agent-research-system 【公式】 |
| トークン使用量だけで性能の分散の 80% を説明 | 同上。BrowseComp 評価。3 要因で 95% | 同上 【公式】 |
| Agent teams は標準セッションの約 7 倍 | teammate が plan mode で動くとき。各 teammate が自分の文脈窓を持つため | https://code.claude.com/docs/en/costs 【公式】 |
| teammate の数にほぼ比例 | "token usage is roughly proportional to team size" | 同上 【公式】 |
| マルチエージェントの上乗せ: independent 58%、centralized 285%、decentralized 263%、hybrid 515%（単一比 1.6〜6.2 倍） | 同じ成績に合わせたときのトークン予算。260 構成・6 ベンチマーク・3 モデル系列 | arXiv:2512.08296 【論文】 |
| 単一エージェント比の成績は +80.8%（分解できる金融推論）から −70.0%（逐次の計画） | 同上。仕事の形と構成が合うかで決まる | 同上 【論文】 |
| MetaGPT 31,255 トークン、ChatDev 19,292 トークン（1 タスク） | SoftwareDev の 7 タスク、2023 年のモデル。MetaGPT は 1 行あたり 124.3 トークンで ChatDev の 248.9 より少ない | arXiv:2308.00352 【論文】 |
| cost-of-pass（正解 1 件を得るための期待費用） | 成功率で費用を割る指標の定義。多数決や自己改善は費用に見合いにくいと報告 | arXiv:2504.13359 【論文】 |
| SWE-bench Verified（mini-SWE-agent）で 1 件あたり $0.05〜$0.96 | 2026 年 2 月時点の掲載値を第三者がまとめたもの。解決率で割ると順位が入れ替わる | https://kunavo.com/guides/mini-swe-agent-pricing 【逸話】。一次は https://www.swebench.com |
| 失敗した試行が支出の 52.9% を占めた | 個人による SWE-bench 提出物の再集計。査読なし | https://github.com/amnry/swe-bench-token-waste 【逸話】 |

読み方の注意:

- 15 倍と 4 倍は調査タスクの数値で、チャット比。コーディングの委任にそのまま当てない。Anthropic 自身が、コーディングは調査より並列化できる部分が少ないと同じ記事で書いている。
- 7 倍は plan mode の teammate という条件つき。
- 論文の上乗せ率は「全体のトークン」の話。この資料の関心は「リーダーの枠から何が減るか」で、全体が増えてもリーダーが減れば目的に合う。この 2 つを混ぜない。

## 5. 見積もりの式と損益分岐の例

**ここの数字はすべて例示。** 重みは API の単価比（Opus 5.5）を代理に使う。購読の枠の重みは未公開なので、実測で置き換えること。

### 5.1 記号

| 記号 | 意味 | 例の値 |
|---|---|---|
| C | 委任を考える時点のリーダーの文脈 | 60,000 |
| n | 自分でやる場合のターン数（ツール呼び出しの往復） | 30 |
| t | 1 ターンで増えるツール出力 | 2,000 |
| o | 1 ターンの出力（思考を含む） | 500 |
| B | 指示書（リーダーの出力） | 1,500 |
| R | ワーカーの報告（リーダーが読む） | 1,000 |
| V | 検証で読む量（差分＋テスト出力の末尾） | 3,500 |
| m | 委任 1 回でリーダーが使うターン数 | 4 |
| k | やり直しの回数 | 0〜2 |
| N | その後リーダーのセッションが続くターン数 | 20 |
| 重み | 入力 1、キャッシュ書き 1.25、キャッシュ読み 0.05、出力 5 | Opus 5.5 の単価比 |

### 5.2 式（入力換算の単位）

自分でやる:

```
直接 = 読み × (n·C + (t+o)·n(n−1)/2)
     + 書き × n·(t+o)
     + 出力 × n·o
残り = 読み × n·(t+o) × N        … 増えた文脈を以後も読み直す分
```

委任する（リーダー側だけ）:

```
委任 = 読み × m·C
     + 書き × (B + R + V)
     + 出力 × (B + 判断の出力)
     + k × やり直し1回（追加の指示 + 報告 + 差分の読み直し）
残り = 読み × (B + R + V) × N
```

ワーカー側の消費は別の枠に移る。消えるわけではない。

### 5.3 例の計算

| 項目 | 自分でやる（30 ターン） | 委任（やり直し 0） | 委任（やり直し 2） |
|---|---|---|---|
| キャッシュ読み | 2,887,500 × 0.05 = 144,400 | 約 250,000 × 0.05 = 12,500 | 25,700 |
| キャッシュ書き | 75,000 × 1.25 = 93,750 | 6,000 × 1.25 = 7,500 | 16,300 |
| 出力 | 15,000 × 5 = 75,000 | 2,000 × 5 = 10,000 | 15,000 |
| 合計 | 約 313,000 | 約 30,000 | 約 57,000 |
| 以後 20 ターンの残り | 75,000 | 6,000 | 約 13,000 |

- リーダーの枠から見ると、やり直しなしで約 1/10、やり直し 2 回で約 1/5。
- ワーカーを同じモデルで動かすと、ワーカー側は約 297,000（文脈 25,000 から始めた場合）。合計は 327,000 で、自分でやる 313,000 より少し多い。**委任は総量を減らさない。置き場所を変える。**
- ワーカーを Sonnet 5.5（単価は Opus 5.5 の半分）にすれば、ワーカー側は Opus 換算で約 148,000。

### 5.4 損益分岐

- 自分でやる 1 ターンの費用はおよそ C×0.05 + (t+o)×1.25 + o×5 = 3,000 + 3,125 + 2,500 ≒ 8,600。
- 委任の固定費は約 30,000。やり直し 1 回で約 13,500 増える。
- 分岐点: やり直しなしで **3〜4 ターン**、やり直し 1 回で **約 5 ターン**、2 回で **約 7 ターン**。これより小さい仕事は自分でやるほうが安い。
- 分岐点を動かすもの:
  - リーダーの文脈 C が大きいほど、自分でやる 1 ターンが高くなり、委任が有利になる。
  - 指示書を書く出力は重み 5。長い指示書は固定費を直接押し上げる。
  - やり直しは 1 回ごとに 1〜2 ターン分の分岐点を押し上げる。受け入れ条件を最初の指示に書くことが効く。

### 5.5 ワーカーの報告が長いと

- 報告 R を 1,000 から 20,000（ログを丸ごと返す）にすると、書き込みが +23,750、以後の毎ターン +950。固定費は 30,000 から約 54,000 になり、分岐点は 6〜7 ターンへ動く。20 ターン続けばさらに +19,000。
- 返す量に上限を付ける方法:
  - 報告は要約ファイルに書かせ、リーダーは先頭の決まった行数だけ読む。
  - テストは終了コードと失敗した項目名だけ。ログは末尾 N 行（公式のフック例は 100 行）。
  - 差分は `git diff --stat` を先に見て、読むファイルを選ぶ。
  - 詳細はファイルに残し、パスだけ返させる。必要になったときに読む。

### 5.6 待ち時間とキャッシュ切れ

- ワーカーを待つ間にリーダーのキャッシュが切れると、戻った最初のターンで C を書き直す。C = 60,000 なら 5 分 TTL の単価で 75,000、1 時間 TTL の単価で 120,000。委任 1 回分の固定費（30,000）より大きい。
- 対処は 3 つ。待つ前にリーダーの文脈を小さくする（`/clear` して計画ファイルから再開）。TTL の内側で次の仕事を進める。長い待ちになる仕事は、戻りを新しいセッションで受ける。

### 5.7 読者が自分の値を入れる手順

1. `/usage` かステータスラインで、ふだんの C（文脈の大きさ）と、1 つの仕事のターン数 n を 3 件ほど記録する。
2. 同じ大きさの仕事を 1 件委任し、リーダーのセッションで増えたトークン（入力・キャッシュ読み書き・出力）を記録する。
3. `rate_limits.seven_day.used_percentage` の増え方を、両方のやり方で比べる。これが購読の枠での本当の重みになる。
4. やり直しの回数を数える。分岐点はこれで最も動く。

## 6. 予算の運用

| 打ち手 | 中身 | 根拠 |
|---|---|---|
| 週枠を日割りにする | 2 日で尽きるなら消費は枠の 3.5 倍の速さ。7 日もたせるにはリーダー側を約 7 割減らす。`seven_day.used_percentage` を 1 日 14% の線と比べる | 【推論】＋ statusline【公式】 |
| ヘッドレスの上限 | `--max-turns`（print mode のみ、既定は無制限）、`--max-budget-usd`（手元の推定額で停止。サブエージェントの分も数える。上限を超えうるので余裕を取る。`--resume` で復元した累計は数えない） | https://code.claude.com/docs/en/cli-reference 【公式】 |
| モデルの段分け | リーダーは上位モデル、ワーカーは Sonnet、単純な仕事は `model: haiku`。公式は teammate に Sonnet を勧める | costs【公式】 |
| effort | `/effort` で下げる。思考は出力として数えられる。effort は `cost.usage` の属性で後から追える | costs、monitoring【公式】 |
| セッションを短く保つ | 仕事の切れ目で `/clear`。`/rename` してから消せば `/resume` で戻れる。圧縮より新規のほうが安い | costs【公式】 |
| 放置しない | teammate は終わったら止める。prompt suggestions、idle compaction、goal の check-in、別セッションからの着信（`crossSessionInbound: hold`）を見直す | costs【公式】 |
| 並行の数を絞る | 消費は並行数にほぼ比例。チームは小さく、仕事は小さく自己完結に | costs、agent-teams【公式】 |
| ずらして走らせる | 5 時間枠の `resets_at` を読み、重い仕事を枠の頭に寄せる。同時に待ちに入るセッションを減らし、キャッシュ切れを避ける | 【推論】。公式の手引きは見つからず |
| 別の枠へ移す | 購読の枠と API 課金（Console のワークスペース）は別。Max／Ultra の月次 API クレジットは Claude Code では使えない | https://support.claude.com/en/articles/11145838 【公式】 |
| 組織の上限 | API: ワークスペースの支出上限とレート上限。Team／Enterprise: 席の枠が既定の天井、usage credits に組織・グループ・個人の上限 | costs【公式】 |
| 警告 | 枠に近づくと警告が出る。OTel を入れていれば `cost.usage` と `token.usage` に自前のアラートを付けられる | support 11145838、monitoring【公式】 |

## 7. プランと価格（2026-12-03 時点、公式ページのみ）

### 7.1 購読

| プラン | 価格 | 5 時間枠 | 週枠 | 出典 |
|---|---|---|---|---|
| Pro | $20／月（米国） | 1x | 1x（全モデル共通） | https://support.claude.com/en/articles/8325606-what-is-the-pro-plan ／ https://claude.com/pricing |
| Max | $100／月（Max 5x） | 5x | 5x。Fable は週枠の 50% まで | https://support.claude.com/en/articles/11049741-what-is-the-max-plan ／ https://claude.com/pricing |
| Ultra（旧 Max 20x） | $200／月 | 確認済みアカウントは 5 時間枠なし | 10x。Fable は週枠の 50% まで | https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan |
| Team Standard 席 | $25／月（年払い $20） | Pro の 1.25 倍 | あり（全モデル共通）。Fable は usage credits | https://support.claude.com/en/articles/9266767-what-is-the-team-plan |
| Team Premium 席 | $125／月（年払い $100） | Pro の 6.25 倍 | あり。Fable は週枠の 50% まで | 同上 |
| Enterprise | 席料＋利用は API 単価で別課金（席ごとの枠なし）。旧来の席ベース契約には枠がある | — | — | https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan |

- 枠は絶対量（トークン数・メッセージ数）で公表されていない。Pro の何倍かという相対値だけ。
- 枠は claude.ai、Claude Code、Claude Desktop で共通。週枠のリセットはアカウントごとに決まった曜日・時刻。
- 枠を使い切った後は usage credits（API の標準単価）で続けられる。

### 7.2 API の単価（100 万トークンあたり）

| モデル | 入力 | 出力 | 5 分書き | 1 時間書き | キャッシュ読み |
|---|---|---|---|---|---|
| Claude Fable 5.2 | $8 | $40 | $10 | $16 | $0.20 |
| Claude Opus 5.5 | $4 | $20 | $5 | $8 | $0.20 |
| Claude Sonnet 5.5 | $2 | $10 | $2.50 | $4 | $0.10 |
| Claude Haiku 5.5（プロンプト 10 万トークンまで） | $0.10 | $0.50 | $0.125 | $0.20 | $0.01 |

出典: https://platform.claude.com/docs/en/about-claude/pricing 【公式】。fast mode（Opus 5.5 と Fable 5.2）は標準の 2 倍。Haiku 5.5 は 10 万トークンを超えるプロンプトで高い単価になる（その額は取得できず、未確認）。

## 8. 未確定・要確認

- 購読の枠が入力・出力・キャッシュ読み書きをどの重みで数えるか。公開されていない。5 章の重みは代理。
- 週枠・5 時間枠の絶対量。公開されていない。
- Max の段の構成。Max の記事は「Max 5x $100／Max 20x $200」と書き、Ultra の記事は「Max 20x は Ultra に改称」と書く。料金ページは Max 5x と Ultra の 2 列。記事の更新時期の差と読めるが、要確認。
- メインの会話の既定 TTL（購読で 1 時間か）。prompt-caching の文書の該当箇所を全文で読み直すこと。
- `/cost` と `/usage` の関係（別名か、廃止か）。
- JSONL の各行の usage の項目名。公式の仕様はない。ccusage などはこの非公開の形式に依存している。
- Console の支出アラート（メール通知など）の有無。今回は確認していない。
- Haiku 5.5 の 10 万トークン超の単価。
- コーディングで「委任あり・なし」のトークンを同じ条件で比べた公開の実測は見つからなかった。Anthropic の 15 倍・4 倍は調査タスク、7 倍は plan mode の teammate。ケーススタディで自分で測る意味がここにある。
- 論文 2 本（2512.08296、2601.14470）は Claude Code の計測ではない。2601.14470 は 30 タスク・1 フレームワークの途中報告。

## 9. 結論（スライドに書くこと）

1. **委任は総量を減らさない。置き場所を変える。** 全体のトークンは同じか増える（公式は並行数にほぼ比例、論文は単一比 1.6〜6.2 倍）。減るのはリーダーの枠だけ。だからワーカーは別の枠か安いモデルに置く。
2. **消費の正体は「長い文脈の読み直し」。** 毎リクエストで会話全体を送る。ターン数の 2 乗で効く。出力や思考より、文脈に残したツール出力のほうが後まで響く。
3. **損益分岐は小さい。** 例の仮定では 3〜4 ターンを超える仕事から委任が得。やり直し 1 回で 1〜2 ターン分ずれる。数字は例示で、自分の値で置き換える。
4. **戻りを絞ることが、委任の効果を決める。** 報告は要約ファイル、テストは終了コードと失敗名、ログは末尾だけ、差分は stat から。報告を 20 倍にすると分岐点はほぼ 2 倍になる。
5. **待ち時間はキャッシュを切らす。** サブエージェントと teammate のキャッシュは購読でも既定 5 分。長く待つ前にリーダーの文脈を小さくする。
6. **測れる。まず測る。** セッション別・モデル別・サブエージェント別まで公式の手段で取れる（`/usage`、ステータスライン、OTel の `query_source` と `agent.name`）。取れないのは「週枠が何トークンか」と「枠の重み」。だから `seven_day.used_percentage` の増え方を自分で記録する。
7. **2 日で尽きる枠を 7 日もたせるには、リーダー側を約 7 割減らす。** 例の計算では、委任＋戻りの制限＋セッションを短く保つ、で届く範囲にある。
8. 上限は仕組みで掛ける。ヘッドレスは `--max-turns` と `--max-budget-usd`、組織はワークスペースの上限と usage credits の上限。

## 10. 出典

公式（Anthropic）

- Manage costs effectively — https://code.claude.com/docs/en/costs
- Monitoring — https://code.claude.com/docs/en/monitoring-usage
- How Claude Code uses prompt caching — https://code.claude.com/docs/en/prompt-caching
- Customize your status line — https://code.claude.com/docs/en/statusline
- CLI reference — https://code.claude.com/docs/en/cli-reference
- Run Claude Code programmatically — https://code.claude.com/docs/en/headless
- Create custom subagents — https://code.claude.com/docs/en/sub-agents
- Orchestrate teams of Claude Code sessions — https://code.claude.com/docs/en/agent-teams
- Explore the .claude directory — https://code.claude.com/docs/en/claude-directory
- Pricing — https://platform.claude.com/docs/en/about-claude/pricing
- Prompt caching — https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Rate limits — https://platform.claude.com/docs/en/api/rate-limits
- Usage and Cost API — https://platform.claude.com/docs/en/build-with-claude/usage-cost-api
- Plans & pricing — https://claude.com/pricing
- What is the Pro plan? — https://support.claude.com/en/articles/8325606-what-is-the-pro-plan
- What is the Max plan? — https://support.claude.com/en/articles/11049741-what-is-the-max-plan
- What is the Ultra plan? — https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
- What is the Team plan? — https://support.claude.com/en/articles/9266767-what-is-the-team-plan
- What is the Enterprise plan? — https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan
- Use Claude Code with your Pro, Max, or Ultra plan — https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan
- Models, usage, and limits in Claude Code — https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code
- Usage limit best practices — https://support.claude.com/en/articles/9797557-usage-limit-best-practices
- Claude Fable models on your plan — https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan
- How we built our multi-agent research system — https://www.anthropic.com/engineering/multi-agent-research-system

論文

- Towards a Science of Scaling Agent Systems — https://arxiv.org/abs/2512.08296
- Tokenomics: Quantifying Where Tokens Are Used in Agentic Software Engineering — https://arxiv.org/abs/2601.14470
- MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework — https://arxiv.org/abs/2308.00352
- Cost-of-Pass: An Economic Framework for Evaluating Language Models — https://arxiv.org/abs/2504.13359

逸話・第三者

- ccusage — https://github.com/ryoppippi/ccusage
- mini-SWE-agent Cost & Pricing（SWE-bench 掲載値のまとめ） — https://kunavo.com/guides/mini-swe-agent-pricing
- swe-bench-token-waste（個人の再集計） — https://github.com/amnry/swe-bench-token-waste


## 追記（2026-12-03）：スライドの点検で分かった訂正

Part 2 の点検（`slides/guide/reviews/p02-review-2026-12-03.md`）で、この節の式を計算し直した結果。

- **「委任は総量を減らさない」は、例の値（リーダーの文脈 C = 60,000）だけの結論だった。** 同じ式で C だけを変えると、自分でやる＝1.5C + 223,125、任せたときのリーダー＝0.2C + 17,500、メンバー＝296,875（C によらない）。合計は、C = 60,000 で 313,125 → 326,375（増える）、C = 100,000 で 373,125 → 334,375（減る）、C = 150,000 で 448,125 → 344,375（減る）。境目は C ≒ 70,000。9 章の結論 1 は「大きく減るのはリーダーの枠。全体が減るかは、リーダーの文脈の大きさなどの条件しだい」と読み替える
- **メンバー側の約 297,000 の内訳。** 5.2 の式（文脈 25,000 から 30 往復）で 260,625。これに、新しい会話の最初の文脈の書き込み 25,000 × 1.25 = 31,250 と、報告の出力 1,000 × 5 = 5,000 を足して 296,875
- **5.3 の表の「約 250,000 × 0.05 = 12,500」** は、m·C = 4 × 60,000 = 240,000、× 0.05 = 12,000 が正しい（合計の約 30,000 は変わらない。29,500）
- 「合計」は、メンバーを同じモデル・同じ単価で数えた仮の足し算。実際のメンバーは別の契約なので、同じ物差しでは足せない
