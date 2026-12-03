# Part 9「モデルと CLI を組み合わせる」確かめたことの記録

- 確認日：2026-12-03。対象：`slides/guide/deck/p09.mjs`（扉 1 枚と内容 9 枚）
- 確かめ方：一次資料のページを取得して該当箇所を読んだ。書誌（著者・採択の注記）は arXiv の API（`export.arxiv.org/api/query`）で取得した。書籍は `research/notes/10_book-albada.md` の対応表から引いた（本文は開いていない）。Kiro CLI の実機の結果は `research/notes/01a_kiro-cli-local-check.md` の追記の表だけを使った（自分では実行していない）
- 画像での確認はしていない（PowerPoint を使う検査は取りまとめ役が行う）。配置は数値で見積もった

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 9-1 違うモデルを混ぜても、賢くなるとは限らない | Wang ほか。公開モデルだけの構成が AlpacaEval 2.0 で 65.1%、GPT-4o は 57.5% | https://arxiv.org/abs/2406.04692 要旨「MoA using only open-source LLMs … 65.1% compared to 57.5% by GPT-4 Omni」 | 要旨を読んだ | 一致 |
| 9-1 | Wang ほかは ICLR 2025（査読つき） | https://openreview.net/forum?id=h0ZfDIrj7T 「ICLR 2025 Spotlight」 | 検索結果に出た OpenReview の表示を読んだ | 一致 |
| 9-1 | 著者は Wang, Wang, Athiwaratkun, Zhang, Zou | arXiv の API | 取得して読んだ | 一致 |
| 9-1 | Li ほか。最良の 1 モデルだけを集める構成（Self-MoA）が、6 つの公開モデルを混ぜた構成を AlpacaEval 2.0 で 6.6 ポイント上回った。Wang ほかと同じ設定 | https://arxiv.org/html/2502.00674v1 序論「revisit the same experiment setting of MoA with six open-source instruction fine-tuned models … Self-MoA on the strongest model achieves 6.6 point improvement over its mixed counterpart on the AlpacaEval 2.0 benchmark」 | 本文を読んだ | 一致。要旨は「6.6%」、本文は「6.6 point」。面は「ポイント」にした |
| 9-1 | 混ぜると平均の質が下がりやすい、という説明 | 同・要旨「mixing different LLMs often lowers the average quality of the models」 | 要旨を読んだ | 一致 |
| 9-1 | 質が近く得意が違うモデルなら混ぜる側が上回る。差は 0.17〜0.35 ポイント | 同・本文（Table 6 の説明）「Mixed-MoA … improves upon Self-MoA of dddddd by 0.17% and 0.35%」。MMLU・CRUX・MATH を混ぜた課題での値 | 本文を読んだ | 一致。著者は「差が小さく、Self-MoA はなお競争力がある」とも書く（ノートに「わずかに」と書いた） |
| 9-1 | Li ほかは TMLR 2026（査読つき） | https://openreview.net/forum?id=K6WwK8URlV 「Published: 05 Mar 2026 … Accepted by TMLR」、https://jmlr.org/tmlr/papers の一覧（March 2026） | 検索結果の表示を読んだ | 直した。メモ 04 は「TMLR 2025（二次情報）」。採択は 2026 年 3 月 |
| 9-1 | どちらもコードを書く作業で測ったものではない（AlpacaEval 2.0 は応答の評価） | 上の 2 本の要旨（挙がる評価は AlpacaEval 2.0、MT-Bench、FLASK、MMLU、CRUX、MATH） | 要旨を読んだ | 一致。Li ほかの CRUX はコードの推論の問題だが、9-1 の 2 つの数は AlpacaEval 2.0 の値 |
| 9-2 別のモデルの見直しは、強い側が見るときだけ効いた | Claude の見直しで Codex の下書きは 71.6% → 89.7%。Codex 自身の見直しで 84.5%。Codex が Claude の下書きを見ると 91.4% → 82.8%。Claude 自身の見直しは 91.4% のまま | https://arxiv.org/abs/2607.21656 要旨 | 要旨を読んだ | 一致（arXiv の番号は実在した） |
| 9-2 | 数字は「合格率（隠しテストに通った割合）」で、「正答率（accuracy）」ではない | 同・要旨「drops the pass rate」、本文「common hidden test evaluator」「We report pass rate」 | 要旨と本文を読んだ | 直した。面は「隠しテストに通った割合」 |
| 9-2 | モデルは Claude Opus 4.7 と Codex GPT-5.5。LiveCodeBench の中〜難の 116 題。6 条件。見直し役は問題と下書きを見るが、テストは実行できない | https://arxiv.org/html/2607.21656v1 要旨と 3 章 | 本文を読んだ | 一致 |
| 9-2 | 実際のリポジトリの作業には一般化できない | 同・限界の節「does not generalize to repository-scale bug fixing, build systems, or multi-file review」 | 本文を読んだ | 一致 |
| 9-2 | 通っていた 13 題を見直しで壊した（ノート） | 同 4.3「fixing only 3 of Claude Opus 4.7's failures but breaking 13 of its successes」 | 本文を読んだ。26−5＝21 題＝18.1 ポイント、3−13＝−10 題＝−8.6 ポイントで、要旨の差と合う | 一致 |
| 9-2 | 著者は Xiang, Zhang, Zhang, Xu。査読の状況 | arXiv の API のコメント欄「This paper had been accepted by Agentic SE @ KDD'26」 | 取得して読んだ | 直した。依頼とメモ 04・outline は「査読前（プレプリント）」とするが、arXiv にはワークショップ採択と書かれている。面は「論文 1 本（ワークショップ採択）」 |
| 9-2 | 再現した研究は見つかっていない | ― | 2026-12-03 に探した範囲。無いことは確かめられない | 面は「見つかっていない」と書いた |
| 9-2 | 書籍は、見る側に書き手と同種か関連のモデルを使えると書く | `research/notes/10_book-albada.md` 9.3.2（p.216）、3 節の 4 | 対応表を読んだ | 一致（本文は開いていない） |
| 9-3 別のベンダーでも、誤りは似る | 両方が誤ったとき同じ誤答を選ぶ割合は平均で約 60%（HELM）。でたらめなら約 33%（誤答の選択肢が 3 つ） | https://arxiv.org/html/2506.07962v1 「on Helm, pairs of models agree on average about 60% of the time when both models are incorrect」「each question has 3 incorrect answer choices」 | 本文を読んだ | 一致 |
| 9-3 | 別の問題集（Hugging Face のリーダーボード）では 42.3%、でたらめなら 12.7% | 同「The mean agreement rate across pairs is 0.423 on HuggingFace and 0.6 on Helm」「agreement rate at random would be 0.127」 | 本文を読んだ | 一致 |
| 9-3 | 350 を超えるモデル。選択式の問題。精度の高いモデルどうしは、提供元や構造が違っても誤りの相関が高い | https://arxiv.org/abs/2506.07962 要旨「over 350 LLMs」「larger and more accurate models have highly correlated errors, even with distinct architectures and providers」 | 要旨を読んだ | 一致 |
| 9-3 | 著者は Kim, Garg, Peng, Garg。ICML 2025 | arXiv の API のコメント欄「Accepted to ICML 2025」 | 取得して読んだ | 一致 |
| 9-3 | コードの欠陥の見落としを測ったものではない | 同・要旨（対象は 2 つのリーダーボードと履歴書の選考） | 要旨を読んだ | 一致 |
| 9-3 | 約 60% は「モデルの組の平均」。別のベンダーの組だけの値ではない | 同・本文「mean agreement rate across pairs」 | 本文を読んだ | 面に「モデルの組の平均」と書いた。題の「別のベンダーでも」を支えるのは、要旨の「even with distinct … providers」 |
| 9-4 役ごとに、モデルの強さを配る | Aider：設計役 o1-preview と編集役 o1-mini または DeepSeek の組が 85.0%。o1-preview 単独は 79.7%。Sonnet どうしの組は 80.5%、Sonnet 単独は 77.4% | https://aider.chat/2024/09/26/architect.html の表 | 表を読んだ | 一致。開発元の自社の評価 |
| 9-4 | Anthropic：Sonnet に Opus を助言役として付けると、SWE-bench Multilingual で 2.7 ポイント上がり、1 タスクの費用が 11.9% 下がった。2 つの設定は思考の設定が違う | https://claude.com/blog/the-advisor-strategy 本文と脚注 1 | 本文を読んだ | 一致。提供元の自社の評価。同じ提供元のモデルどうし |
| 9-4 | 見直し役の行、合否の行 | 9-2、9-3 の行と同じ資料 | ― | 一致 |
| 9-4 | 配り方そのもの | ― | 一次資料に無い | 「本ガイドの考え」と表の見出しに書いた |
| 9-4 | 書籍は、実行を小さいモデルに任せる利点を挙げる。費用の主張で、測定は示していない | `research/notes/10_book-albada.md` 5.1.3（p.85）、1.4（p.5〜6）、3 節の 7 | 対応表を読んだ | 一致（本文は開いていない） |
| 9-5 メンバーに使える CLI は、非対話の起動と再開で比べる | Claude Code：`claude -p`、`.claude/agents/`、`--agent`、`--resume`、`--allowedTools`、`--permission-mode` | https://code.claude.com/docs/en/headless 、https://code.claude.com/docs/en/cli-reference 、https://code.claude.com/docs/en/sub-agents | 2026-12-03 に読んだ | 一致。`--continue` は面から外した（字数） |
| 9-5 | Kiro CLI：`kiro-cli chat --no-interactive`、`.kiro/agents/`、`--agent`、`--resume`、`--resume-id`、`--trust-tools`、`--trust-all-tools` | https://kiro.dev/docs/cli/headless/ 、https://kiro.dev/docs/cli/chat/session-management/ 、https://kiro.dev/docs/custom-agents/ | 同上 | 一致 |
| 9-5 | Codex CLI：`codex exec`、`.codex/agents/`（TOML）、`codex exec resume --last`、`--sandbox`（`codex exec` の既定は read-only） | https://learn.chatgpt.com/docs/non-interactive-mode 、https://learn.chatgpt.com/docs/agent-configuration/subagents | 同上 | 一致。カスタムエージェントを `codex exec` の主の役に選ぶ指定は見つからず、面に「未確認」と書いた |
| 9-5 | Gemini CLI：`gemini -p`、`.gemini/agents/`、`--resume`、`--approval-mode` | https://geminicli.com/docs/cli/headless/ 、https://geminicli.com/docs/core/subagents/ 、https://geminicli.com/docs/reference/configuration/ 、https://geminicli.com/docs/cli/cli-reference | 同上 | 一致。`--resume` と `-p` の併用の記載は見つからず「未確認」。サブエージェントを主の役に選ぶ指定も「未確認」 |
| 9-5 | Gemini CLI は、無料の利用者と Google One の利用者には Antigravity CLI に置き換わる、という告知（ノート） | https://geminicli.com/docs/cli/headless/ の上部の告知「Unpaid tier and Google One users: Gemini CLI will be replaced by Antigravity CLI on June 18th」 | 同上 | 一致。年は告知に無いのでノートに書いていない |
| 9-5 | GitHub Copilot CLI：`copilot -p`、`.github/agents/`、`--agent`、`--resume`、`--allow-tool`、`--deny-tool` | https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference 、同 cli-command-reference 、https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/invoke-custom-agents | 同上 | 一致。`-p` の終了時に `copilot --resume=SESSION-ID` の案内が出る、と書かれている |
| 9-6 ベンダーを分けてよい条件、分けない条件 | 弱い相手を混ぜると質が下がる／低い側の見直しで下がる／誤りは似る | 9-1、9-2、9-3 の行と同じ資料 | ― | 一致 |
| 9-6 | 条件の整理（枠の実利、検査、強さ、規約） | ― | 一次資料に無い | 「本ガイドの考え」と根拠の行に書いた。メモ 04 の 5.2 の「700 行以上で得、100 行未満で損」（体験談）は原典を開いていないので載せていない |
| 9-7 つなぎ方は、シェルから非対話で呼ぶ形に戻っている | `codex mcp-server` と `codex-mcp-server` は削除された。代わりの app server は MCP ではなく、実験的 | https://learn.chatgpt.com/docs/mcp-server 「have been removed」「isn't an MCP server or a drop-in replacement」「experimental and isn't supported for production workloads」 | 2026-12-03 に読んだ | 一致。削除の日付はページに無い |
| 9-7 | 体験談：MCP 経由では制限に当たると止まって見え、`codex exec` を包むスクリプトに替えた | https://stevekinney.com/writing/codex-as-a-second-opinion 「When Codex got rate-limited, I'd get a hang」「It shells out to a script … that wraps codex exec」 | 本文を読んだ | 一致。記事の日付は本文中の「June 5th 2026」から 2026 年とした |
| 9-7 | 体験談：MCP を使わず、CLI を直接呼ぶ構成 | https://zenn.dev/mkj/articles/claude-code-orchestra_20260120 「MCPではなくSkillsベースのアプローチを採用」の表 | 本文を読んだ | 一致。著者の所属は確かめていないので面に書いていない |
| 9-7 | 体験談：完了の前に結果を読み、指摘なしと取り違えた | https://zenn.dev/417/articles/masakazu-claude-code-codex-fleet-20260710 の「罠チートシート」 | 本文を読んだ | 一致 |
| 9-7 | 「戻っている」という流れ | ― | 公式の変更 1 つと体験談 3 件だけ | リードに「広く調べた統計ではない」と書いた |
| 9-7 | コマンドの例 `timeout 600 kiro-cli chat --v3 --no-interactive --agent <名前> --trust-all-tools "<依頼>"` | `research/notes/01a` の追記（起動の形、`timeout` つき）、https://kiro.dev/docs/cli/headless/ の例 | 読んだ | 一致。600 秒と出力先のファイル名は例 |
| 9-8 Kiro CLI で確かめたこと | 表の 5 行と条件（1 回ずつ、Windows 11、3.8.1、無料プラン、claude-haiku-4.5、README の誤字 4 か所） | `research/notes/01a_kiro-cli-local-check.md` の追記の表（非対話の実行、会話の再開、`deny` の効き、打ち切り、信頼なしでの起動）と冒頭 | 表を 1 行ずつ照らした | 一致。使わなかった行：ログインの状態、使えるモデルの一覧、定義の検証、会話の一覧、動いているモデルの記録 |
| 9-8 | 確かめていないこと：クレジットの消費、有料のモデル、大きな課題、作業場所に置いた定義 | 同・末尾「確かめられなかったこと」 | 読んだ | 一致。`--agent` と `--resume-id` の併用も未確認（面には書いていない） |
| 9-9 まとめ | 新しい事実は無い | 上の各行 | ― | 一致 |

