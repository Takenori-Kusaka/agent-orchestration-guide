# 04 マルチモデル戦略と CLI の組み合わせ

調査日: 2026-12-03。出典の引用は各 15 語以内にとどめ、ほかは言い換えている。

確からしさの印:

- **[論文]** 査読つき、または arXiv の対照実験
- **[公式]** ベンダーの公式ドキュメント・公式ブログ（自社評価を含む）
- **[逸話]** 個人・企業ブログ。n=1 で対照なしが大半

確認の経路:

- Part A の論文は、arXiv の要旨ページか本文を今回開いて数値を確かめた。著者名の一部は記憶によるため、該当箇所に「要確認」と書いた。
- Part B は調査用サブエージェントが公式ページを要約経由で読んだ結果が中心。Codex の MCP サーバー削除、Cursor の各ページ、Gemini CLI の告知、Copilot のエージェント置き場所、Claude Code の `opusplan` と AGENTS.md は私が直接ページを開いて確かめた。
- Part C は一次ページを開いて確認したもの。開けなかったものは「未確認」と書いた。

---

## 1. 問い

1. ワーカーをリーダー／レビュアーと別のモデル・別ベンダーにすると、品質は上がるのか。
2. 「計画は強いモデル、実行は安いモデル」は、どの程度の効果が測られているのか。
3. 他のエージェントからヘッドレスで呼ぶワーカーとして、各 CLI は何が違うのか。
4. 実際に別ベンダーの CLI を下請けにした人は、何を得て何に困ったのか。

先に答えを書く。

- **生成の多様性**（違うモデルに同じ問題を解かせて混ぜる）は、証拠が割れている。質の低いモデルを混ぜると下がる。
- **レビューを別系統にする**根拠は、仕組みの研究（自己選好・類似モデルびいき）としては強い。ただしソフトウェア開発での直接の対照実験は 1 本だけで、その結果は「向きによって悪化する」。
- **強い計画役と安い実行役**は、ベンダー自身のベンチマークで小〜中の改善が出ている。独立した追試は少ない。
- CLI の差は、権限の既定値・出力形式・課金の 3 点に集中する。半年で手順が変わるほど動きが速い。

---

## 2. Part A 証拠

### 2.1 証拠の表

