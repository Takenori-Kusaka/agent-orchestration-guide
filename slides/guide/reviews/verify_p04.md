# Part 4「依頼を設計する」確かめたことの記録

確認日：2026-12-03。一次資料は、この日に本文を取得して該当箇所を読んだ。

## 開いた一次資料

| 記号 | 資料 | URL |
| --- | --- | --- |
| MARS | Anthropic「How we built our multi-agent research system」（ページの公開日 2025-06-13） | https://www.anthropic.com/engineering/multi-agent-research-system |
| CTX | Anthropic「Effective context engineering for AI agents」（2025-09-29） | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| HARN | Anthropic「Harness design for long-running application development」（2026-03-24） | https://www.anthropic.com/engineering/harness-design-long-running-apps |
| BP | Claude Code Docs「Best practices」 | https://code.claude.com/docs/en/best-practices |
| SUB | Claude Code Docs「Create custom subagents」 | https://code.claude.com/docs/en/sub-agents |
| TEAMS | Claude Code Docs「Orchestrate teams of Claude Code sessions」 | https://code.claude.com/docs/en/agent-teams |
| COSTS | Claude Code Docs「Manage costs effectively」 | https://code.claude.com/docs/en/costs |
| HULA | Takerngsaksiri ほか「Human-In-the-Loop Software Development Agents」arXiv:2411.12924 第 2 版（arXiv の Comments 欄：ICSE SEIP 2025） | https://arxiv.org/abs/2411.12924 ／ https://arxiv.org/html/2411.12924v2 |
| 付録 | `appendix/A_leader-member-instructions.md` 3.2 節、第 4 部の報告書の型 | （リポジトリ内） |

## スライドごとの記録

