# 05 役割別チームと品質ゲート（リーダーが受け入れる条件）

- 調査日: 2026-12-03
- 対象: 役割で分けた階層型のマルチエージェント開発チーム（企画・進行・開発・テスト・QA・レビュー）と、各役割のリーダーが次へ渡す前に確かめる条件
- 凡例: 【確認済】＝今回の調査で一次資料または複数の二次資料の本文を確認した／【記憶】＝既知の一次資料で、今回は本文を取り直していない（URL は実在するが、文言は引用前に要再確認）／【未確認】＝数値や記述の裏が取れていない
- 引用は 1 出典あたり 15 語以内

---

## 1. 問い

1. 役割で分けたマルチエージェント開発チームは、役割をどう切り、境界を何が越え、誰が確かめているか。効果と費用（トークン）はどう測られたか。
2. 役割ごとのリーダーが「次へ渡してよい」と判断する条件を、人間の職業上の標準（規範か推奨かを区別）から組み立てられるか。
3. リーダーが AI ワーカーの成果を確かめるとき、独立した検証の原則のうち何が当てはまるか。AI が書いた PR の品質とレビュー負荷について、実測は何を示しているか。

---

## 2. Part A 論文とフレームワーク

### 2.1 論文

| 名前 | 書誌 | 役割の分け方 | 境界を越えるもの | 誰が確かめるか | 測った効果 | 費用・弱点 |
|---|---|---|---|---|---|---|
| MetaGPT | Hong ら, 2023, ICLR 2024（口頭）, arXiv:2308.00352 https://arxiv.org/abs/2308.00352 【確認済】 | PdM、アーキテクト、プロジェクトマネージャ、エンジニア、QA の 5 役。会社の標準手順（SOP）をプロンプトの順序に写す | 構造化した文書（要求仕様 PRD、設計、インターフェース、タスク一覧、コード）。共有のメッセージプールに出し、購読する | エンジニア自身が実行結果で直す（最大 3 回）。QA 役がテストを作る | HumanEval 85.9%、MBPP 87.7%。自作の SoftwareDev で実行可能性 3.75/4（ChatDev 2.25）、人の手直し 0.83 回（同 2.5 回）。実行フィードバックの寄与は +4.2／+5.4 ポイント | 1 行あたり 124.3 トークン（ChatDev 248.9）。ただし総量は ChatDev より多い（二次情報）【未確認】。HumanEval の伸びの大半は役割分担ではなく実行フィードバックと出力整形による、との指摘あり。ベースライン値の報告に批判があった。直線的な手順で後戻りがない |
| ChatDev | Qian ら, 2023, ACL 2024, arXiv:2307.07924 https://aclanthology.org/2024.acl-long.810/ 【確認済】 | CEO、CTO、プログラマ、レビュアー、テスターなど。設計→実装→レビュー→テストの「チャットチェーン」 | 2 者間の対話の結論（自然言語とコード） | レビュアー役とテスター役。相手に具体化を求める「対話による幻覚の抑制」 | 自作 1,200 課題。完成度 0.56、実行可能性 0.88、一貫性 0.80、品質 0.395（MetaGPT 0.152、GPT-Engineer 0.142 と報告）。役割プロンプトを外すと実行可能性 0.88→0.58 | 評価は自作データと自作指標。MetaGPT 論文とは互いに自分が上と報告しており、条件が揃っていない。後年の失敗分析で、コンパイルだけ通して規則を確かめない検証が指摘された（MAST） |
| AgentVerse | Chen ら, 2023, ICLR 2024, arXiv:2308.10848 https://arxiv.org/abs/2308.10848 【確認済】 | 課題ごとに専門家を募集→合議→実行→評価の 4 段。合議は「横型（対等）」と「縦型（1 人が決め、他がレビュー）」 | 合議の結論、評価者の言語フィードバック | 評価者エージェント。結果で次の回のメンバーを組み替える | コード生成と推論は縦型を採用。単独より改善と報告 | 専門家の人数は手で決める。評価者もエージェントで、人による評価は今後の課題と著者が記す |
| AutoGen | Wu ら, 2023, arXiv:2308.08155 https://arxiv.org/abs/2308.08155 【記憶：会議は COLM 2024】 | 会話できるエージェントを自由に組む枠組み。グループチャットの司会が次の話者を選ぶ | 会話メッセージ | 利用者が定義（人を代理するエージェントを挟める） | 複数の応用例で会話型の構成を示した | 司会が話者を選ぶだけの構成は、台帳を持つ指揮役より弱い（Magentic-One の比較対象） |
| CAMEL | Li ら, 2023, NeurIPS 2023, arXiv:2303.17760 https://arxiv.org/abs/2303.17760 【記憶】 | 指示役と実行役の 2 者ロールプレイ | 対話の指示と解 | なし（相互の対話のみ） | ロールプレイで課題が進むことを示した | 役割の入れ替わり、指示のおうむ返し、終わらない対話を著者自身が報告 |
| Magentic-One | Fourney ら（Microsoft Research）, 2024, arXiv:2411.04468 https://arxiv.org/abs/2411.04468 【確認済】 | 指揮役（Orchestrator）＋専門 4 体（Web、ファイル、コード作成、実行） | 指揮役からの具体的な指示。指揮役が持つ 2 つの台帳：タスク台帳（事実・推測・計画）と進捗台帳（進捗と割り当て） | 指揮役が毎ターン 5 問に答える（完了したか、ループしていないか、前進しているか、次は誰か、何を指示するか）。停滞が続けば計画を作り直す | GAIA 38%、WebArena 32.8%、AssistantBench 27.7%。台帳を外すと GAIA 検証セットで成績が 31% 下がる | 汎用課題で、ソフトウェア開発専用ではない。アカウントのロックなど危険な挙動を著者が報告。簡単な課題では割に合わない |
| HULA | Takerngsaksiri ら（Atlassian）, 2024, ICSE 2025（SEIP）, arXiv:2411.12924 https://arxiv.org/abs/2411.12924 【確認済】 | 計画エージェント、コーディングエージェント、人（エンジニア） | Jira 課題→コーディング計画→コード変更→PR | 人が計画を承認してからコードへ進む。PR は他の人がレビュー | 663 課題のうち計画生成 527、計画承認 433（82%）、コード生成 376、PR 化 95（25%）、マージ 56（59%）。関わった課題の 8% がマージに至った | コード段階で大きく落ちる。課題の記述が粗いと精度が下がる。計画の承認率は高いが、コードの採用率は低い |
| MapCoder | Islam ら, 2024, ACL 2024, arXiv:2405.11403 https://arxiv.org/abs/2405.11403 【確認済】 | 想起→計画→実装→デバッグの 4 体 | 類題、確信度つきの計画、コード、テスト結果 | デバッグ役がサンプルテストで直す | HumanEval 93.9%、MBPP 83.1%、APPS 22.0%、CodeContests 28.5% | 呼び出しとトークンが多い（後続研究が 165 題で入力 508 万・出力 160 万トークンと報告）。競技問題が対象で、リポジトリ規模ではない |
| AgentCoder | Huang ら, 2023, arXiv:2312.13010 https://arxiv.org/abs/2312.13010 【確認済】 | プログラマ、テスト設計者、テスト実行者の 3 体 | コード、テストケース、実行結果 | テスト設計者はコードを見ずに仕様からテストを書く。実行者が走らせて結果を返す | GPT-4 で HumanEval 96.3%、MBPP 91.8%。テストの正確さ 89.6%（MetaGPT 79.3%）。プログラマ単独 61.0%→3 体で大きく改善（GPT-3.5 系の切り分け実験） | トークンは 56.9K／66.3K で、比較対象（138.2K／206.5K）より少ない。関数単位の課題に限る |
| SWE-agent | Yang ら, 2024, NeurIPS 2024, arXiv:2405.15793 https://arxiv.org/abs/2405.15793 【記憶】 | 単独エージェント。役割分担ではなく、エージェント向けの操作インターフェースを設計 | なし（単独） | テスト実行 | SWE-bench で当時の最良 | 役割分担なしでも道具の設計で伸びる、という反対側の証拠 |
| OpenHands | Wang ら, 2024, ICLR 2025, arXiv:2407.16741 https://arxiv.org/abs/2407.16741 【確認済】 | 汎用エージェントが、専門エージェントへ部分課題を委任（AgentDelegateAction） | 委任する部分課題と、その結果 | 委任した側 | 15 のベンチマークを載せた評価基盤 | 委任は機能として提供。役割別チームの効果そのものは測っていない |
| MAST（失敗の分類） | Cemri ら, 2025, NeurIPS 2025 D&B, arXiv:2503.13657 https://arxiv.org/abs/2503.13657 【確認済】 | 7 つのフレームワークの実行記録 200 件超を人が注釈 | — | — | 失敗 14 種を 3 群に分類：仕様と設計 41.8%、エージェント間のずれ 36.9%、検証 21.3%（版により数値差あり） | 明示的な検証役を持つ系は失敗が少ないが、"not a silver bullet"。検証の抜けは成功した実行にも多い。枠組みごとの失敗率は二次情報で数値が食い違う【未確認】 |
| 文献レビュー | He, Treude, Lo, "LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision, and the Road Ahead", ACM TOSEM 34(5), 2025, DOI 10.1145/3712003, arXiv:2404.04834 【確認済】 | 71 本の一次研究を整理し、2 件の事例で現状の力と限界を示す | — | — | 実在の会社の組織と管理の仕組みを写すことを勧める | 個々のエージェントの能力と、連携の最適化が研究課題 |

