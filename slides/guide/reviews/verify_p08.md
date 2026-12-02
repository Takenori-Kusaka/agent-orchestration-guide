# Part 8「失敗の型とアンチパターン」確かめたことの記録

確認日：2026-12-03。一次資料は書き手が自分で取得して読んだ。書籍は `research/notes/10_book-albada.md` の対応表から引いた（本文は開いていない）。画像での見た目の確認はしていない。

開いた一次資料：

- MAST：Cemri ほか「Why Do Multi-Agent LLM Systems Fail?」arXiv:2503.13657v3（2025-10-26）。HTML 版 https://arxiv.org/html/2503.13657v3 と PDF の 1〜2 ページ（図 1 を画像にして読んだ）
- Anthropic「How we built our multi-agent research system」https://www.anthropic.com/engineering/multi-agent-research-system （2025-06-13）
- Anthropic「Measuring AI agent autonomy in practice」https://www.anthropic.com/research/measuring-agent-autonomy （`datePublished` 2026-02-18）
- Cognition「Don't Build Multi-Agents」https://cognition.ai/blog/dont-build-multi-agents （ページの日付 2025.06.12、Walden Yan）
- Cognition「Multi-Agents: What's Actually Working」https://cognition.ai/blog/multi-agents-working （ページの日付 2026.04.22、Walden Yan）
- LangChain「How and when to build multi-agent systems」https://www.langchain.com/blog/how-and-when-to-build-multi-agent-systems （`datePublished` 2025-06-16）