行数：44 行。

## 載せるのをやめたもの

- メモ 04 の A3〜A5、A7〜A9、A14〜A17（討論、多様性、カスケードなどの論文）：原典を開いていない
- メモ 04 の C7、C8、C11 の数字（トークン量、0.58 倍、82% など）：原典を開いていない体験談の数字
- メモ 04 の 3 章のうち、OpenCode、Qwen Code、Aider、Cursor CLI、Amp の行と、出力形式・課金の列：依頼の範囲の外。確かめていない
- Panickssery ほか（NeurIPS 2024）：書誌は確かめた（https://proceedings.neurips.cc の収録）が、この Part の面では使っていない（自己びいきは 5-2 が扱う）

## 一次資料と、outline・メモ・依頼が食い違った点

1. Xiang ほかの査読の状況。outline と依頼は「プレプリント（査読前）」。arXiv のコメントは「Agentic SE @ KDD'26 に採択」。面は「論文 1 本（ワークショップ採択）」とした。Agentic SE がワークショップであることは名前からの読みで、KDD の側のページは開いていない
2. Xiang ほかの数は「合格率（pass rate）」。メモ 04 の 5.1 は「正答率」と書く
3. 9-2 の題「強い側が見るときだけ効いた」。別のモデルの見直しについては合う。ただし同じ実験で、Codex 自身の見直しも 71.6% → 84.5% に上げている。面のグラフとノートに書いた
4. Li ほかの掲載は TMLR 2026（メモ 04 は TMLR 2025、二次情報）
5. 9-3 の約 60% は、全てのモデルの組の平均で、別のベンダーの組だけの値ではない
6. Anthropic の助言役の評価は、小さいモデルが主で強いモデルに相談する形で、リーダーとメンバーの形とは違う。9-4 では「手がかり」として置いた
7. Steve Kinney の記事は「Codex CLI は MCP のサーバーとして動かせる」と書く（当時）。OpenAI の文書は、その後に削除したと書く