| # | 主張の軸 | 文献 | 何を測ったか・ベンチマーク | 効果の大きさ | 限界 |
|---|---|---|---|---|---|
| A1 | 異種モデルの混合は効く | **[論文]** Wang, Wang, Athiwaratkun, Zhang, Zou「Mixture-of-Agents Enhances Large Language Model Capabilities」2024、arXiv:2406.04692、ICLR 2025 | 複数 LLM の出力を層状に集約。AlpacaEval 2.0、MT-Bench、FLASK | オープンモデルだけの MoA が AlpacaEval 2.0 で 65.1%、GPT-4o は 57.5% | 評価は LLM 判定の選好ベンチが中心。コードやエージェント作業ではない。呼び出し回数が多い |
| A2 | 混ぜるより最良モデルの反復がよい（否定側） | **[論文]** Li, Lin, Xia, Jin「Rethinking Mixture-of-Agents: Is Mixing Different Large Language Models Beneficial?」2025、arXiv:2502.00674、TMLR 2025（会議名は二次情報） | 最良の 1 モデルを複数回サンプルして集約する Self-MoA と、異種混合 MoA の比較。AlpacaEval 2.0、MMLU、CRUX（コード推論）、MATH | Self-MoA が AlpacaEval 2.0 で +6.6 ポイント、MMLU・CRUX・MATH の平均で +3.8 ポイント | 混合が有利になる条件も著者自身が挙げている（各モデルの質が近く得意が違う場合）。単発の問題解答であり、リポジトリ作業ではない |
| A3 | 異種モデルの討論は効く | **[論文]** Chen, Saha, Bansal「ReConcile: Round-Table Conference Improves Reasoning via Consensus among Diverse LLMs」2023、arXiv:2309.13007、ACL 2024 | 異なる LLM の円卓討論と確信度つき投票。推論系 7 ベンチ | 既存の単体・複数エージェント手法を最大 11.4% 上回る。アブレーションで多様性が効くと報告 | 2023 年世代のモデル。推論 QA であり、コードではない |
| A4 | 討論は害にもなる（否定側） | **[論文]**「Talk Isn't Always Cheap: Understanding Failure Modes in Multi-Agent Debate」2025、arXiv:2509.05396（著者は Wynn, Satija, Hadfield と記憶、要確認） | 能力の違うモデルを混ぜた討論の推移 | 強いモデルが多数派でも、回を重ねると正答率が下がる場合がある。正答から誤答へ乗り換える動きを確認 | QA タスク。討論の作法を工夫しない素朴な設定 |
| A5 | 交流が多様性を消す（条件つき） | **[論文]**「The Interaction Tax: When Communication Erases Diversity in Multi-Agent Teams」2026-08、arXiv:2608.23541（著者と会議名は二次情報で Ann, Liu, Tan／ICML 2026、要確認） | Claude・GPT-4o・Gemini を使い、検証器つき最適化 11 題を同一予算で比較 | 互いの完成解を読ませると 1 巡で案が収束する。独立に作って決定的な検証器で選ぶほうがよい。3 系統とも「自分が最良になる題」を持つ | 最適化課題であり、検証器が決定的に点を返す前提。ソフトウェア開発そのものではない |
| A6 | LLM は自分の出力をひいきする | **[論文]** Panickssery, Bowman, Feng「LLM Evaluators Recognize and Favor Their Own Generations」2024、arXiv:2404.13076、NeurIPS 2024 | GPT-4・Llama 2 などの自己認識と自己選好。要約タスク | 自己認識の強さと自己選好の強さに線形の相関。ラベル入れ替え実験で因果を示唆 | 要約タスク。コードレビューではない |
| A7 | 自己選好は「慣れ」の問題 | **[論文]** Wataoka, Takahashi, Ri「Self-Preference Bias in LLM-as-a-Judge」2024、arXiv:2410.21819 | 自己選好の定量指標と、パープレキシティとの関係 | 自作かどうかによらず、パープレキシティの低い文を人より高く評価 | 対話評価。同系統モデルの出力も「慣れた文」になりうる、という含意は推論 |
| A8 | 自己選好は正当な場合も多い（反論） | **[論文]** Chen ら「Do LLM Evaluators Prefer Themselves for a Reason?」2025、arXiv:2504.03846 | 数学・事実・コード（MBPP+）で、正解のある自己選好を分解 | 強いモデルの自己選好の多くは実際の質の高さで説明できる。正しいコードを書けるモデルほど他者のバグも見つける | それでも、自分が誤っているときに自分を選ぶ「有害な自己選好」は残る |
| A9 | 似たモデルをひいきし、誤りも似てくる | **[論文]** Goel ら「Great Models Think Alike and this Undermines AI Oversight」2025、arXiv:2502.04313、ICML 2025 | 誤りの重なりで類似度を測る指標 CAPA。LLM 判定の点数との関係 | 判定役は自分に似たモデルを高く採点。能力が上がるほど誤りが似る傾向 | 選択式問題が中心 |
| A10 | ベンダーが違っても誤りは相関する | **[論文]** Kim, Garg, Peng, Garg「Correlated Errors in Large Language Models」2025、arXiv:2506.07962、ICML 2025 | 350 超の LLM。リーダーボード 2 種と履歴書選考 | 両方誤ったとき同じ誤答を選ぶ率が HELM で約 60%（偶然なら約 33%）。同じ提供元・同じ系統はより相関。高精度モデル同士は提供元が違っても相関が高い | 選択式問題。コードの欠陥の見落としが同じ程度に相関するかは未測定 |
| A11 | 推論役と編集役を分けると上がる | **[公式]** Paul Gauthier「Separating code reasoning and editing」aider.chat、2024-09-26 | Aider の code editing ベンチで Architect と Editor の組を比較 | o1-preview＋o1-mini または DeepSeek で 85.0%。o1-preview 単独は 79.7%。Sonnet 同士でも 80.5% | 開発元の自社ベンチ。査読なし。2024 年のモデル。同じモデル同士でも上がるので、効いているのは「役の分離」であり「異種」ではない可能性 |
| A12 | 安い実行役が強い助言役に相談する | **[公式]** Anthropic「The advisor strategy」2026-04-09 | Sonnet 4.6 実行＋Opus 4.6 助言。SWE-bench Multilingual（300 題・5 試行）、BrowseComp | SWE-bench Multilingual で +2.7 ポイント、1 タスクあたりコスト −11.9%。Haiku＋Opus 助言は BrowseComp で 19.7%→41.2% | ベンダー自身の評価。同一ベンダー内の組み合わせ。単独側と助言つき側で思考設定が違う。**[逸話]** 第三者のタスク分解ベンチでは、助言つきが高くつくだけで質は同じという報告あり |
| A13 | 計画は Opus、実行は Sonnet | **[公式]** Claude Code「Model configuration」`opusplan` | 機能の説明（plan mode で Opus、実行で Sonnet） | 数値なし | 効果の測定は公式ページにない |
| A14 | 安いモデルから順に試す | **[論文]** Chen, Zaharia, Zou「FrugalGPT」2023、arXiv:2305.05176 | LLM カスケード。分類・QA データセット | GPT-4 と同等の成績で最大 98% のコスト削減、同コストで精度 +4% | 単発の問い合わせ。長いエージェント作業では、安いモデルの失敗が後工程に残る |
| A15 | 問い合わせごとに振り分ける | **[論文]** Ong ら「RouteLLM: Learning to Route LLMs with Preference Data」2024、arXiv:2406.18665、ICLR 2025（会議名は二次情報） | 強弱 2 モデルのルーター。MT Bench ほか | 品質を保ったままコストを 2 倍超削減できる場合がある | ルーターの学習データが要る。チャット応答が対象 |
| A16 | SWE エージェントは解ける問題が違う | **[論文]** Zhang, Yao ら（Salesforce／CMU）「Diversity Empowers Intelligence」2024、arXiv:2408.07060 | SWE-bench Lite。複数エージェントの候補パッチを LLM 委員会が選ぶ | 平均 26.6% の集団が、完全な選択役がいれば 54.3% を解ける。実際の DEI は 27.3%→34.3% | 多様性の源はモデルよりエージェントの作り。同じエージェントの複数回実行でも改善。選択役の精度が上限を決める |
| A17 | 上位提出は複数モデルを使う | **[論文]**「Dissecting the SWE-Bench Leaderboards」2025、arXiv:2506.17208 | リーダーボード提出物の構成の調査 | Devlo は Claude 3.7 Sonnet・o3・Gemini 2.5 Pro の 3 つで候補を作り 70.2%（Verified） | 記述的な調査。多様性が原因だとは示していない |
| A18 | 別モデルのコードレビュー（直接の対照実験） | **[論文]** Xiang ら「Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?」2026-07-22、arXiv:2607.21656 | LiveCodeBench の中〜難 116 題、6 条件。レビュー役はテストを実行できない | Claude が Codex の下書きを見ると 71.6%→89.7%。Codex の自己レビューでも 84.5%。逆向きは 91.4%→82.8% に悪化。Claude の自己レビューは変化なし | 特定のモデル版。競技プログラミング型の題。実リポジトリではない。査読状況は未確認 |