### 2.2 フレームワーク（公式文書）

| 名前 | 出典 | 階層の作り方 | 境界を越えるもの | 確かめる仕組み | 注意 |
|---|---|---|---|---|---|
| CrewAI（階層プロセス） | https://docs.crewai.com/en/learn/hierarchical-process 【確認済】 | `Process.hierarchical`。管理役（`manager_llm` か `manager_agent`）が必須 | タスクの記述と期待する出力。構造化出力とガードレールを付けられる | 管理役が "delegating tasks and validating outcomes before proceeding"。タスクごとに関数または LLM のガードレール | 検証の中身は管理役の LLM の判断。文書は仕組みを述べるだけで、効果の数値はない |
| LangGraph（監督役） | https://github.com/langchain-ai/langgraph-supervisor-py 【確認済】 | 監督役が専門エージェントを束ねる。入れ子にすれば階層チーム | 既定では監督役の全メッセージ履歴。出力は最終メッセージのみ等を選べる | 監督役の判断 | README が "supervisor pattern directly via tools" を推奨に変更。ワーカーが結果を最終メッセージに書かないと監督役に届かない、という失敗が二次情報で挙がる |
| OpenAI Agents SDK | https://openai.github.io/openai-agents-python/multi_agent/ 【確認済】 | 2 型：管理役がエージェントをツールとして呼ぶ／ハンドオフで相手に会話を渡す | ツール型は入力と戻り値。ハンドオフは会話の文脈ごと | ツール型は管理役が最終回答を持ち、ガードレールを 1 か所で掛けられる | 文書の使い分け：管理役が "keeps control of the conversation" ならツール型。全体を見渡す必要があるならハンドオフは不向き |
| Google ADK | https://google.github.io/adk-docs/agents/multi-agents/ 、 https://developers.googleblog.com/developers-guide-to-multi-agent-patterns-in-adk 【確認済】 | 親子の `sub_agents`、`AgentTool`、順次・並列・ループのワークフロー | 共有セッション状態（`output_key`）、ツールの戻り値 | 生成役と批評役の組（ループで合格まで回す）。上限回数を必ず置く | 二次情報では、順次・並列・ループの各エージェントが新しいグラフ型 API へ移行中【未確認】 |
| Amazon Bedrock（複数エージェント協調） | https://docs.aws.amazon.com/bedrock/latest/userguide/create-multi-agent-collaboration.html 、 https://aws.amazon.com/blogs/aws/introducing-multi-agent-collaboration-capability-for-amazon-bedrock 【確認済】 | 監督役＋協力エージェント。`SUPERVISOR` と `SUPERVISOR_ROUTER` | 監督役が分解した部分課題と、その応答 | 監督役が応答を受けて "determine if the problem is solved" | ルーティング型は速いが、監督役の点検を通らない |
| AWS Agent Squad | https://github.com/awslabs/agent-squad 【記憶・未確認】 | 分類器が振り分ける型と、SupervisorAgent がチームをツールとして使う型 | 部分課題と応答 | 監督役 | 今回は本文を確認していない |
| Anthropic の研究システム（参考、詳細は 02 番ノート） | https://www.anthropic.com/research/multi-agent-research-system 【確認済】 | リード＋並列サブエージェント | 目的、出力形式、道具の指針、境界を書いた指示 | リードが統合 | "multi-agent systems use about 15× more tokens than chats"。依存が多い作業（コーディング）は不向きと明記 |

