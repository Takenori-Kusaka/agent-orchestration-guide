# Part 7「やり直しを収束させる」確かめたことの記録

確認日：2026-12-03。一次資料は書き手が自分で取得して読んだ（arXiv の HTML 版と PDF、各社のページ、Kiro の文書）。書籍は `research/notes/10_book-albada.md` の対応表から引いた（本文は開いていない）。画像での見た目の確認はしていない（PowerPoint を使う検査は取りまとめ役が行う）。

開いた一次資料：

- MAST：Cemri ほか「Why Do Multi-Agent LLM Systems Fail?」arXiv:2503.13657v3（2025-10-26）。https://arxiv.org/abs/2503.13657 、HTML 版 https://arxiv.org/html/2503.13657v3 、PDF の 1〜2 ページ（図 1 を画像にして読んだ）
- Magentic-One：Fourney ほか、arXiv:2411.04468v1（版は v1 のみ）。https://arxiv.org/html/2411.04468v1
- Who&When：Zhang ほか、arXiv:2505.00212v3（2025-06-02、コメント欄「camera-ready」）。https://arxiv.org/html/2505.00212v3 と PDF の 1 ページ
- Anthropic「How we built our multi-agent research system」https://www.anthropic.com/engineering/multi-agent-research-system （`datePublished` 2025-06-13）
- Kiro CLI「Session management」https://kiro.dev/docs/cli/chat/session-management/ （ページの更新日 2026-11-30）
- 実機の記録：`research/notes/01a_kiro-cli-local-check.md`（本ガイドの記録。一次の記録として扱う）