### 2.2 読み方

**1. 「違うモデルを混ぜれば上がる」は言えない。**
A1 は上がると言い、A2 は同じ土俵で否定した。A2 の説明は、混ぜると平均の質が下がり、その損が多様性の得を上回る、というもの。A16 も、同じエージェントを複数回流すだけで改善が出ている。生成側の多様性は「質の近いモデル同士で、得意が違うとき」に限って意味がある。

**2. レビューを別系統にする理由は、仕組みとしては成り立つ。ただし独立性は部分的。**
A6・A7・A9 は、判定役が自分や似たモデルの出力を甘く見ることを示す。一方で A10 は、ベンダーが違っても誤りが偶然の倍近く重なることを示す。別ベンダーのレビュアーは「同じ見落としを減らす」ものであり、「独立した検査」ではない。A8 は、強いモデルの自己評価の多くは正当だとも言っている。

**3. 向きが効く。弱いレビュアーは害になる。**
ソフトウェアで直接測った A18 では、強い側が弱い側の下書きを見ると大きく上がり、逆は下がった。同じモデルの自己レビューでも弱い側は上がっている。つまり効いたのは主に「レビューという工程」と「レビュアーの強さ」であり、「別ベンダーであること」単独の効果は、この実験からは切り分けられない。

**4. 互いの答えを見せ合うと多様性は消える。**
A4・A5 は、討論や相互参照で誤答へ収束することを示す。別モデルを使うなら、互いの出力を見せずに独立に作らせ、テストなどの決定的な検査で選ぶ。

**5. 強い計画役＋安い実行役は、小〜中の効果が自社評価で出ている。**
A11 は約 5 ポイント、A12 は 2.7 ポイントとコスト 1 割減。どちらも開発元の評価で、同一ベンダー内でも成り立つ。A14・A15 のコスト削減幅（最大 98%）は単発の問い合わせの話で、長いコーディング作業にそのまま当てはめられない。

### 2.3 証拠がない、または弱いところ

- 実リポジトリの複数ファイル変更で「別ベンダーのレビュアー」と「同一ベンダーの別セッションのレビュアー」を比べた対照実験は見つからなかった。
- リーダーとワーカーを別ベンダーにしたときの、指示の伝わりにくさ（プロンプトの癖の違い）を測った研究は見つからなかった。
- A18 は 1 本だけで、モデル版が変われば向きが逆転しうる。

---

## 3. Part B ワーカー CLI の比較（他のエージェントからヘッドレスで呼ぶ場合）

公式ドキュメントのみ。アクセス日はすべて 2026-12-03。ページ自身の更新日が出ているものは出典欄に書いた。「未確認」には理由を添えた。

### 3.1 起動・役割・モデル・再開・権限