### 2.3 Part A から読み取れること

1. **境界を越えるものを文書にすると、対話より成績がよい**（MetaGPT 対 ChatDev、Magentic-One の台帳）。ただし両陣営が自分に有利な数値を出しており、公平な比較はない。
2. **効果の大半は「実行して確かめる輪」から来る**。MetaGPT の伸びは実行フィードバック、AgentCoder はテスト実行、MapCoder はデバッグ。役割の名前そのものの効果は、ChatDev の切り分け実験（役割を外すと実行可能性が下がる）以外に強い証拠がない。
3. **テストを書く役を、コードを書く役から分ける**と、テストの正確さが上がる（AgentCoder）。
4. **指揮役が「終わったか・進んでいるか・堂々巡りでないか」を毎回問う**と成績が上がる（Magentic-One、台帳なしで 31% 低下）。
5. **検証役を置いても、検証が浅ければ抜ける**（MAST）。コンパイルが通ることと、仕様を満たすことは別。
6. **人が計画を承認してからコードへ進む**形は実運用で回っている（HULA）。計画は 82% が通り、コードは 4 分の 1 しか PR にならない。計画の段階で人が止めるのが安い。
7. **費用**：マルチエージェントはトークンを数倍〜十数倍使う。階層を深くした場合の費用対効果を、開発課題で公平に測った一次研究は見つからなかった【未確認】。

---

## 3. Part B 役割ごとの受け入れ条件

人間の職業上の標準から組み立てた。「規範」は標準の必須要件（MUST 相当）、「推奨」は指針や良い実践。**これらを AI ワーカーに当てはめるのは本ノートの推論**であり、標準自体は AI を想定していない。

### 3.1 根拠にした標準