## outline と違う題にした枚（2026-12-03、取りまとめ役の指示による）

| # | outline の題 | 今の題 | 理由 |
| --- | --- | --- | --- |
| 9-2 | 別のモデルの見直しは、強い側が見るときだけ効いた | 見直しは、書き手より弱いモデルが行うと成績を下げた | 同じ実験で、Codex 自身の見直しでも 71.6% → 84.5% に上がっている。「強い側が見るときだけ」は論文の範囲より広い。グラフは 3 つの組（Claude が Codex を／Codex が Codex を／Codex が Claude を見直す）の前後にした。Claude 自身の見直し（91.4% のまま）はノートに書いた |
| 9-6 | ベンダーを分けてよい条件、分けない条件 | ベンダーを分けるのは、枠の実利と検査があるとき | 主張の文にした。例として示された「読む仕事で、相手が強いとき」は、面の中身（枠・検査・強さ・規約）に「読む仕事」が無いので使わなかった。本ガイドの考え、とリードと根拠の行に書いた |
| 9-7 | つなぎ方は、シェルから非対話で呼ぶ形に戻っている | つなぎ方は、シェルからの非対話の起動を基本にする | 流れを言うには根拠が足りない（公式の変更 1 つと体験談 3 件）。本ガイドの勧めの形にし、リードに根拠の数を書いた |