| スライドの題 | 事実・数・用語 | 出どころ（一次資料の該当箇所） | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 失敗は、設計・ずれ・検証の 3 つに分かれる | 3 つの区分の割合 44.2%、32.3%、23.5% | MAST v3 図 1 の右端（System Design Issues 44.2%、Inter-Agent Misalignment 32.3%、Task Verification 23.5%） | 図 1 を画像で読んだ。型の値の合計とも照らした（44.2、32.3〜32.35、23.5） | 一致 |
| 同上 | 14 の型、3 つの区分 | 要旨「14 unique modes, clustered into 3 categories」 | 要旨と図 1 の行を数えた（5＋6＋3） | 一致 |
| 同上 | 各区分に入る型の例 | 図 1 と付録 A の定義（FM-1.1〜1.5、2.1〜2.6、3.1〜3.3） | 定義を読んで言い換えた | 一致 |
| 同上 | 7 つの枠組みの記録 1,642 件での内訳。失敗率ではない | 図 1 の説明、表 1 | 説明文を読んだ | 一致 |
| 同上 | 偏りは枠組みごとに違う | 5.1 節「failure distributions differ markedly across various MAS」 | 本文を読んだ | 一致 |
| 同上 | もとのモデルを良くするだけでは足りないだろう（推測） | 5.3 節「we conjecture that improvements in the base model capabilities will be insufficient to address the full MAST」 | 本文を読んだ。「推測」と面に書いた | 一致 |
| 頻度の高い型は、繰り返し・不一致・終了条件 | 手順の繰り返し 15.7%、考えと行動の不一致 13.2%、終了の条件に気づかない 12.4%、課題の仕様に従わない 11.8% | 図 1（1.3、2.6、1.5、1.1）、4 章の本文 | 図 1 の 14 の値を大きい順に並べた | 一致 |
| 同上 | 各型の意味（括弧の中） | 付録 A の FM-1.3、FM-2.6、FM-1.5、FM-1.1 の定義 | 定義を読んで言い換えた | 一致 |
| 同上（ノート） | 5 番目以降は誤った検証 9.1%、検証の不足 8.2% | 図 1（3.3、3.2） | 図 1 を読んだ | 一致 |
| 同上 | 最も少ない型は「情報を出さない」で 1% 未満 | 図 1 は 0.80%、4 章の本文は 0.85%（論文の中で食い違う） | 両方を読んだ。どちらでも成り立つ「1% 未満」と書いた | 一致（食い違いは報告） |
| 同上 | 「当てる手当て」の列 | 一次資料に無い | 列の見出しと根拠の行に「本ガイドの考え」と書いた | 本ガイドの考えとして載せた |
| 巻き取り：伝わらない依頼が、任せる形を崩す | 短い指示で、下の段が課題を取り違え、同じ調査を重複した | Anthropic の記事「simple, short instructions like 'research the semiconductor shortage,' … subagents misinterpreted the task or performed the exact same searches as other agents」 | 該当の段落を読んだ | 一致 |
| 同上（ノート） | 1 つは 2021 年の自動車向けの不足、2 つは 2025 年の供給網を重ねて調べた | 同じ段落「one subagent explored the 2021 automotive chip crisis while 2 others duplicated work investigating current 2025 supply chains」 | 同上 | 一致 |
| 同上 | 巻き取りまでの流れ、兆候 | 一次資料に無い。メモ 03 の 3 章 a、付録 A の第 6 部 | 根拠の行に「本ガイドの見立て」と書いた | 本ガイドの考えとして載せた |
| 同上 | 巻き取りの頻度を測った研究は見つかっていない | メモ 03 の 3 章 a と 6 章。書き手が開いた MAST・Anthropic・Cognition・LangChain にも無い | 開いた資料を読んだ範囲で確かめた | 載せた（「見つかっていない」と書いた） |
| 同上 | 書籍：内部の障害の原因に、指示のあいまいさ | メモ 10 の対応表（12.5.3、p.285） | 対応表から引いた | 一致（本文は未確認） |
| 黙った引き取り：不調を 2 種類に分けて扱う | 直接測った研究は見つかっていない | メモ 03 の 3 章 b と 6 章、AUTHORING の 6 | 面のリードに書いた | 載せた |
| 同上 | 近い型：役割の仕様に従わない 1.5% | MAST 図 1「1.2 Disobey Role Specification (1.50%)」、4 章「agent roles (FM-1.2, 1.5%)」 | 図と本文の両方に印刷されていることを見た（引き算ではない） | 一致 |
| 同上 | 環境の不調・作業の不調の分け方と扱い | 一次資料に無い。付録 A の 3.6 | 根拠の行に「本ガイドの考え」と書いた | 本ガイドの考えとして載せた |
| 同上 | 書籍は、失敗した役割をほかが引き継げることを利点として書く。切り替えの判断は記録に残す | メモ 10 の対応表（2.8.2 p.29、8.2 p.179、10.6.4 p.234）と 3 章の 6 | 対応表から引いた。「引き継ぎは利点、黙って行うことが問題」と書いた | 一致（本文は未確認） |
| 引き取ってよい条件を、先に決めておく | 3 つの条件、人の承認の要否、引き取らない場面 | 一次資料に無い。付録 A の 3.1 | リードと根拠の行に「本ガイドが置いた初期値」「測られていない」と書いた | 本ガイドの考えとして載せた |
| 同上 | 例：1 ファイル、10 行以内、検証コマンド 1 つ | 付録 A の 3.1 と第 7 部（初期値。未実測） | 付録と照らした | 一致 |
| 人には、聞きすぎても、聞かなすぎてもいけない | 聞く・聞かないの分け方 | 一次資料に無い。付録 A の 3.7 | 根拠の行に「本ガイドの考え」と書いた | 本ガイドの考えとして載せた |
| 同上 | 「確認を求めない」型は 6.8% | MAST 図 1「2.2 Fail to Ask for Clarification (6.80%)」 | 図 1 を読んだ | 一致 |
| 同上 | 聞きすぎを直接測った研究は見つかっていない | メモ 03 の 3 章 e。条件の違う値を探し、下の行の報告を見つけた | 面に「見つかっていない」と書き、ノートに条件の違う値を書いた | 載せた |
| 同上（ノート） | 最も複雑な課題では、Claude Code が確認のために止まる回数は、人が割り込む回数の 2 倍を超える | Anthropic の報告「On the most complex tasks, Claude Code stops to ask for clarification more than twice as often as humans interrupt it」 | ページを取得して読んだ | 一致 |
| 同上（ノート） | 同じ報告は、不要な質問が含まれるかもしれないと断っている | 同じ報告「Claude may not be stopping at the right moments, it may ask unnecessary questions」 | 同上 | 一致 |
| 同上 | 書籍：あいまいなら推測せずに聞く。一度に多く聞かない | メモ 10 の対応表（3.4.2、p.59〜60） | 対応表から引いた。「考え方として」と書いた | 一致（本文は未確認） |
| 書く仕事は 1 本にし、並列にするのは読む仕事 | Cognition（2025-06）：行動は暗黙の決定を含み、食い違う決定は悪い結果を生む | 記事「Principle 2: Actions carry implicit decisions, and conflicting decisions carry bad results」。日付 2025.06.12 | ページを取得して読んだ | 一致 |
| 同上 | LangChain（2025-06）：読む行動は、書く行動より本質的に並列にしやすい | 記事「read actions are inherently more parallelizable than write actions」。`datePublished` 2025-06-16 | 同上 | 一致 |
| 同上 | Cognition（2026-04）：働いたのは、書き込みを 1 本に保つ形 | 記事「setups where multiple agents contribute intelligence to a task while writes stay single-threaded」。日付 2026.04.22 | 同上 | 一致 |
| 同上 | 構成を比べて測った結果ではない（各社の経験の記事） | 3 本とも、構成を比べる実験を示していない（Cognition の 2026 年の記事には自社の製品の数字があるが、構成の比較ではない） | 3 本の本文を読んだ | 一致 |
| 同上 | 図（読む仕事を並列、書き手は 1 つ） | 3 本の記事の主張を図にしたもの。図そのものは一次資料に無い | 根拠の行は記事 3 本 | 本ガイドの整理として載せた |
| 実測のない心配は、自分の環境で数える | 3 つの心配は、直接測った研究が見つかっていない | メモ 03 の 6 章、付録 A の第 6 部、AUTHORING の 6 | 面に「2026-12 に調べた範囲」「無いと確かめたわけではない」と書いた | 載せた |
| 同上 | 近い型の値：1.5%、8.2%、9.1%、6.8% | MAST 図 1（1.2、3.2、3.3、2.2） | 図 1 を読んだ | 一致 |
| 同上 | 自分の環境で数えるもの | 一次資料に無い。メモ 03 の 6 章の候補 | 根拠の行に「本ガイドの考え」と書いた | 本ガイドの考えとして載せた |
| 兆候と扱いを、崩れる前に決めておく | まとめ（44.2%、32.3%、23.5% ほか） | 上の各行 | 面とノートの数を、上の行と照らした | 一致 |