| 標準 | 性格 | 要点（15 語以内の引用） | 出典 |
|---|---|---|---|
| Scrum Guide 2020 | スクラムを名乗るなら規範。役職ではなく 3 つの責任（accountabilities）：開発者、プロダクトオーナー、スクラムマスター | 完成の定義は "a formal description of the state of the Increment"。満たさない項目は "cannot be released or even presented" | https://scrumguides.org/scrum-guide.html 【確認済】 |
| Google Engineering Practices（コードレビュー） | 一企業の指針（推奨） | 承認の基準は "definitely improves the overall code health"。大きさは "100 lines is usually a reasonable size"、1000 行は大きすぎ。関連するテストを同じ変更に含める。全行を見ない場合はどこを見たかを書く | https://google.github.io/eng-practices/review/reviewer/standard.html 、 /review/developer/small-cls.html 、 /review/reviewer/looking-for.html 【確認済】 |
| 同（変更の説明文） | 推奨 | 1 行目は何をしたかの短い要約、本文に理由と背景 | https://google.github.io/eng-practices/review/developer/cl-descriptions.html 【記憶】 |
| Software Engineering at Google（テストの章） | 書籍（推奨） | 小さいテストを多く、振る舞いをテストする、不安定なテストを放置しない | https://abseil.io/resources/swe-book （11〜14 章）【記憶】 |
| Conventional Commits 1.0.0 | コミュニティ仕様（採用すれば規範。RFC 2119 の語で書かれる） | `type(scope): description`、破壊的変更は `!` か `BREAKING CHANGE:` | https://www.conventionalcommits.org/en/v1.0.0/ 【記憶】 |
| GitHub Docs（下書き PR） | 製品の仕様 | 下書きは "cannot be merged, and code owners are not automatically requested"。準備ができたら ready for review にする | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests 【確認済】 |
| DORA の能力 | 調査に基づく推奨 | 小さい単位で進める、テスト自動化、変更承認の簡素化（重い承認会議より同僚レビュー） | https://dora.dev/capabilities/ 【記憶】 |
| ISTQB CTFL シラバス v4.0 | 資格のシラバス（推奨、業界の共通語彙） | テストレベル 5 つ。開始条件と終了条件を各レベルで決める（5.1.3）。終了条件の例：網羅率、未解決の欠陥数、計画したテストの実行。アジャイルでは終了条件を完成の定義と呼ぶ。完了時にテスト完了報告（5.3.2） | https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf 【確認済】 |
| ISO/IEC 25010:2023 | 国際規格（品質モデル。用語と観点を定める） | 製品品質の特性 9 つ：機能適合性、性能効率性、互換性、インタラクション能力、信頼性、セキュリティ、保守性、柔軟性、安全性 | https://www.iso.org/standard/78176.html 【確認済：二次資料複数】 |
| ISO/IEC/IEEE 29119（-2 プロセス、-3 文書） | 国際規格（適合を主張するなら規範） | テスト計画、テスト仕様、実行ログ、インシデント報告、完了報告の構成 | https://www.iso.org/standard/79428.html （29119-3:2021）【記憶】 |
| IEEE 829-2008 | 旧規格（29119-3 に置き換え） | テスト要約報告の型（差異、網羅性の評価、結果の要約、判定） | https://standards.ieee.org/ieee/829/3787/ 【記憶】 |
| INVEST | 実務の経験則（推奨）。Bill Wake, 2003 | 独立、交渉可能、価値がある、見積もれる、小さい、テストできる | https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/ 【記憶】 |
| Gherkin | ツールの記法（推奨） | Given／When／Then で受け入れ条件を例として書く | https://cucumber.io/docs/gherkin/reference/ 【記憶】 |
| OWASP ASVS 5.0.0 | コミュニティ標準（採用すれば検証要件）。2025-05-30 公開 | 17 章・約 350 要件・3 レベル。要件ごとに合否と証拠を記録する | https://owasp.org/www-project-application-security-verification-standard/ 【確認済：二次資料複数】 |
| OWASP Code Review Guide v2 | 手引き（推奨） | 入力検証、認証、認可、秘密情報、ログなどの観点別レビュー | https://owasp.org/www-project-code-review-guide/ 【記憶】 |
| SLSA v1.2 ソーストラック | 仕様（レベルを主張するなら規範） | レベル 4：保護ブランチへの変更は "MUST be agreed to by two or more trusted persons"。途中で変えたら最終版も再レビュー | https://slsa.dev/spec/v1.2/source-requirements 【確認済】 |
| IEEE 1012（2016／2024） | 規格。独立性の定義は附属書 C（参考） | 独立した V&V は "technically, managerially, and financially independent" な組織が行う | https://standards.ieee.org/ieee/1012/7324/ 【確認済：2024 年版の定義文と 2016 年版附属書 C の引用】 |
| NIST SP 800-53 Rev.5 AC-5（職務の分離） | 米国連邦の管理策（適用対象には規範） | 1 人で不正や誤りを完結できないよう職務を分ける | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final 【記憶】 |

### 3.2 役割ごとの表（空欄なし）