9-3 の題「別のベンダーでも、誤りは似る」は変えていない。支えるのは要旨の「larger and more accurate models have highly correlated errors, even with distinct architectures and providers」で、面の 3 つ目の箇条にある。約 60% は全モデルの組の平均で、別のベンダーの組だけの値ではないことを、面の 2 つ目の箇条に書いた。

## 点検の反映で確かめ直したこと（2026-12-03。点検 p09-review-2026-12-03.md への対応）

上の表のうち、下の行は面の書き方を変えた。上の表の該当する行より、この表が新しい。

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 9-1 違うモデルを混ぜても、賢くなるとは限らない | 6 モデルを混ぜた構成は 59.1%（Li ほかによる再現）、最良の 1 モデルだけの構成は 65.7% | https://arxiv.org/html/2502.00674v1 Table 1「Mixed-MoA 2-Layer MoA (Wang et al., 2024a) 59.1」「Self-MoA … + WizardLM 65.7」 | 本文を取得して読んだ | 直した（差だけでなく実数を面に） |
| 9-1 | 値は、採点役のモデルがつけた勝率 | 同・表の列名「LC Win Rate」 | 本文を読んだ | 直した。勝率の定義そのものは原典で確かめていない（列名まで） |
| 9-2 Codex が Claude の下書きを見直すと、合格率は下がった | 下がった差の補正後の p は .046。見直しは 1 回。推論の設定は高 | https://arxiv.org/abs/2607.21656 要旨「p_BH=.046」、https://arxiv.org/html/2607.21656v1 「the reviewer is a different model, runs once」「All turns use high reasoning effort」 | 本文を取得して読んだ | 一致。題を、この 1 組の事実に直した |
| 9-3 別の提供元のモデルでも、誤りは似る | 約 60% は 71 モデル（HELM）の側、42.3% は 349 モデル（Hugging Face）の側 | https://arxiv.org/html/2506.07962v1 序論「349 LLMs … on a HuggingFace leaderboard, 71 LLMs … on the Helm leaderboard」 | 本文を取得して読んだ | 直した（前の版はリードで「350 を超えるモデル」と約 60% を並べていた。誤り） |
| 9-3 | 同じ提供元であることの上乗せは 2〜7 ポイント | 同 Table 1「Same Company 0.066（HuggingFace）、0.022（Helm）」、切片 0.398、0.602 | 本文を読んだ | 一致（6.6 ポイントと 2.2 ポイントを「2〜7」と書いた） |
| 9-4 役ごとに、モデルの強さを配る | Anthropic の記事は、強いモデルが小さいモデルへ任せる形の逆だと書く | https://claude.com/blog/the-advisor-strategy 「This inverts a common sub-agent pattern, where a larger orchestrator model decomposes work and delegates to smaller worker models」 | 本文を読んだ | 直した（面に「形は逆」） |
| 9-5 メンバーに使える CLI は、非対話の起動と再開で比べる | Gemini CLI は、無料と Google One の利用者には 2026-06-18 に Antigravity CLI へ置き換えられた | https://geminicli.com/docs/cli/cli-reference 上部「Unpaid tier and Google One users: Gemini CLI was replaced by Antigravity CLI on June 18th, 2026」、https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli 「On June 18, 2026 … will stop serving requests for Google AI Pro and Ultra, as well as those using it free of charge」 | 2 つのページを取得して読んだ | 直した（面に出した） |
| 9-5 | Copilot：値なしの `--resume` は `-p` の下でエラーで終わる場合がある。`--resume=SESSION-ID` か `--continue` を使う | https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference 「Bare --resume (no value) shows an interactive session picker, which requires a TTY … under -p … the CLI exits with an error … pass an explicit --resume=SESSION-ID or use --continue」 | ページを取得して読んだ | 直した（面は `--resume=<ID>`） |
| 9-5 | Codex・Gemini に、起動時に主の役を選ぶ指定（`--agent`）は、公式の一覧に無い。定義はサブエージェント用 | https://learn.chatgpt.com/docs/cli/reference 、https://geminicli.com/docs/cli/cli-reference （どちらも全文に `--agent` が無い）。https://geminicli.com/docs/core/subagents/ 「operate within your main Gemini CLI session」、https://learn.chatgpt.com/docs/agent-configuration/subagents | 取得した全文を検索した | 直した（「未確認」をやめ、確かめたとおりに書いた） |
| 9-5 | Claude Code の非対話の再開は `--resume <ID>` | https://code.claude.com/docs/en/cli-reference （`--resume`）。「ID が要る」の一文は、点検の引用（headless のページ）による | cli-reference は自分で読んだ。headless の該当の一文は自分では見つけていない | 点検の確認に依る |
| 9-5 | 表から外した指定：`--continue`（Claude Code、Copilot）、`--resume`（Kiro）、`--trust-all-tools`（Kiro） | 上の表の 9-5 の行 | ― | 量の上限のために外した（抜粋） |
| 9-7 つなぎ方は、シェルからの非対話の起動を基本にする | Kinney の記事は 2026-06-04。MCP から始めることも勧めている | https://stevekinney.com/writing/codex-as-a-second-opinion 「June 4, 2026」「This is probably where you should start too. Just add Codex as an MCP server」 | 本文を取得して読んだ | 一致（ノートに書いた） |
| 9-7 | PowerShell の `timeout` は別のコマンド | ― | 一次資料は開いていない（Windows の一般の知識。点検 A22 の指摘による） | 面に書いた。実機では確かめていない |
| 9-8 Kiro CLI で確かめたこと | 定義はグローバルの場所。打ち切りは 6 秒。`--agent` と `--resume-id` の併用は未確認 | `research/notes/01a_kiro-cli-local-check.md` の追記 | 読んだ | 一致 |