| CLI | 非対話コマンド | 役割定義の仕組み | モデル固定 | セッション再開 | 権限・サンドボックス |
|---|---|---|---|---|---|
| Kiro CLI | `kiro-cli chat --no-interactive "<prompt>"`。stdin 可 | カスタムエージェント。`.kiro/agents/` と `~/.kiro/agents/`（JSON か frontmatter つき Markdown）。`--agent <name>` | `--model <id>`、エージェント定義の `model` | `--resume`、`--resume-id <ID>`。ヘッドレスのフラグ表にあり | `--trust-all-tools`、`--trust-tools=<ids>`、`--sandbox`。未承認のツールは非対話では拒否 |
| Codex CLI | `codex exec "<prompt>"`。`codex exec -` で stdin。Git 外は `--skip-git-repo-check` | カスタムエージェント（TOML）。`.codex/agents/` と `~/.codex/agents/`。`--profile` もある | `--model` / `-m`、エージェント TOML の `model` | `codex exec resume --last` または `<SESSION_ID>`。ヘッドレス可 | `--sandbox read-only\|workspace-write\|danger-full-access`（exec の既定は read-only）、`--ask-for-approval`、`--yolo`。`--full-auto` は廃止 |
| Gemini CLI | `gemini -p "<prompt>"`。非 TTY でもヘッドレス | サブエージェント。`.gemini/agents/*.md` と `~/.gemini/agents/*.md` | `--model` / `-m`、サブエージェントの `model` | `--resume [latest\|番号\|UUID]`。ヘッドレスでの動作は未確認（ヘッドレスのページに記載なし） | `--approval-mode default\|auto_edit\|yolo\|plan`、`--allowed-tools`、`--sandbox` |
| GitHub Copilot CLI | `copilot -p "<prompt>"`。stdin 可 | カスタムエージェント（`.agent.md`）。`.github/agents/`、`~/.copilot/agents/`、`.claude/agents/` も読む。`--agent=<id>` | `--model=<MODEL>`、エージェントの `model` | `--continue`、`--resume=<SESSION-ID>`。`-p` との併用は未確認（明示の記載を確認できず） | `--allow-tool`、`--deny-tool`、`--allow-all-tools`、`--allow-all`（別名 `--yolo`）、`--no-ask-user`。サンドボックスの CLI フラグは未確認（`/sandbox` コマンドのみ確認） |
| OpenCode | `opencode run "<prompt>"` | エージェント。`.opencode/agents/<name>.md`、`~/.config/opencode/agents/`。`mode: primary\|subagent\|all`。`--agent <name>` | `--model provider/model`、エージェントの `model` | `--continue`、`--session <id>`。`run` の例にあり | `--auto`（拒否されていない権限を自動承認）。`permissions` で allow／ask／deny。サンドボックスは未確認（該当ページ未読） |
| Qwen Code | `qwen -p "<prompt>"`。stdin 可 | サブエージェント。`.qwen/agents/`、`~/.qwen/agents/` | `--model` / `-m`、`model.name`、サブエージェントの `model` | `--continue`、`--resume [sessionId]`。ヘッドレスのページにあり | `--approval-mode plan\|default\|auto-edit\|auto\|yolo`、`--allowed-tools`、`--sandbox` |
| Aider | `aider --message "<指示>" <files>`、`--message-file` | 未確認（公式オプション一覧にエージェント定義の機能がない。あるのは `--architect` と編集形式の切り替え） | `--model`、`--editor-model`、`AIDER_MODEL` | `--restore-chat-history`。ヘッドレスの再開として使えるかは未確認（記載なし） | `--yes`、`--yes-always`、`--dry-run`、`--no-auto-commits`。サンドボックスのオプションは一覧にない |
| Cursor CLI | `agent -p "<prompt>"`（`--print`）。非 TTY でも print 扱い | サブエージェント機能はドキュメントの目次にある。定義ファイルの置き場所は未確認（該当ページ未読） | `--model`、`--list-models` | 未確認（今回読めたパラメータ表の範囲に再開フラグが出なかった。検索の抜粋では `--resume [chatId]`、`--continue`） | 承認が要る操作は `--force`（別名 `--yolo`）なしだと拒否。`--sandbox enabled\|disabled`、`--trust`、`--approve-mcps`、`--mode plan\|ask` |
| Amp | `amp -x "<prompt>"`（`--execute`）。stdout をリダイレクトすると自動で execute | 未確認（サブエージェントのページ未読） | 未確認（モデル固定フラグを確認できず。`--fast` のみ確認） | 未確認（execute モードでのスレッド継続の記載なし） | 承認が要ると終了コード 1 で終わる。`amp.dangerouslyAllowAll`（設定）、`amp.mcpPermissions`、`amp.tools.disable` |
| Claude Code（基準） | `claude -p "<prompt>"`。スクリプト用途は `--bare` 推奨 | サブエージェント。`.claude/agents/`、`~/.claude/agents/`。`--agents <JSON>`、`--agent <name>` | `--model <別名\|正式名>`。`opusplan` で計画と実行を分けられる | `--continue`、`--resume <session_id>`。`-p` と併用可 | `--allowedTools`、`--permission-mode`、`--dangerously-skip-permissions`。サンドボックス関連フラグは未確認（今回未読） |

### 3.2 出力・課金・指示ファイル・MCP

| CLI | 出力形式 | 課金と無料枠 | 指示ファイル | MCP |
|---|---|---|---|---|
| Kiro CLI | 既定はテキスト。`--output-format stream-json`（V2／V3 が必要） | クレジット制のサブスクリプション。Free は月 50 クレジット、Pro は月 $20 で 1,000。ヘッドレス用の `KIRO_API_KEY` は有料プラン限定 | `AGENTS.md`、`.kiro/steering/*.md` | クライアント（`kiro-cli mcp`、エージェントの `mcpServers`）。サーバーとしての動作は未確認（記載なし）。ACP は `kiro-cli acp` |
| Codex CLI | `--json`（JSONL）、`-o` で最終メッセージをファイルへ、`--output-schema` | ChatGPT プランの枠、または API キー（`CODEX_API_KEY`）。Free・Go での CLI 利用は未確認（料金表に CLI の明記なし） | `AGENTS.override.md`、`AGENTS.md`、設定で追加名 | クライアント（`codex mcp`）。**`codex mcp-server` は削除済み**。代替の app server は独自 JSON-RPC で実験的 |
| Gemini CLI | `--output-format text\|json\|stream-json` | 料金ページは Google ログインで 1 日 1,000 回、無償 API キーで 1 日 250 回と書く。一方で同じサイトの告知は、無償枠と Google One の利用者は 2026-06-18 に Antigravity CLI へ置き換えられたと言う。無料枠の現況は未確認（ページ内で矛盾） | 既定は `GEMINI.md`。`context.fileName` に `AGENTS.md` を足せる | クライアント（`mcpServers`、`gemini mcp add`）。サーバーとしての動作は未確認（記載なし） |
| GitHub Copilot CLI | `--output-format=text\|json`（JSONL） | Copilot のサブスクリプション。プラン表では Free を含む全プランに CLI。課金単位は「GitHub AI Credits」と premium request の記述が混在 | `AGENTS.md`、`CLAUDE.md`、`GEMINI.md`、`.github/copilot-instructions.md`、`.github/instructions/**` | クライアント（`copilot mcp`、`~/.copilot/mcp-config.json`）。サーバーとしての動作は未確認（記載なし）。ACP は `--acp` |
| OpenCode | `--format json`（改行区切り） | 未確認（料金ページ未読。公式の CI 例は各社 API キーの持ち込み） | `AGENTS.md`。なければ `CLAUDE.md` に代替 | クライアント（`opencode mcp`）。サーバーとしての動作は未確認（記載なし）。`opencode serve`、`opencode acp` あり |
| Qwen Code | `--output-format text\|json\|stream-json` | Qwen OAuth（Plus／Pro 前提の記述）、Alibaba Cloud Coding Plan、API キー持ち込み。無料枠は未確認（認証ページに記載なし） | 既定は `QWEN.md`。`AGENTS.md` を既定で読むかは未確認（記載なし） | クライアント（`mcpServers`、`qwen mcp add`）。サーバーとしての動作は未確認（記載なし）。ACP は `--acp` |
| Aider | JSON 出力のオプションは一覧にない（テキストのみ） | 未確認（課金の公式記載なし。各 LLM プロバイダーの API キーを自分で用意する前提の文書） | 自動読み込みなし。`--read CONVENTIONS.md` か設定の `read:` で渡す | 未確認（オプション一覧に MCP の項目なし） |
| Cursor CLI | `--output-format text\|json\|stream-json`、`--stream-partial-output` | 未確認（CLI の課金ページ未読。スクリプトでは `CURSOR_API_KEY` を使うと記載） | `.cursor/rules`、プロジェクト直下の `AGENTS.md` と `CLAUDE.md` | クライアント（`mcp.json` を自動検出）。サーバーとしての動作は未確認（記載なし）。ACP は `agent acp` |
| Amp | `--stream-json` | クレジット制。Hobby は無料、Individual は月 $20。execute モードに有料クレジットが要るかは未確認（記載なし） | `AGENTS.md`。なければ `AGENT.md` か `CLAUDE.md` | クライアント（`amp mcp add`）。サーバーとしての動作は未確認（記載なし） |
| Claude Code（基準） | `--output-format text\|json\|stream-json`、`--json-schema`。json に `session_id` と `total_cost_usd` | サブスクリプションの枠、Console の API キー、クラウド経由。`--bare` は `ANTHROPIC_API_KEY` が必要。無料枠は未確認（記載を確認できず） | `CLAUDE.md`。v2.1.277 以降は `AGENTS.md` も読む（組み込みプラグイン経由） | クライアント（`claude mcp`、`--mcp-config`）。`claude mcp serve` は未確認（CLI リファレンスの検索で見つからず） |