| スライドの題 | 事実・数・用語 | 出どころ（一次資料の該当箇所） | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 最も多い失敗は「手順の繰り返し」だった | 手順の繰り返し（FM-1.3）15.7% | MAST v3 図 1「1.3 Step Repetition (15.7%)」、4 章「step repetitions (FM-1.3, 15.7%)」 | 図 1 を画像で読み、本文と照らした | 一致 |
| 同上 | 14 の型のうち最多 | 図 1 の 14 の値（11.8、1.50、15.7、2.80、12.4、2.20、6.80、7.40、0.80、1.90、13.2、6.20、8.20、9.10） | 14 個を並べて最大を見た | 一致 |
| 同上 | 割合は失敗率ではなく、観測された失敗の内訳。足すと 100% | 図 1 の説明「prevalence of each failure mode and category as observed in our analysis of 1642 MAS execution traces」。区分の 44.2＋32.3＋23.5＝100.0 | 説明文を読み、足し算をした | 一致（「内訳」は書き手の言い換え） |
| 同上 | 7 つの枠組み、記録 1,642 件 | 要旨「7 popular MAS frameworks」、1 章「1642 annotated execution traces」、表 1 | 表 1 の枠組みを数えた（ChatDev、MetaGPT、HyperAgent、AppWorld、AG2、Magentic-One、OpenManus） | 一致 |
| 同上 | Claude Code と別の CLI の組は入っていない | 表 1 の 7 つの枠組み | 表 1 に無いことを見た | 一致 |
| 同上 | 型の意味「済んだ手順を不要にやり直す」 | 付録 A「FM-1.3: Step repetition - Unnecessary reiteration of previously completed steps in a process」 | 定義を読んだ | 一致 |
| 同上 | 終了条件に気づかない 12.4%、履歴を失う 2.8%、会話が最初に戻る 2.2% | 図 1（1.5 Unaware of Termination Conditions 12.4%、1.4 Loss of Conversation History 2.80%、2.1 Conversation Reset 2.20%） | 図 1 を読んだ | 一致 |
| 同上（ノート） | NeurIPS 2025 のデータセットとベンチマークの部門 | PDF 1 ページの脚注「39th Conference on Neural Information Processing Systems (NeurIPS 2025) Track on Datasets and Benchmarks」 | PDF の 1 ページを読んだ | 一致 |
| 同上（ノート） | 枠組みごとの失敗率は 41%〜86.7% | 1 章「41% to 86.7% failure rate on 7 state-of-the-art (SOTA) open-source MAS」 | 本文を読んだ | 一致 |
| 同上（ノート） | 型の付与は、人の結果と照らして調整した LLM が行った | 1 章「LLM-as-a-judge pipeline … using OpenAI's o1 model. We calibrate the LLM annotator … (κ = 0.77)」、表 1 の注記（LA） | 本文と表 1 を読んだ | 一致 |
| 終わらない原因は、経緯を知らずに始め直すこと | 輪の形と原因の見立て | 一次資料に無い（本ガイドの整理）。近い型の定義は MAST 付録 A の FM-1.3、FM-1.4、FM-2.1 | 面と根拠の行に「本ガイドの整理／考え」と書いた | 本ガイドの考えとして載せた |
| 同上（ノート） | Anthropic は、最初からやり直すのは高くつくので、止まった所から再開できる仕組みを作った | 記事「When errors occur, we can't just restart from the beginning: restarts are expensive and frustrating for users. Instead, we built systems that can resume from where the agent was when the errors occurred」 | 該当の段落を読んだ | 一致 |
| 状態は、会話でなくファイルに持つ | フォルダの 4 つの区画（依頼書、報告書、台帳、ログ） | 一次資料に無い。`appendix/A_leader-member-instructions.md` の手順 3 | 付録の一覧と照らした（計画のファイルは省いた） | 本ガイドの整理として載せた |
| 同上 | Anthropic は計画を外部の記憶に置く | 記事「store essential information in external memory」「retrieve stored context like the research plan from their memory」 | 該当の段落を読んだ | 一致 |
| 同上（ノート） | 下の段の成果物をファイルに書かせ、参照だけを返させた | 記事「Subagent output to a filesystem to minimize the 'game of telephone.' … pass lightweight references back to the coordinator」 | 該当の段落を読んだ | 一致 |
| 同上 | Magentic-One は 2 つの台帳で計画と進み具合を持つ | 論文 図 2 の説明と 3 章「task ledger (containing facts, guesses, and plan)」「progress ledger (containing current progress, task assignment to agents)」 | 本文を読んだ | 一致 |
| 同上 | 書籍：失敗のたびに振り返りを書いて残し、次の試行の先頭に入れる | メモ 10 の対応表（7.1.2、p.131） | 対応表から引いた | 一致（本文は未確認） |
| 同じ会話を再開し、差分で指示する | Kiro CLI は、会話を往復のたびにディレクトリごとに保存する | 文書「automatically saves all chat sessions on every conversation turn. Sessions are stored per-directory」 | ページを取得して読んだ | 一致 |
| 同上 | ID を指定して再開できる | 文書「kiro-cli chat --resume-id <SESSION_ID>」。`--resume` は最新の会話 | 同上 | 一致 |
| 同上 | 実機：ID を指定して非対話で再開し、ファイルを読み直さずに前に直した 4 か所を正しく挙げた（1 回） | メモ 01a の「会話の再開」の行（`--v3 --no-interactive --resume-id`、`--agent` なし） | メモの表を読んだ | 一致 |
| 同上 | 条件：Windows 11、Kiro CLI 3.8.1、無料プラン、誤字 4 か所を直す小さな課題 | メモ 01a の冒頭と追記 | 同上 | 一致 |
| 同上 | 長い会話では未確認 | メモ 01a「確かめられなかったこと」、付録 A の第 7 部 | 同上 | 一致 |
| 同上 | 差分の指示に書く 3 つ | 一次資料に無い。付録 A の 3.5 | 根拠の行に「本ガイドの考え」と書いた | 本ガイドの考えとして載せた |
| 同上 | 書籍：最初からやり直させず、中断した所から再開（利用者向け画面の文脈） | メモ 10 の対応表（3.4.3、p.60） | 対応表から引いた。「考え方として」と書いた | 一致（本文は未確認） |
| 回数の上限を決め、超えたら依頼を見直す | 差し戻しは同じ完了条件で 2 回まで、巡は 4 まで、見直しのあとは 1 回 | 一次資料に無い。付録 A の 3.5 | 面に「本ガイドの考え（初期値）」「最適な値ではない」と書いた | 本ガイドの考えとして載せた |
| 同上 | Magentic-One は、繰り返しや進展のなさで数を足し、実験では 2 を超えると計画を作り直す | 論文 3 章「If a loop is detected, or there is a lack of forward progress, the counter is incremented. As long as this counter remains below a threshold (≤ 2 in our experiments) … if the counter exceeds the threshold, the Orchestrator breaks from the inner loop … updates the task ledger, revises the original plan」 | 本文を読んだ | 一致 |
| 同上 | 書籍：再試行が 3 回以上で知らせる例。根拠は示されていない | メモ 10 の対応表（10.5、p.232） | 対応表から引いた | 一致（本文は未確認） |
| 同上 | 見直しのあとも通らなければ、人が決める | 一次資料に無い。付録 A の 3.5 | 丹（人が判定する）で示した | 本ガイドの考えとして載せた |
| 後から原因を当てるのは難しい。だから、その場で書く（以下「同上」はこの枚） | 原因のエージェントを当てた割合 53.5%、手順を当てた割合 14.2%（最良の方法） | Who&When 要旨「The best method achieves 53.5% accuracy in identifying failure-responsible agents but only 14.2% in pinpointing failure steps」 | 要旨を読んだ | 一致 |
| 同上 | 127 の仕組みの失敗の記録 | 要旨「failure logs from 127 LLM multi-agent systems」 | 要旨を読んだ | 一致 |
| 同上 | 記録を LLM に読ませて当てる方法を 3 つ試した | 4.1 節（All-at-once、Step-by-step、Binary search） | 本文を読んだ | 一致 |
| 同上 | 課題は汎用のアシスタント向けで、コーディングではない | 3 章「A query from GAIA or AssistantBench」 | 本文を読んだ | 一致 |
| 同上 | ICML 2025 | PDF 1 ページ「Proceedings of the 42nd International Conference on Machine Learning, Vancouver, Canada. PMLR 267, 2025」 | PDF の 1 ページを読んだ | 一致 |
| 同上（ノート） | 人が注記した。人手での特定には多くの労力がかかる | 要旨「labor-intensive」、3 章の注記の手順 | 本文を読んだ | 一致 |
| 同上 | 原因の 3 つの分け方（依頼の欠落、メンバーの誤り、環境） | 一次資料に無い。付録 A の 3.4 の台帳の型 | 根拠の行に「本ガイドの考え」と書いた | 本ガイドの考えとして載せた |
| 経緯をファイルに残し、やり直しを収束させる | この設計の効果は、まだ測られていない | メモ 03 の 4 章、付録 A の第 7 部（上限は初期値、未実測） | 面に「未検証」と書いた | 一致 |