| 役割 | 成果物 | リーダーが渡す前に確かめること | ワーカーが添える証拠 | 出典 |
|---|---|---|---|---|
| 企画（プロダクトオーナー／PdM） | 要求仕様（PRD）、ユーザーストーリー、受け入れ条件 | ①誰のどの困りごとかが 1 文で言える ②やらないことが書いてある ③各ストーリーが小さく、テストできる ④受け入れ条件が例（Given／When／Then）で書かれ、合否が判定できる ⑤性能・セキュリティなど機能以外の要求を、品質特性の一覧で漏れなく当たった ⑥未決事項と前提が列挙されている | 根拠にした資料の場所、受け入れ条件の一覧、未決事項の一覧、品質特性ごとの「要る／要らない」と理由 | INVEST（推奨）、Gherkin（推奨）、ISO/IEC 25010:2023（観点）、Scrum Guide 2020（プロダクトバックログの責任） |
| 進行（スクラムマスター相当の調整役） | 作業計画、依存関係、進捗台帳、完成の定義 | ①各作業に担当・入力・出力・完成の定義がある ②同じファイルを 2 つの作業が触らない ③完成の定義が作業の前に書かれている ④毎回「終わったか／進んでいるか／堂々巡りでないか」を記録した ⑤止まった作業は計画を作り直した ⑥人の判断が要る点が上がっている | 作業一覧（担当と状態）、依存の図か表、台帳の更新履歴、止まった作業と対処の記録 | Scrum Guide 2020（完成の定義は規範）、Magentic-One の台帳と 5 問（研究）、DORA「小さい単位」（推奨） |
| 設計（アーキテクト） | 設計メモ、インターフェース定義、決定の記録 | ①要求の各項目が設計のどこで満たされるか辿れる ②インターフェースが型と例で書かれ、実装者が質問なしで着手できる ③検討して捨てた案と理由がある ④既存の構成と矛盾しない ⑤変更の影響範囲が書いてある | 要求と設計の対応表、インターフェースの定義ファイル、決定の記録、影響するファイルの一覧 | MetaGPT（構造化文書の引き渡し、研究）、ISO/IEC 25010:2023 保守性（観点）、ISTQB のテストベース（設計はテストの元になる、推奨） |
| 開発 | コード変更、同じ変更に入れたテスト、説明文、下書き PR | ①変更が 1 つのことだけをする。目安は 100 行前後、1000 行は分ける ②関連するテストが同じ変更に入っている ③リーダー自身の環境でビルド・テスト・リンタが通る（報告ではなく再実行） ④説明文が「何を・なぜ」を書き、1 行目が要約になっている ⑤頼んでいない変更が混ざっていない ⑥受け入れ条件の各項目に、対応するテストか確認手順がある | 差分、実行したコマンドとその出力（終了コードつき）、受け入れ条件とテストの対応表、触ったファイルの一覧、できなかったことの申告 | Google Engineering Practices（推奨）、Conventional Commits 1.0.0（採用時は規範）、GitHub Docs の下書き PR（仕様）、Scrum Guide 2020（完成の定義） |
| テスト設計 | テスト計画、テストケース、テストデータ | ①テストがコードではなく仕様（テストベース）から導かれている ②正常系・境界・異常系がある ③各受け入れ条件に 1 つ以上のテストが対応する ④修正前のコードで失敗し、修正後に通ることを確かめた ⑤テストを書いた者が実装者と別である ⑥終了条件（網羅率、残してよい欠陥）が先に決まっている | テストベースの場所、受け入れ条件とテストの対応表、修正前に失敗した実行ログ、終了条件の定義 | ISTQB CTFL v4.0 5.1.3（推奨）、ISO/IEC/IEEE 29119-3（適合時は規範）、AgentCoder（テスト設計者の分離、研究）、Software Engineering at Google（推奨） |
| QA（品質保証） | テスト完了報告、欠陥の一覧、合否の判定 | ①計画したテストが実行されたか、されなかった分に理由があるか ②終了条件を満たすか、満たさない点を誰が受け入れたか ③未解決の欠陥が重さつきで一覧になっている ④機能以外の品質特性を当たった ⑤結果が再現できる（環境、版、手順） ⑥合否の判定と残るリスクが書かれている | 実行ログ、合格・不合格・未実行の件数、欠陥の一覧、環境と版の記録、残るリスクの記述 | ISTQB CTFL v4.0 5.3.2（推奨）、IEEE 829-2008／ISO/IEC/IEEE 29119-3 の完了報告（適合時は規範）、ISO/IEC 25010:2023（観点） |
| レビュー | レビューの所見、承認か差し戻し | ①レビュアーが作者と別である ②設計、機能、複雑さ、テスト、命名、コメント、文書を見た ③全行を見たか、見ていないならどこを見たかが書いてある ④所見ごとに重さ（必須／任意）がある ⑤差し戻し後の修正も見直した ⑥承認の基準は「完璧」ではなく「全体の健全さが確実に上がる」 | 見た範囲の記述、所見の一覧（場所・重さ・理由）、差し戻しと再確認の記録、承認者の名前 | Google Engineering Practices（推奨）、SLSA v1.2 ソース L4（レベル主張時は規範）、NIST SP 800-53 AC-5（適用時は規範） |
| セキュリティ | セキュリティの確認結果 | ①対象のレベルを決め、該当する要件を当たった ②入力検証、認証、認可、秘密情報、ログを見た ③秘密情報が差分に入っていない ④新しい依存の出どころを確かめた ⑤満たさない要件に理由と受け入れた者がある | 要件ごとの合否と証拠、走らせた検査ツールの出力、新しい依存の一覧、除外した要件と理由 | OWASP ASVS 5.0.0（採用時は検証要件）、OWASP Code Review Guide v2（推奨）、SLSA（規範） |
| 統合・リリース | マージ、リリースノート | ①下書きが ready for review に変わり、必要な承認がそろっている ②統合後の主ブランチで全テストが通る ③戻し方が書いてある ④人の承認が要る操作（公開、削除、課金）は人が実行する ⑤変更の記録が規約どおり | CI の結果、承認の記録、戻す手順、リリースノート | GitHub Docs（仕様）、DORA の能力（推奨）、Scrum Guide 2020（完成の定義を満たさないものは出せない、規範） |

---

## 4. Part C 独立した検証の原則と、AI が書いた PR の実測

### 4.1 原則

| 原則 | 中身 | リーダーへの当てはめ（推論） | 出典 |
|---|---|---|---|
| 作者とレビュアーを分ける | 1 人で変更を完結させない。2 人の合意を求める | 書いたワーカーに自分の成果を採点させない。レビューは別のエージェントか、リーダー自身が行う。同じモデルの別セッションは「別人」とは言い切れず、独立性は弱い | SLSA v1.2 ソース L4、NIST SP 800-53 AC-5 |
| 独立性には 3 つの面がある | 技術（開発に関わっていない者、自分で問題を理解し直す）、管理、資金 | レビュアーには結論ではなくコードと仕様を渡す。作者の説明を先に読ませない。使う道具と前提も変える | IEEE 1012 附属書 C |
| 証拠で受け入れる | 報告を信じるのではなく、実行して確かめる | 「テストは通りました」という文を根拠にしない。リーダーが自分で走らせるか、機械が出したログ（終了コードつき）を求める | MAST（検証の抜けは成功した実行にも多い）、METR 2026（テスト通過でも半分はマージされない） |
| 全数か抜き取りか | リスクに応じて検証の強さを変える | 壊れると困る変更（認証、課金、データ削除、公開）は全行。定型の変更は抜き取り。どちらにしたかを記録する | IEEE 1012 の完全性レベル、Google の「見た範囲を書く」、ISTQB のリスクベーステスト |
| 品質ゲートを前に置く | 後の段で見つけるほど高くつく。段ごとに開始条件と終了条件を置く | 計画の段で人が承認してからコードへ進む。前の段の終了条件が次の段の開始条件 | ISTQB CTFL v4.0 2.2／5.1.3、HULA（計画承認 82%、コードの PR 化 25%） |
| 小さく渡す | 小さい変更はレビューが速く、深く、戻しやすい | ワーカーへの依頼を 1 つのことに絞る。大きい差分は受け取らずに分けさせる | Google Small CLs、DORA |
| 完璧ではなく前進 | レビューが詰まると全体が止まる | 必須と任意を分けて差し戻す。任意の指摘で止めない | Google Standard of Code Review |

### 4.2 実測