| スライドの題 | 事実・数 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 扉（ノート） | エージェントは他のエージェントへ任せることがまだ得意でない | MARS：「LLM agents are not yet great at coordinating and delegating to other agents in real time」 | 本文を読んだ | 一致 |
| 4-1 メンバーは、人とリーダーの会話を知らない | サブエージェントは新しい文脈で始まり、主の会話の履歴も読んだファイルも見ない | SUB：「Each subagent starts with a fresh, isolated context window. It doesn't see your conversation history, the skills you've already invoked, or the files Claude has already read」 | 本文を読んだ | 一致 |
| 同（ノート） | 仲間のエージェントも、リーダーの会話の履歴を引き継がない | TEAMS：「they don't inherit the lead's conversation history」「The lead's conversation history does not carry over」 | 本文を読んだ | 一致 |
| 同 | 別の製品の CLI も同じ | 一次資料の記述ではない。別のプロセスには、渡した文とファイルしか届かない、という仕組みからの整理 | ― | 本ガイドの整理（根拠の行とノートに書いた） |
| 4-2 依頼書に要るのは 6 つ | 記事の 4 要素：目的、出力の形式、使う道具と情報源の指針、課題の境界 | MARS：「Each subagent needs an objective, an output format, guidance on the tools and sources to use, and clear task boundaries」 | 本文を読んだ | 一致 |
| 同 | 6 つの欄（目的と背景／完了条件／範囲／決まっていること／検証コマンド／報告） | 付録 3.2 節の `brief.md` の型 | 型の見出しを数えた。8 欄ある（6 つのほかに「参照」「作業量の目安と打ち切り」） | outline の「6 つ」と付録の 8 欄が合わない。面の注記に「型は 8 欄」と書いた |
| 同 | 「使う道具と情報源の指針」は付録の「参照」の欄に当たる | 付録 3.2 節「参照：読むべきファイル、Issue、設計書のパス」 | 読んだ | 本ガイドの対応づけ（道具の指定までは型に無い） |
| 同（ノート） | 足した 3 つの効果を比べた測定は無い | ― | 調べた範囲で見つからなかった | 本ガイドの考え、と書いた |
| 同（根拠の行） | 書籍 5 章の導入 p.83（目的、出力の形式、成功の定義、依存関係） | `research/notes/10_book-albada.md` の対応表（Part 4 の 1 行目） | 対応表を読んだ（本文は開いていない） | 一致 |
| 4-3 短い指示では、重複と取り違えが起きた | 「半導体不足を調べて」。1 つが 2021 年の自動車向けの危機、2 つが 2025 年の供給網を重複 | MARS：「'research the semiconductor shortage,' … one subagent explored the 2021 automotive chip crisis while 2 others duplicated work investigating current 2025 supply chains」 | 本文を読んだ | 一致 |
| 同（ノート） | 詳しい説明がないと、重複・抜け・情報の見落とし | MARS：「Without detailed task descriptions, agents duplicate work, leave gaps, or fail to find necessary information」 | 本文を読んだ | 一致 |
| 同 | 調査用の仕組みの例、2025 年 6 月 | MARS の題と `datePublished` 2025-06-13 | ページのメタ情報を読んだ | 一致 |
| 同（根拠の行） | 書籍 12.1 p.268（あいまいな指示から、意図と違う目的を読み取る） | メモ 10 の対応表 | 対応表を読んだ | 一致 |
| 4-4 受け渡しは、会話でなくファイルで行う | 成果物を外に保存させ、軽い参照だけを返す。欠落を防ぎ、会話の履歴に写すトークンを減らす | MARS：「Subagents call tools to store their work in external systems, then pass lightweight references back to the coordinator. This prevents information loss during multi-stage processing and reduces token overhead from copying large outputs through conversation history」 | 本文を読んだ | 一致 |
| 同（ノート） | エージェントの間の連絡をファイルで行った例（2026 年 3 月） | HARN：「Communication was handled via files: one agent would write a file, another agent would read it and respond」。`datePublished` 2026-03-24 | 本文を読んだ | 一致 |
| 同 | 依頼書・報告書・台帳の 3 つへの分け方、経緯が残ること | 付録 A | 読んだ | 本ガイドの整理・考え（注記に書いた） |
| 同（根拠の行） | 書籍 8.9 p.201（考え方として） | メモ 10 の対応表（「考え方のみ」） | 対応表を読んだ | 一致 |
| 4-5 大きな課題は、計画だけ先に出させる | 82%：計画ができた 527 件のうち 433 件を承認 | HULA：「practitioners approved the generated plans for 433 out of 527 plan-generated issues, achieving a plan approval rate of 82%」 | 本文を読んだ | 一致 |
| 同 | 25%：コードができた 376 件のうち 95 件が PR に | HULA：「pull requests (PRs) were created for 95 out of 376 code-generated issues, achieving a raised PR rate of 25%」 | 本文を読んだ | 一致 |
| 同 | 663 件の課題、約 2 か月、2024 年 | HULA：「real-world 663 JIRA issues」「usage data was recorded during the two months of deployment」「rolling out … in early July 2024」 | 本文を読んだ | 一致 |
| 同 | 25% は、技術者が PR に進めなかった分をすべて含む | HULA：「If a software engineer did not proceed to the next step in the HULA workflow, we considered the software engineer dropping out」 | 本文を読んだ | 一致 |
| 同 | マージは全体の 8% | HULA：「8% of the issues interacted with HULA had successfully merged HULA-assisted PRs」（56 ÷ 663） | 本文を読み、割り算をした | 一致 |
| 同 | 背景を書く手間が大きい、という回答が 14 件 | HULA：「14 participants noted that high efforts are required to provide sufficient context for detailed issue descriptions」（調査の回答者は 109 人） | 本文を読んだ | 一致 |
| 同 | 比べた実験ではない | HULA 4 章（運用の記録と調査。対照の群は無い） | 本文を読んだ | 一致 |
| 同（ノート） | 計画のエージェントとコードのエージェントの間に人 | HULA：「three agents: AI Planner Agent, AI Coding Agent, and Human Agent」 | 本文を読んだ | 一致 |
| 同（ノート） | 計画を先に出させると、高いやり直しを防げる | COSTS：「Use plan mode for complex tasks … preventing expensive re-work when the initial direction is wrong」 | 本文を読んだ | 一致（人が Claude Code に計画を出させる場面の記述） |
| 同 | 掲載先 ICSE SEIP 2025 | arXiv の Comments 欄「10 pages, 9 figures, ICSE SEIP 2025」 | 要旨のページを読んだ | 一致（学会の側のページは開いていない） |
| 同 | 計画だけ先に出させる勧め、小さな課題では省く | 付録 3.2 節 | 読んだ | 本ガイドの考え |
| 同（根拠の行） | 書籍 5.5 p.106（計画役と実行役） | メモ 10 の対応表 | 対応表を読んだ | 一致 |
| 4-6 的外れのときは、先に依頼書を疑う | 同じ直しを 2 回しても誤るなら、指示を書き直す | BP：「If you've corrected the same thing twice and it's still wrong … `/clear` plus one new prompt that folds in what you learned works better almost every time」 | 本文を読んだ | 一致（人が指示する場面の記述、と面に書いた） |
| 同 | 兆候の分け方 | 付録 3.2 節、メモ 03 の a) | 読んだ | 本ガイドの整理（面に書いた） |
| 同 | 的外れのあとの引き取りを測った研究は見つからない | ― | 2026-12 に調べた範囲（メモ 03 の 6 章）。無いことは確かめられない | 「調べた範囲で見つからない」と書いた |
| 同（根拠の行） | 書籍 12.5.3 p.285 | メモ 10 の対応表 | 対応表を読んだ | 一致 |
| 4-7 戻りの量は、依頼の時点で決める | 返す要約は多くの場合 1,000〜2,000 トークン | CTX：「Each subagent might explore extensively, using tens of thousands of tokens or more, but returns only a condensed, distilled summary of its work (often 1,000-2,000 tokens)」 | 本文を読んだ | 一致 |
| 同 | テストの出力を末尾 100 行に絞る設定の例 | COSTS：「This PreToolUse hook trims test output to its last 100 lines」 | 本文を読んだ | 一致 |
| 同 | 報告書の欄 | 付録 第 4 部の `report.md` の型（6 つの見出し。表では 4 行にまとめた） | 読んだ | 一致（欄と目安は本ガイドの整理、と書いた） |
| 同（根拠の行） | 書籍 5.5 p.106〜107 | メモ 10 の対応表 | 対応表を読んだ | 一致 |
| 4-8 書いていないことは、伝わっていない（ノート） | 依頼は固定の費用の約 4 割 | `verify_p03.md` の 3-1（12,375 ÷ 29,500 = 42%） | 計算 | 一致 |