載せるのをやめたこと・変えたこと：

- 題「経緯をファイルに残せば、やり直しは終わる」（outline の 7-7）は、効果が測られていないので「経緯をファイルに残し、やり直しを収束させる」に変えた
- `--resume`（その場所の最新の会話を再開）は、複数のメンバーを同じ場所で動かしたときの取り違えを実機で確かめていないので、面には ID を指定する再開だけを書いた
- Magentic-One の台帳を外すと成績が 31% 下がる、という記述（論文の 5 章）は読んだが、汎用の課題での値で、この Part の主張に要らないので載せていない

## 点検（p07-p08-review-2026-12-03.md）の反映で足した・直した行

| スライドの題 | 事実・数・用語 | 出どころ（一次資料の該当箇所） | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 最も多い失敗は「手順の繰り返し」だった | 記録 1,642 件の 8 割強は 3 つの枠組みのもの | MAST v3 表 1。AG2 30＋206＋193＋168＝597、MetaGPT 30＋100×4＝430、ChatDev 30＋100×3＝330。計 1,357 件、1,357÷1,642＝82.6% | 表 1 の行を自分で足した（論文に印刷された値ではない。ノートに「表 1 から計算」と書いた） | 直した（条件を足した） |
| 同上（ノート） | モデルは 2025 年前半までのもの、小さいモデルの記録も入る | 表 1 の LLM の列（GPT-4o、GPT-4、GPT-4o-mini、Claude-3.7-Sonnet、Qwen2.5-Coder-32B、CodeLlama-7b） | 表 1 を読んだ | 直した（条件を足した） |
| 終わらない原因は、経緯を知らずに始め直すこと（ノート） | Anthropic の文は、実行中の障害からの再開の話 | 記事「Without effective mitigations, minor system failures can be catastrophic … When errors occur, we can't just restart from the beginning」 | 前後の文を読み直した | 直した（範囲を書いた） |
| 状態は、会話でなくファイルに持つ | ファイルの名前（brief.md、ledger.md、report.md、run-1.log） | 付録 A の手順 3 の一覧 | 一覧と照らした。ノートに「付録 A の例」と書いた | 一致 |
| 同上 | Anthropic と Magentic-One の仕組みは、ファイルとは限らない | Anthropic「external memory」、Magentic-One の台帳は指揮役が保つ記録（ファイルとは書いていない） | 本文を読み直した | 直した（注記とノートに断りを足した） |
| 同じ会話を再開し、差分で指示する | 実機の条件：モデルは Claude Haiku 4.5、非対話。確かめたのは「再開して尋ねた」ことで、差分でのやり直しそのものではない | メモ 01a の追記（定義の `model` は `claude-haiku-4.5`、`--no-interactive`、「前に直した 4 か所を正しく挙げた」） | メモを読み直した | 直した（面は「再開して尋ねると」、ノートに条件） |
| 同上 | 同じ作業ツリーで実行するのは本ガイドの決め。別の場所からの再開は未確認 | Kiro の文書は保存の単位（per-directory）を書くだけ。付録 A の 3.5【未検証】 | 文書と付録を読み直した | 直した（推論と公式の記述を分けた） |
| 同上 | 再開しないとき：環境の不調のあと、会話の ID を取り出せないとき | 付録 A の 3.6（新しい会話で再実行）、3.3（取り出せなかったときは新しい会話で） | 付録と照らした。本ガイドの考え | 足した |
| 同上（ノート） | Anthropic の記事には、新しい文脈へ引き継ぐやり方もある | 記事「agents can spawn fresh subagents with clean contexts while maintaining continuity through careful handoffs」 | 該当の段落を読んだ | 足した |
| 回数の上限を決め、超えたら依頼を見直す | Magentic-One が数えるのは進展のない手番の数。作り直すのは指揮役で、人には上げない | 論文 3 章（counter、Orchestrator が inner loop を抜けて計画を直す） | 本文を読み直した | 直した（注記に「数えているもの」を書いた） |
| 同上 | 巡の数え方：最初の依頼が巡 1。差し戻すたびに 1 つ進む | 付録 A の 3.4 の台帳の型（巡 1）、3.5 の例（run-2.log） | 付録と照らした。本ガイドの考え | 足した |
| 後から原因を当てるのは難しい。だから、その場で書く | 53.5% と 14.2% は別の方法の最良値。GPT-4o での値 | 表 1 の説明「evaluated on the GPT-4o model」、本文「For agent-level accuracy, all-at-once outperforms … for step-level accuracy, step-by-step achieves the best performance」 | 表 1 と本文を読んだ | 直した（ノートと条件の注記） |
| 同上 | その場で書く効果は未検証（本ガイドの考え） | 論文は、その場で書く場合と比べていない | 題・リード・右の見出し・根拠の行で書き分けた | 直した（題も変えた） |