### 3.3 表から読み取れること

- **承認待ちの扱いが 3 通りある。** 拒否して続行（Kiro、Cursor）、エラー終了（Amp）、既定で読み取り専用（Codex）。リーダーが結果を読むときに「何もしなかった」と「失敗した」を区別する必要がある。
- **JSON で結果を返せないのは Aider だけ。** ほかは JSONL かそれに準じる形式を持つ。
- **指示ファイルは AGENTS.md が事実上の共通項。** Gemini と Qwen は設定で足す。Aider は自動で読まない。
- **Codex を MCP サーバーとして繋ぐ方法は公式に削除された。** 2026 年前半までの記事の手順は動かない前提で読む。
- **課金は 4 系統。** サブスクリプション枠（Codex、Copilot、Claude Code）、クレジット（Kiro、Amp）、API キー持ち込み（Aider、OpenCode）、無料枠の現況が不明（Gemini、Qwen）。

### 3.4 要確認の食い違い（Cursor）

`cursor.com/docs/cli/*` は、私が直接開いた経路では Cursor のドキュメントとして読めた。サブエージェントが別経路で取得したときは `docs.grok.com/build/*` へ転送され、`grok` コマンドの文書が返った。Cursor のフォーラムにも「Grok Build と Cursor が同じファイルを読む」という投稿がある。両者の関係と、CLI の名称・フラグが移行中かどうかは未確認。ガイドに載せる前に実機の `agent --help` で確かめる。

---

## 4. Part C 実践事例

**[逸話]** はすべて n=1 か、対照のない報告として読む。**[公式]** は道具の仕様であり、効果の証拠ではない。

### 4.1 エージェントが別ベンダーの CLI を呼ぶ事例