| 調査 | 対象と方法 | 結果 | 読むときの注意 |
|---|---|---|---|
| METR 無作為化比較試験（Becker ら, 2025-07, arXiv:2507.09089） https://arxiv.org/abs/2507.09089 【確認済】 | 熟練の OSS 開発者 16 人、246 課題。課題ごとに AI 使用の可否を無作為に割り当て | AI ありで所要時間が 19% 増。本人の予想は 24% 減、事後の実感も 20% 減 | 2025 年前半の道具。2026-02 の続報では中心推定が逆（短縮）に振れたが、AI なしを嫌って辞退する参加者が増え、METR 自身が弱い証拠とする |
| METR「SWE-bench を通る PR の多くはマージされない」（2026-03-10） https://metr.org/ 【確認済：二次資料複数、原典 URL は要確認】 | scikit-learn、Sphinx、pytest の保守者 4 人が、自動採点を通った AI の PR 296 件をレビュー | 保守者の採用率は自動採点より約 24 ポイント低い。おおよそ半分はマージされない。理由はコード品質、テストにない境界、規約 | 1 回きりの提出で、レビューを受けて直す機会がない設定 |
| AIDev データセット（Li, Zhang, Hassan, 2025, arXiv:2507.15003） https://arxiv.org/abs/2507.15003 【確認済：二次資料】 | 5 種のエージェントが作った PR 456,535 件、61,453 リポジトリ | エージェントは速く大量に出すが、採用率は人より低い傾向 | エージェントや時期で差が大きい。後続版は 768 万件まで拡大 |
| Watanabe ら「On the Use of Agentic Coding」（2025-09, arXiv:2509.14745） https://arxiv.org/abs/2509.14745 【確認済】 | Claude Code を使った PR 567 件、157 プロジェクト | 採用率 83.8%（人は 91.0%）。マージされたうち 54.9% は修正なし、残り 45.1% は人の手直しあり | 公開直後の時期で、試しに使った PR を含む。件数が少ない |
| 課題別の比較（2026-02, arXiv:2602.08915） https://arxiv.org/abs/2602.08915 【確認済：要旨のみ】 | AIDev の 7,156 件 | 同じ 11 週間で Codex 79.9%、Cursor 74.4%、Claude Code 72.6%、Devin と Copilot 68.0% | 課題の種類で採用率が変わる |
| Faros AI「AI Productivity Paradox」（2025-07） https://www.faros.ai/ai-productivity-paradox 【確認済：報告書 PDF の本文】 | 開発者 1 万人超、1,255 チームの計測データ | AI をよく使うチームは、完了タスク +21%、マージした PR +98%、レビュー時間 +91%、PR の大きさ +154% | ベンダーの調査。相関であり因果ではない。組織全体の指標は改善せず |
| DORA 2024／2025 https://dora.dev/research/ 【確認済：二次資料複数】 | 年次調査（2024 は約 3.9 万人のうち AI 設問約 3,000 人、2025 は約 5,000 人） | 2024：AI 利用が 25% 増えると、スループット −1.5%、安定性 −7.2%。2025：スループットは正に転じたが、不安定さは残る。AI は "an amplifier" | 自己申告の調査。相関 |
| GitClear 2025（2025-02） https://www.gitclear.com/ai_assistant_code_quality_2025_research 【確認済】 | 2020〜2024 年の変更行 2.11 億行 | リファクタリングにあたる行が 25%→10% 未満。コピー＆ペーストが 8.3%→12.3%。重複ブロックが急増 | ベンダーの調査。AI が原因とは特定していない（時期の一致） |
| Google／Microsoft の社内研究 | AI によるレビュー支援や指摘の自動修正の報告がある | 今回は一次資料を確認していない | 【未確認】 |

### 4.3 Part C から読み取れること

- **速く書ける分、レビューが詰まる**。PR の数と大きさが増え、レビュー時間が倍近くになる（Faros）。リーダーが全部を自分で読む設計は、並列数を増やすと破綻する。
- **テストが通ることは、受け入れてよいことを意味しない**（METR 2026、MAST）。品質、規約、テストにない境界は別に見る必要がある。
- **本人の実感は当てにならない**（METR 2025）。ワーカーの「できました」も、リーダーの「速くなった気がする」も、計測で置き換える。
- **人の手直しは半分近くで要る**（Watanabe ら：マージされた PR の 45.1%）。差し戻しを前提に、1 回で受け取らない流れを組む。

---

## 5. 推奨と根拠

| # | 推奨 | 根拠 | 確からしさ |
|---|---|---|---|
| 1 | 役割は肩書きではなく、「誰が何を確かめるか」で切る。最小構成は 企画（仕様）／実装／検証（テスト設計を実装から分ける）／レビュー | AgentCoder（テスト設計の分離で正確さ向上）、MAST（検証の抜け）、SLSA（作者と別の者の合意） | 中。役割名そのものの効果は ChatDev の実験のみ |
| 2 | 境界を越えるのはチャットではなくファイル。仕様、計画、受け入れ条件、実行ログをファイルで渡す | MetaGPT、Magentic-One の台帳（外すと 31% 低下）、Anthropic の「目的・出力形式・境界」 | 中〜高 |
| 3 | 完成の定義を、作業を始める前に役割ごとに書く。3.2 の表をひな形にする | Scrum Guide 2020（規範）、ISTQB の終了条件 | 高（人の標準として）。AI への適用は推論 |
| 4 | リーダーは報告を読むのではなく、自分で走らせる。ワーカーには機械が出したログを添えさせる | MAST、METR 2026、MetaGPT と AgentCoder の実行フィードバック | 高 |
| 5 | 依頼は 1 つのことに絞り、差分は 100 行前後を目安にする。大きければ受け取らずに分けさせる | Google Small CLs、Faros（PR の大きさ +154% とレビュー時間 +91%）、DORA | 中〜高 |
| 6 | レビュアーには作者の結論を渡さず、コードと仕様だけを渡す。可能なら別のモデルか人にする | IEEE 1012 の技術的独立性、SLSA の 2 者レビュー | 中。同一モデルの別セッションがどこまで独立かは未確定 |
| 7 | 計画の承認とマージの 2 か所に、人の関門を置く | HULA（計画 82% 承認、コードの PR 化 25%）、SLSA、キットの原則（外向きの行為は毎回確認） | 中〜高 |
| 8 | 検証の強さをリスクで変え、全数か抜き取りかを記録する | IEEE 1012 の完全性レベル、Google「見た範囲を書く」 | 中 |
| 9 | 指揮役は毎回「終わったか／進んでいるか／堂々巡りでないか」を台帳に書き、止まったら計画を作り直す | Magentic-One | 中（汎用課題での結果） |
| 10 | 階層は 2 段まで（リーダー → ワーカー）から始める。段を増やすのは、費用を測ってから | Anthropic（約 15 倍のトークン、依存の多い作業は不向き）、MapCoder の費用、階層を深くした効果の一次研究がない | 低〜中（証拠の不在に基づく慎重論） |