## 載せるのをやめたこと

- メモ 03 の MAST の割合（FM-1.1 の 11.8% など）。Part 5・7・8 が扱い、この Part では原典を開いていない
- メモ 03 の Cognition の引用（原典を開いていない）
- メモ 02 の「努力量の規則」（1 エージェントで道具 3〜10 回など）。MARS で本文は確かめたが、調査の仕組みの値で、依頼書の欄の主張に要らない
- HARN の「スプリント契約」（本文は確かめた。4-5 に足すと証拠が 2 つになる）
- 「決まっていることを書かないと、メンバーが退けた案を選び直す」という説明（出典が無い）

## 一次資料と、outline・メモとの食い違い

1. outline 4-2 は「依頼書に要るのは 6 つ」、付録 A の型は 8 欄。Anthropic の 4 要素のうち「使う道具と情報源の指針」は、6 つの中に対応する欄が無い（付録の「参照」が近い）
2. outline 4-5 は HULA を「計画だけ先に出させる」の証拠に置くが、HULA は計画の承認を置いた運用の記録で、計画を先に出す効果を比べていない。計画が 82% 通っても、コードが PR になったのは 25%。面には「計画が通っても、コードが通るとは限らない」と書いた
3. メモ 05 は「計画で止めるのがいちばん安い」と HULA から結論しているが、論文はそう書いていない（本ガイドの読み）
4. 4-1 の根拠（文書の記述）は同じ製品のサブエージェントと仲間のエージェントについてのもの。別の製品の CLI については一次資料の記述が無い