| # | 誰・いつ | 構成 | 報告された効果 | 報告された問題 |
|---|---|---|---|---|
| C1 | **[公式]** OpenAI `openai/codex-plugin-cc`。初版日は未確認（二次情報で 2026-03 末） | Claude Code が主導。プラグインがローカルの `codex` と app server を包む。レビュー、敵対的レビュー、救援の委譲 | 数値なし | レビューを関門にすると Claude と Codex のループが長引き、利用枠を速く使うと README が警告 |
| C2 | **[逸話]** とんのかつ、Zenn、2026-06-17（更新 11-01） | `claude mcp add codex -- codex mcp-server` で片方向。AGENTS.md を正本に CLAUDE.md から取り込む | 定性のみ | `codex mcp` との混同、再起動が必要、`~/.codex` に認証情報が混在。**この方式は現行 Codex で削除済み** |
| C3 | **[公式]** BeehiveInnovations PAL MCP（旧 Zen MCP）の `clink`。日付未確認 | MCP ツールが Gemini CLI・Codex CLI・Claude Code を別プロセスで起動し、結果だけ返す | 数値なし | 各 CLI を承認省略フラグで起動する前提。信頼できる場所でだけ使うよう明記 |
| C4 | **[逸話]** Steve Kinney、2026-06-04 | Claude Code のサブエージェントが、`codex exec` を包むシェルスクリプトを Bash で呼ぶ。read-only、無出力 5 分で kill | 測定なし | MCP 経由ではレート制限がハングに見え、再試行すべきか判別できなかった |
| C5 | **[逸話]** MAAAAAAAAAAA、Zenn、2026-07-10 | Claude Code が実装と裁定。`codex exec` を read-only で 3〜5 本並列に起動し、結果をファイルへ | 2 周目で重大な指摘が出た例。42 件を 5 件に絞った例。時間とコストは未測定 | stdin 待ちのハング、exit 0 なのに出力なし、完了前に読んで「指摘ゼロ」と誤判定、read-only ではテストが動かない |
| C6 | **[逸話]** 尾崎泰成／松尾研究所、Zenn、2026-01-30（更新 04-17） | Claude Code が指揮。Codex CLI が設計判断とレビュー、Gemini CLI がマルチモーダル。Skills と Hooks で繋ぎ、MCP は使わない | 定性のみ | Codex の応答が重い。Claude が 1M コンテキストに対応した後、調査役を Gemini から Opus のサブエージェントへ戻した |
| C7 | **[逸話]** nogataka、Qiita、2026-04-25 | Claude が `plan.md` を書き、Codex CLI が読んで実装 | 約 1,200 行のリファクタで、Claude 単独 約 620 万トークン、Codex 単独 約 150 万、分業 約 380 万。基本 1 回計測 | plan.md なしでは結果を統合できなかった。CI で両方を回し、1 週間で想定の 3 倍弱のコスト。記事中のフラグは公式と未照合 |
| C8 | **[逸話・測定あり]** Yuting Lin（Google Cloud 所属、個人見解）、Zenn、2026-06-25（更新 12-01） | Claude Code が指揮と検証。Antigravity CLI をプラグイン経由で呼ぶ | 公開リポジトリのマージ済み PR 8 件 × 2 回。丸ごと委譲で Claude 側コストが単独 Opus 比 0.58 倍（95% 区間 0.39〜0.96）。16/16 テスト通過 | 100 行未満の変更では 1.20 倍で逆効果。会話の再開はコスト増。Gemini 側の費用は含まない。ブラインド評価では人の PR より低品質 |
| C9 | **[逸話]** タカシ（motowo）、Zenn、2026-02-18（更新 09-25） | Claude Code が Bash で `gemini -p` を呼び、要約だけ受け取る | 数値なし | 認証の期限切れ、Bash のタイムアウト、非対話で MCP ツールが遮断される |
| C10 | **[逸話]** Florian Smeyers／SFLOW、2026-06-11 | Claude Code が書き、`codex` と `gemini` をヘッドレスで呼ぶ。直列と並列の 2 型 | 小さな差分で 1 レビュー 10〜30 秒。対照なし | 外部の指摘を実コードと照合しないと、誤りを別モデル経由で通すだけになる |
| C11 | **[逸話・記録あり]** Jon Radoff、Substack、2026-11-29 | Claude Code が書き、Claude・Codex・Gemini が互いを見ずに並行レビュー | 3 者レビュー 11 回、確認済み 140 件のうち単独発見が 105 件。高深刻度の網羅は Claude 単独 29%、Claude＋Codex で 82% | 多くが 1 回実行。統合と深刻度づけを Claude が担当しており、判定が独立でない |

### 4.2 並列セッションを人が束ねる道具（参考）

| 道具 | 種別 | 構成 | 注記 |
|---|---|---|---|
| Gas Town（Steve Yegge） | **[公式 README]**＋**[逸話]** | 調整役・短命ワーカー・マージキュー・監視役。tmux と worktree、git 管理の台帳。既定は Claude Code で、他社 CLI も指定できる | 原記事は開けず、公開日（2026-01-01）は二次情報。作者自身が、全面的に AI に書かせた未成熟なものでまだ使わないほうがよいと書いている |
| multi-agent-shogun（yohey-w） | **[公式 README]** | 将軍・家老・足軽の階層。tmux とファイルの受信箱。CLI を混在できる | 作者は 2026-08 に自分の運用を 1 エージェントへ縮小したと注記。費用の数字は見積もりで測定ではない |
| claude-squad | **[公式 README]** | tmux＋worktree の TUI。起動する CLI を選べる | 効果の測定なし |
| Vibe Kanban（BloopAI） | **[公式 README]** | 課題ごとに作業場所。10 種以上の CLI | README に提供終了の告知 |
| ComposioHQ/agent-orchestrator | **[公式 README]** | タスクごとにワーカーと worktree。CI 失敗とレビュー指摘を担当へ戻す | 指揮役とワーカーを別ベンダーにできるかは記載なし |

Conductor、ccmanager、Crystal／Nimbalyst、claude-flow は今回調べていない。

### 4.3 繰り返し出てくる型

- **利点として最も多いのは別系統の独立レビュー。** 数字があるのは C8・C11 と論文 A18 だけ。
- **MCP から Bash＋ヘッドレスへ戻る流れ**が C4・C5・C6 に共通する。理由はハング、失敗が見えないこと、結果の回収の制約。
- **定番の罠**は、stdin 待ち、タイムアウト、exit 0 の無音失敗、完了前の読み取り、レート制限がハングに見えること。
- **レビュー役は read-only が定石。** ただし read-only ではテストが動かない。
- **相手は会話の履歴を持たない。** 自己完結したプロンプトかファイル（plan.md、AGENTS.md）で渡す。
- **節約は相手側の費用を数えていないことが多い。** C8 は小さなタスクで逆効果になった。
- **作者自身が縮小・撤退した例が複数ある**（multi-agent-shogun、C6 の調査役の差し戻し、Vibe Kanban）。