---

## 6. 未確定・要確認

1. **役割別の階層チームが、現行の最上位モデルの単独エージェントより良いか**を、実リポジトリの課題で公平に比べた一次研究は見つからなかった。MetaGPT や ChatDev の評価は 2023 年のモデルと自作ベンチマーク。【未確認】
2. **「メンバーの成果を確かめてから渡すリーダー」を持つ構成そのもの**を切り分けた実験は、Magentic-One の台帳の実験と CrewAI の文書の記述しかない。CrewAI の管理役の検証に効果の数値はない。【未確認】
3. **MAST の枠組み別の失敗率**は、二次資料で数値が食い違う（ChatDev 41.4% とするものと 67% とするもの）。原典の図で要確認。分類別の割合も版で違う。【未確認】
4. **MetaGPT の総トークン量**（1 課題あたり約 3.1 万）と ChatDev との比は二次資料のみ。【未確認】
5. **METR 2026-03 の研究ノートの原典 URL** と、正規化の方法。二次資料は一致しているが原典を直接は読んでいない。【未確認】
6. **METR 2026-02 の続報**の数値（−18%、信頼区間 −38%〜+9%）は二次資料 1 件のみ。【未確認】
7. **Google と Microsoft の、AI が書いた PR のレビュー負荷に関する社内研究**は今回確認できていない。【未確認】
8. **AWS Agent Squad** の現行の構成は本文未確認。【未確認】
9. **Google ADK の順次・並列・ループの各エージェントが非推奨になったか**は二次資料 1 件のみ。【未確認】
10. **【記憶】とした出典**（AutoGen の会議、CAMEL、SWE-agent、Conventional Commits、DORA の能力、Software Engineering at Google、INVEST、Gherkin、ISO/IEC/IEEE 29119-3、IEEE 829、NIST SP 800-53 AC-5、Google の説明文の指針、OWASP Code Review Guide）は、スライドに引用する前に本文を取り直す。
11. **人の標準を AI ワーカーに当てはめる妥当性**は本ノートの推論。特に「同じモデルの別セッションは独立したレビュアーか」は 04 番ノート（複数モデル）と突き合わせる。
12. **ISO/IEC 25010:2023 と IEEE 1012-2024 の本文**は有償で、二次資料と抜粋で確認した。

---

## 7. 結論（スライドに書くこと）

1. **役割で分ける意味は、名前ではなく「確かめる人を別にする」ことにある。** 研究で効果がはっきりしているのは、テストを書く役を実装から分けること、実行して確かめる輪を回すこと、指揮役が進み具合を台帳で問うこと。
2. **境界を越えるのはファイル。** 仕様、計画、受け入れ条件、実行ログ。会話で渡すと誤りが次へ伝わる。
3. **完成の定義を、始める前に役割ごとに書く。** 企画は「合否が判定できる受け入れ条件」、開発は「小さい差分と同梱のテストと、リーダーの手元で通る実行結果」、テストは「仕様から導き、修正前に失敗することを確かめたテスト」、QA は「実行した・しなかった・残るリスク」、レビューは「作者と別の者が、見た範囲を明記して」。
4. **リーダーは報告を読まず、自分で走らせる。** テストが通った PR でも、保守者は半分ほどをマージしない（METR 2026）。検証役を置いても、検証が浅ければ抜ける（MAST）。
5. **速く書けるほど、レビューが詰まる。** PR は倍、レビュー時間もほぼ倍（Faros）。依頼を小さくし、リスクで検証の強さを変え、どこまで見たかを記録する。
6. **人の関門は 2 か所。** 計画の承認とマージ。計画で止めるのがいちばん安い（HULA：計画は 82% が通り、コードは 4 分の 1 しか PR にならない）。
7. **階層は 2 段から。** マルチエージェントはトークンを十数倍使う。段を増やした効果を公平に測った研究はまだない。
8. **断り書き：** 受け入れ条件の表は人の職業上の標準から組み立てたもので、AI ワーカーへの適用は推論である。

---

## 8. 出典