## 点検（2026-12-03）のあとに直したこと・足したこと

題を変えた枚：4-2 を 2 枚に分けた（「依頼書に書くのは 8 つ。まず、何をするかの 4 つ」「残りの 4 つは、どこで終わり、どう返すか」）、4-5「計画を先に出させても、検証は省けない」。上の表の 4-2・4-5 の行のうち、「6 つ」「本ガイドが足した 3 つ」に当たる記述は、下の行で置き換える。食い違いの 1 と 2 は、この直しで解いた。

| スライドの題 | 事実・数 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 4-2（2 枚） | 型は 8 欄 | 付録 3.2 節の `brief.md` の型（目的と背景／完了条件／範囲／すでに決まっていること／参照／検証コマンド／作業量の目安と打ち切り／報告） | 見出しを数えた | 一致 |
| 同 | 手引きの 5 つの問い | BP「Let Claude run without you」：「Does it know what done looks like?」「Can it check its own work?」「What's it allowed to touch?」「What stops it?」「Where does the result go, and who signs off?」 | 本文を読んだ | 一致 |
| 同 | 手引きは、人が離れて動かす前の確かめ | BP：「Before you leave a task running on its own, it's worth going through these five questions」 | 本文を読んだ | 一致（メンバーへの当てはめは本ガイドの考え、と注記に書いた） |
| 同（ノート） | 「何を触ってよいか」は権限の設定の話 | BP：「Permission rules, `dontAsk`, the sandbox, a worktree, the one branch it may push to」 | 本文を読んだ | 一致 |
| 同 | 記事：作業量の規則 | MARS：「Agents struggle to judge appropriate effort for different tasks, so we embedded scaling rules in the prompts」 | 本文を読んだ | 一致（記事の規則は、上の段の指示に埋め込んだもの。依頼書の欄への対応づけは本ガイドの整理） |
| 同 | 欄と公式の記述の対応（8 行） | 上の 2 つと MARS の 4 要素 | 1 行ずつ照らした | 本ガイドの整理（根拠の行に書いた）。「すでに決まっていること」だけ対応が無い |
| 4-2 の 2 枚目 | 109 人のうち 14 人 | HULA：「we received responses from 109 participants」「14 participants noted that high efforts are required…」 | 本文を読んだ | 一致 |
| 同（ノート） | 依頼書が 3,000 トークンなら境目は約 4.4 往復 | `verify_p03.md` の式で B = 3,000 | 4.40 | 一致 |
| 4-1（ノート） | fork は会話を引き継ぐ例外 | SUB：「The exception is a fork, which inherits the parent conversation instead of starting fresh」 | 本文を読んだ | 一致 |
| 4-5 | 82% も 25% も、次の段へ進めた割合 | HULA：「If a software engineer did not proceed to the next step in the HULA workflow, we considered the software engineer dropping out」 | 本文を読んだ | 一致 |
| 同 | 読んだのは人 | HULA：「approved by practitioners」 | 本文を読んだ | 一致 |
| 同（ノート） | 計画が課題の説明に合うと答えたのは 41% | HULA：「41% and 36% of the participants agreed that the change plans aligned with the issue description (Q3) and…(Q4)」 | 本文を読んだ | 一致 |
| 同（注記） | 手引きも、複雑な作業は計画を先に | COSTS：「Use plan mode for complex tasks…preventing expensive re-work when the initial direction is wrong」 | 本文を読んだ | 一致（人が指示する場合、と面に書いた） |