---

## 5. 推奨と根拠

### 5.1 どの役にどのモデルか

| 役 | 推奨 | 根拠 |
|---|---|---|
| リーダー（分解・判断・統合） | 手持ちで最も強いモデル。ここは節約しない | A11・A12 は「強い側が方針を決める」形で効果が出ている。C7 は実行役に設計を任せて手戻り |
| 実装ワーカー | 仕様とテストが決まった作業は、同一ベンダーの一段安いモデルから始める | A11・A12。同一ベンダー内でも効果が出ており、指示ファイルや権限設定を共有できる |
| レビュアー | 書き手と同等以上の強さを持つ別セッション。別ベンダーにするなら強さが落ちないこと | A18 で弱いレビュアーは正答率を下げた。A6・A9 は別系統にする理由、A10 はその限界 |
| 最終の合否 | モデルではなくテスト・型検査・lint | A5 は決定的な検証器で選ぶ構成が最もよいと報告。A10 により、モデル同士の合意は独立した確認にならない |

### 5.2 ベンダーを分けてよい条件

1. レビューや第二意見のように、**読み取り専用で独立に走らせられる**仕事である。
2. 相手モデルが書き手と**同等以上に強い**。
3. 合否を決める**決定的な検査**（テスト）が別にある。
4. 利用枠の分散に実利がある（片方の枠が尽きる、相手側が定額の範囲に収まる）。
5. 変更が大きい。C8 では 700 行以上で得、100 行未満で損だった（逸話 1 件）。

### 5.3 分けないほうがよい条件

1. **相手が弱い。** 生成でもレビューでも平均を下げる（A2、A18）。
2. **タスクが小さい。** 起動と文脈の受け渡しのほうが高くつく（C8）。
3. **互いの出力を読み合う設計。** 多様性が 1 巡で消える（A5）、誤答へ寄る（A4）。
4. **権限を緩めないと動かない。** 承認省略フラグが前提の繋ぎ方は、作業場所を選ぶ（C3）。
5. **運用の手間を払えない。** 認証、タイムアウト、無音失敗、CLI の仕様変更への追随が要る（C2、C5、C9）。
6. **組織の規約やデータの扱い**が、2 社目へのコード送信を許していない。

### 5.4 分けるときの作法

- 互いの出力を見せずに独立に走らせる。統合はリーダーが実コードと照らして行う。
- 繋ぎ方は Bash＋ヘッドレスを基本にする。stdin を閉じる、タイムアウトを切る、結果はファイルに落として完了を確かめてから読む。
- レビュー役は read-only で起動する。テストの実行はリーダー側か CI に持たせる。
- 指示は AGENTS.md を正本にして、各 CLI に読ませる。
- 相手側の費用と所要時間も記録する。

---

## 6. 未確定・要確認

1. **Cursor CLI と `docs.grok.com` の関係。** 取得経路で内容が違った（3.4）。実機で確認する。
2. **Gemini CLI の無料枠。** 料金ページの数字と、Antigravity CLI への置き換え告知が食い違う。
3. **Codex の Free・Go プランで CLI が使えるか。** 料金表に明記がない。
4. **Part B の未確認セル。** Amp（役割定義・モデル固定・再開）、Aider（課金・MCP）、OpenCode（課金・サンドボックス）、Qwen（無料枠・AGENTS.md）、Claude Code（サンドボックスのフラグ、`claude mcp serve`）。
5. **Part B の読み取り精度。** 大半は要約経由で、原文の一字一句とは照合していない。フラグ名はケーススタディの実機で確かめてから載せる。
6. **論文の書誌。** A4 の著者、A5 の著者と会議名、A2・A15 の会議名、A18 の査読状況。
7. **A18 の再現性。** モデル版が変わると向きが変わる可能性がある。自分の環境で小さく測るのが確実。
8. **Gas Town の原記事。** 403 で開けず、日付と費用の主張は未確認。
9. **調べていない道具。** Conductor、ccmanager、Crystal／Nimbalyst、claude-flow。

---

## 7. 結論（スライドに書くこと）

1. **「違うモデルを混ぜれば賢くなる」は成り立たない。** 質の低いモデルを混ぜると下がる。最良のモデルを複数回使うほうが勝つ場面が多い（A2）。
2. **別ベンダーが効くのはレビュー。ただしレビュアーが書き手より弱いと悪化する**（A18: 71.6%→89.7% と 91.4%→82.8%）。
3. **別ベンダーでも誤りは似る。** 両方が間違えたとき同じ誤答になる率は約 60%（A10）。合否はテストで決める。
4. **強いモデルに計画、安いモデルに実行**は、自社評価で 3〜5 ポイントの改善とコスト 1 割減（A11、A12）。同一ベンダー内で足りる。
5. **互いの答えを見せ合わない。** 独立に作り、決定的な検査で選ぶ（A5）。
6. **繋ぎ方は Bash＋ヘッドレス。** Codex の MCP サーバーは公式に削除された。実践者も MCP から戻っている。
7. **小さなタスクは分けない。** 委譲は 100 行未満で逆効果という実測がある（C8、逸話 1 件）。
8. **半年前の手順は動かない前提で書く。** CLI のフラグ、課金、無料枠は 2026 年の間に何度も変わった。

---

## 8. 出典

### 論文・公式の評価