載せるのをやめたこと・変えたこと：

- Cognition の 2026 年の記事の数字（見直し役が 1 つの PR あたり平均 2 件の不具合を見つけ、約 58% が重大）は、一次のページで確かめられた（「Devin Review catches an average of 2 bugs per PR, of which roughly 58% are severe」）。ただし、この Part の主張（書くのは 1 本）の証拠ではなく、自社の製品での値なので、面にもノートにも載せていない
- 区分どうしの相関（0.17〜0.32。付録 E）は確かめられたが、「1 つの対策で全体は直らない」は論文の文ではないので載せていない
- 上位の型の割合の合計は、論文に印刷されていない足し算なので載せていない
- LangChain の記事の著者名は、ページで確かめていないので書いていない
- 題を 2 つ変えた。8-3「…委譲を崩す」→「…任せる形を崩す」（用語の規則）。8-9「兆候を決めておけば、崩れる前に気づける」→「兆候と扱いを、崩れる前に決めておく」（気づけるかどうかは測られていない）

一次資料と、構成案・メモの食い違い（直さずに列挙）：

- メモ 03 は FM-1.2 の 1.5% を「区分の合計からの逆算。未確認」とするが、v3 では図 1 と 4 章の本文の両方に 1.5%（図は 1.50%）と印刷されている
- 論文の中で、FM-2.4（情報を出さない）は図 1 が 0.80%、4 章の本文が 0.85%。メモ 03 は 0.8%
- メモ 03 は対象を「1,600 件超」と書く。v3 の本文と図 1 は 1,642 件（要旨は「1600+」）
- メモ 03 は Who&When の採択を「未確認」とするが、PDF に ICML 2025（PMLR 267）とある
- メモ 03 は Cognition の 2026 年の記事の月と数字を「未確認」とするが、ページに 2026.04.22 と数字がある
- Kiro の文書は会話の ID を「UUID」と書く。実機の記録（メモ 01a）では `sess_…` の形だった（面には書いていない）