題の変更（点検の反映）：Part の名「モデルと CLI の組み合わせ」、9-2「Codex が Claude の下書きを見直すと、合格率は下がった」、9-3「別の提供元のモデルでも、誤りは似る」、9-6「提供元を分けるのは、枠の実利と検査があるとき」。9-4 と 9-7 は、種類を流れの図に変えた。採否は `p09-review-2026-12-03-response.md`。

## 2 回目の点検の反映で確かめたこと（2026-12-03）

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 9-5 | Claude Code の非対話の再開は `--resume` に会話の ID を渡す | https://code.claude.com/docs/en/headless 「Use --continue to continue the most recent conversation, or --resume with a session ID to continue a specific conversation」、例 `claude -p "Continue that review" --resume "$session_id"`。`claude --help`（2.1.334）「-r, --resume [value]」 | ページを取得して読んだ。ヘルプは表示だけ | 一致（前の節の「点検の確認に依る」は、これで自分でも確かめた） |
| 9-5 | Gemini CLI の `--resume` と `-p` の併用 | https://geminicli.com/docs/cli/cli-reference （`gemini -r "latest" "query"` の例はある）、https://geminicli.com/docs/cli/headless/ | 読んだ | 併用の記述は無い。面は「文書に明記なし」 |
| 9-3 | 同じ提供元であることの上乗せ | Kim ほか Table 1 の係数 0.066、0.022 | 前の節と同じ | 面を「回帰の係数で 0.02〜0.07」に直した（「ポイント」への読み替えをやめた） |
| 9-1 | グラフの 4 つの値（65.1、57.5、59.1、65.7） | 上の 9-1 の行と同じ資料 | ― | 一致。札から棒グラフに変えた。比べた相手が左右で違うことを面に書いた |
| 9-8 | 禁止の規則は、再開した会話の中で試した | `research/notes/01a` 追記「`deny` の効き（再開した会話で）」 | 読んだ | 一致（面に足した） |

追記（2026-12-03）：9-8 の題を、取りまとめ役の指示で「Kiro CLI では、起動・再開・禁止の規則が 1 回ずつ働いた」にした（前の題「Kiro CLI で確かめたこと」。outline と違う）。支えるのは面の表の 1〜3 行目。条件（1 回ずつ、Windows 11、版 3.8.1、無料プラン、小さな課題）はリードにある。
| 9-1（3 版の点検で追記） | 勝率は、GPT-4（gpt-4-1106-preview）の応答と比べて、GPT-4 系の評価のモデルが良いと判定した割合（長さの偏りを抑えた値） | https://arxiv.org/html/2406.04692 3.1 Setup「Each model's response is directly compared against that of the GPT-4 (gpt-4-1106-preview), with a GPT-4-based evaluator…length-controlled (LC) win rates」 | 本文を読んだ（2026-12-03、取りまとめ役） | 一致。面に書いた |
| 9-7（同上） | --v3 は、スクリプトでは毎回明示するよう公式が勧める指定 | Kiro CLI の公式の文書（調査の記録にある「スクリプトでは毎回 --v3 か --v2 を明示する」） | 調査の記録を読んだ | 一致 |