- A1 https://arxiv.org/abs/2406.04692
- A2 https://arxiv.org/abs/2502.00674
- A3 https://arxiv.org/abs/2309.13007
- A4 https://arxiv.org/abs/2509.05396
- A5 https://arxiv.org/abs/2608.23541
- A6 https://arxiv.org/abs/2404.13076
- A7 https://arxiv.org/abs/2410.21819
- A8 https://arxiv.org/abs/2504.03846
- A9 https://arxiv.org/abs/2502.04313 ／ https://proceedings.mlr.press/v267/goel25b.html
- A10 https://arxiv.org/abs/2506.07962
- A11 https://aider.chat/2024/09/26/architect.html
- A12 https://claude.com/ja/resources/articles/the-advisor-strategy ／ 反例の逸話 https://mediumroast.dev/blog/model-testing
- A13 https://code.claude.com/docs/en/model-config
- A14 https://arxiv.org/abs/2305.05176
- A15 https://arxiv.org/abs/2406.18665
- A16 https://arxiv.org/abs/2408.07060
- A17 https://arxiv.org/abs/2506.17208
- A18 https://arxiv.org/abs/2607.21656

### CLI の公式ドキュメント（アクセス日 2026-12-03）

- Kiro CLI: https://kiro.dev/docs/cli/headless/ （更新 2026-12-02）／ https://kiro.dev/docs/reference/cli-commands/ （更新 2026-11-18）／ https://kiro.dev/docs/custom-agents/configuration-reference/ （更新 2026-11-06）／ https://kiro.dev/docs/steering/ （更新 2026-10-21）／ https://kiro.dev/pricing/
- Codex CLI: https://learn.chatgpt.com/docs/non-interactive-mode ／ https://learn.chatgpt.com/docs/developer-commands?surface=cli ／ https://learn.chatgpt.com/docs/agent-configuration/subagents ／ https://learn.chatgpt.com/docs/agent-configuration/agents-md ／ https://learn.chatgpt.com/docs/pricing ／ https://learn.chatgpt.com/docs/mcp-server
- Gemini CLI: https://geminicli.com/docs/cli/headless/ （更新 2026-03-10）／ https://geminicli.com/docs/reference/configuration/ ／ https://geminicli.com/docs/core/subagents/ （更新 2026-06-08）／ https://geminicli.com/docs/resources/quota-and-pricing/ （更新 2026-06-18）／ https://geminicli.com/docs/cli/gemini-md/ ／ https://geminicli.com/docs/tools/mcp-server/
- GitHub Copilot CLI: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference ／ https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference ／ https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/invoke-custom-agents ／ https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions ／ https://docs.github.com/en/copilot/get-started/plans
- OpenCode: https://opencode.ai/docs/cli/ ／ https://opencode.ai/docs/agents ／ https://opencode.ai/docs/rules
- Qwen Code: https://qwenlm.github.io/qwen-code-docs/en/users/features/headless/ ／ https://qwenlm.github.io/qwen-code-docs/en/users/features/sub-agents/ ／ https://qwenlm.github.io/qwen-code-docs/en/users/configuration/auth/ （いずれも更新 2026-11-13）
- Aider: https://aider.chat/docs/scripting.html ／ https://aider.chat/docs/config/options.html ／ https://aider.chat/docs/usage/conventions.html
- Cursor CLI: https://cursor.com/docs/cli/headless ／ https://cursor.com/docs/cli/using ／ https://cursor.com/docs/cli/reference/parameters ／ https://cursor.com/docs/cli/reference/output-format ／ 転送先として観測 https://docs.grok.com/build/cli/headless-scripting
- Amp: https://ampcode.com/manual ／ https://ampcode.com/docs/cli/execute-mode ／ https://ampcode.com/docs/cli/settings ／ https://ampcode.com/docs/customize/agents-md ／ https://ampcode.com/docs/pricing
- Claude Code: https://code.claude.com/docs/en/headless ／ https://code.claude.com/docs/en/cli-reference ／ https://code.claude.com/docs/en/sub-agents ／ https://code.claude.com/docs/en/memory ／ https://code.claude.com/docs/en/model-config

### 実践事例

- C1 https://github.com/openai/codex-plugin-cc
- C2 https://zenn.dev/cutlet_of_pork/articles/codex-claude-code-mcp-agents-md-integration
- C3 https://github.com/BeehiveInnovations/pal-mcp-server/blob/main/docs/tools/clink.md
- C4 https://stevekinney.com/writing/codex-as-a-second-opinion
- C5 https://zenn.dev/417/articles/masakazu-claude-code-codex-fleet-20260710
- C6 https://zenn.dev/mkj/articles/claude-code-orchestra_20260120
- C7 https://qiita.com/nogataka/items/2668b9ca9d12f0bef1e5
- C8 https://zenn.dev/google_cloud_jp/articles/63205d90345627
- C9 https://zenn.dev/motowo/articles/claude-code-gemini-cli-orchestration-guide
- C10 https://sflow.be/insights/posts/multi-model-cross-review
- C11 https://meditations.metavert.io/p/multi-agent-code-review
- Gas Town https://github.com/gastownhall/gastown ／ 原記事（403） https://steve-yegge.medium.com/welcome-to-gas-town-4f25ee16dd04
- multi-agent-shogun https://github.com/yohey-w/multi-agent-shogun
- claude-squad https://github.com/smtg-ai/claude-squad
- Vibe Kanban https://github.com/BloopAI/vibe-kanban
- agent-orchestrator https://github.com/ComposioHQ/agent-orchestrator