## 2 回目の点検（recheck-b-2026-12-03.md）の反映

題の変更：7-2「終わらない形の 1 つは、経緯を知らずに始め直すこと」、7-6「後から LLM に原因を当てさせるのは、難しかった」。

| スライドの題 | 事実・数・用語 | 出どころ | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 回数の上限を決め、超えたら依頼を見直す | 最初の依頼が巡 1。差し戻すたびに 1 つ進む。同じ完了条件で 2 回まで、1 つの課題は 4 巡まで。見直しのあとの 1 回は 4 巡とは別（最大 5 巡）。それでも通らなければ人が決める | 取りまとめ役の決定（2026-12-03。付録 A の 3.5 も同じに直す予定）。一次資料には無い | 決定の文と面・ノート・7-7 を 1 つずつ照らした | 直した（本ガイドの考え。初期値） |
| 終わらない形の 1 つは、経緯を知らずに始め直すこと | 原因はほかにもありうる | 一次資料の文ではない（断り書き） | 題を言い切りでなくした | 直した |
| 後から LLM に原因を当てさせるのは、難しかった | 題は論文が示す範囲（LLM に当てさせた最良値 53.5%／14.2%）だけ。「その場で書く」はリード（本ガイドの考え、未検証） | Who&When 要旨 | 題・リードを分けた | 直した |