### 論文
- Hong et al., "MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework", ICLR 2024. https://arxiv.org/abs/2308.00352
- Qian et al., "ChatDev: Communicative Agents for Software Development", ACL 2024. https://aclanthology.org/2024.acl-long.810/ （arXiv:2307.07924）
- Chen et al., "AgentVerse: Facilitating Multi-Agent Collaboration and Exploring Emergent Behaviors", ICLR 2024. https://arxiv.org/abs/2308.10848
- Wu et al., "AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation", 2023. https://arxiv.org/abs/2308.08155
- Li et al., "CAMEL: Communicative Agents for 'Mind' Exploration of Large Language Model Society", NeurIPS 2023. https://arxiv.org/abs/2303.17760
- Fourney et al., "Magentic-One: A Generalist Multi-Agent System for Solving Complex Tasks", 2024. https://arxiv.org/abs/2411.04468
- Takerngsaksiri et al., "Human-In-the-Loop Software Development Agents", ICSE 2025 SEIP. https://arxiv.org/abs/2411.12924 ／ Atlassian の解説 https://www.atlassian.com/blog/atlassian-engineering/hula-blog-autodev-paper-human-in-the-loop-software-development-agents
- Islam et al., "MapCoder: Multi-Agent Code Generation for Competitive Problem Solving", ACL 2024. https://arxiv.org/abs/2405.11403 ／ 費用の計測は "MapCoder-Lite" https://arxiv.org/abs/2509.17489
- Huang et al., "AgentCoder: Multi-Agent-based Code Generation with Iterative Testing and Optimisation", 2023. https://arxiv.org/abs/2312.13010
- Yang et al., "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering", NeurIPS 2024. https://arxiv.org/abs/2405.15793
- Wang et al., "OpenHands: An Open Platform for AI Software Developers as Generalist Agents", ICLR 2025. https://arxiv.org/abs/2407.16741
- Cemri et al., "Why Do Multi-Agent LLM Systems Fail?", 2025. https://arxiv.org/abs/2503.13657
- He, Treude, Lo, "LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision, and the Road Ahead", ACM TOSEM 34(5), 2025. https://doi.org/10.1145/3712003 （arXiv:2404.04834）

### フレームワークの文書
- CrewAI Hierarchical Process. https://docs.crewai.com/en/learn/hierarchical-process ／ Processes https://docs.crewai.com/en/concepts/processes ／ Tasks（ガードレール） https://docs.crewai.com/en/concepts/tasks
- LangGraph Supervisor. https://github.com/langchain-ai/langgraph-supervisor-py
- OpenAI Agents SDK, Agent orchestration. https://openai.github.io/openai-agents-python/multi_agent/ ／ Handoffs https://openai.github.io/openai-agents-python/handoffs/
- Google ADK, Multi-agent systems. https://google.github.io/adk-docs/agents/multi-agents/ ／ Developer's guide to multi-agent patterns in ADK https://developers.googleblog.com/developers-guide-to-multi-agent-patterns-in-adk
- Amazon Bedrock, Create multi-agent collaboration. https://docs.aws.amazon.com/bedrock/latest/userguide/create-multi-agent-collaboration.html ／ AWS News Blog https://aws.amazon.com/blogs/aws/introducing-multi-agent-collaboration-capability-for-amazon-bedrock
- AWS Agent Squad. https://github.com/awslabs/agent-squad
- Anthropic, "How we built our multi-agent research system", 2025-06-13. https://www.anthropic.com/research/multi-agent-research-system

### 職業上の標準
- Scrum Guide 2020. https://scrumguides.org/scrum-guide.html
- Google Engineering Practices. https://google.github.io/eng-practices/ （review/reviewer/standard.html、review/reviewer/looking-for.html、review/developer/small-cls.html、review/developer/cl-descriptions.html）
- Software Engineering at Google. https://abseil.io/resources/swe-book
- Conventional Commits 1.0.0. https://www.conventionalcommits.org/en/v1.0.0/
- GitHub Docs, About pull requests（Draft pull requests）. https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
- DORA Capabilities. https://dora.dev/capabilities/
- ISTQB CTFL Syllabus v4.0.1. https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- ISO/IEC 25010:2023. https://www.iso.org/standard/78176.html
- ISO/IEC/IEEE 29119-3:2021. https://www.iso.org/standard/79428.html
- IEEE 829-2008. https://standards.ieee.org/ieee/829/3787/
- IEEE 1012-2016／2024. https://standards.ieee.org/ieee/1012/7324/ ／ 附属書 C の引用を含む資料 https://ieeeusa.org/assets/public-policy/committees/aipc/How-Should-We-Regulate-AI.pdf
- Bill Wake, "INVEST in Good Stories, and SMART Tasks", 2003. https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/
- Gherkin Reference. https://cucumber.io/docs/gherkin/reference/
- OWASP ASVS 5.0.0. https://owasp.org/www-project-application-security-verification-standard/
- OWASP Code Review Guide. https://owasp.org/www-project-code-review-guide/
- SLSA v1.2 Source requirements. https://slsa.dev/spec/v1.2/source-requirements
- NIST SP 800-53 Rev.5. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

### 実測
- Becker et al., "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", METR, 2025. https://arxiv.org/abs/2507.09089
- METR, "Many SWE-bench-Passing PRs Would Not Be Merged into Main", 2026-03-10. https://metr.org/ （原典の個別 URL は要確認）
- Li, Zhang, Hassan, "The Rise of AI Teammates in Software Engineering (SE) 3.0"（AIDev）, 2025. https://arxiv.org/abs/2507.15003 ／ データ https://huggingface.co/datasets/hao-li/AIDev
- Watanabe et al., "On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub", 2025. https://arxiv.org/abs/2509.14745
- "Comparing AI Coding Agents: A Task-Stratified Analysis of Pull Request Acceptance", 2026. https://arxiv.org/abs/2602.08915
- Faros AI, "The AI Productivity Paradox", 2025-07. https://www.faros.ai/ai-productivity-paradox
- DORA, Accelerate State of DevOps 2024／State of AI-assisted Software Development 2025. https://dora.dev/research/
- GitClear, "AI Copilot Code Quality: 2025 Data Suggests 4x Growth in Code Clones", 2025-02. https://www.gitclear.com/ai_assistant_code_quality_2025_research
