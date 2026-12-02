# Part 5「検証を設計する」確かめたことの記録

確認日：2026-12-03。一次資料は、この日にページ本文（arXiv は HTML 版の全文）を取得して該当箇所を読んだ。書籍は `research/notes/10_book-albada.md` の対応表から引いた（本文は開いていない）。「結果」は、一致・直した・載せるのをやめた。

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 5-1 観測された失敗の 23.5% は、検証で起きていた | 検証の区分の 3 つの型：早すぎる終了 6.2%、検証なし・不十分 8.2%、誤った検証 9.1% | https://arxiv.org/html/2503.13657v3 4 章 FC3 の段落「premature termination (FM-3.1, 6.20%), no or incomplete verification (FM-3.2, 8.20%), or incorrect verification (FM-3.3, 9.10%)」 | 本文を読んだ | 一致 |
| 5-1 | 23.5% | 同上。区分の合計は図 1（画像）にあり、本文の文字には無い。3 つの型を足すと 6.2+8.2+9.1＝23.5。ほかの区分も足して確かめた（FC1：11.8+1.5+15.7+2.8+12.4＝44.2、FC2：2.2+6.8+7.4+0.85+1.9+13.2＝32.35、全体で 100.05） | 本文の値を足した。図の画像の数字は読めていない | 一致（足し算による） |
| 5-1 | 何の割合か：失敗する率ではなく、見つかった失敗の印に占める分 | 同上。図 1 の説明「The percentages shown represent the prevalence of each failure mode and category as observed in our analysis of 1642 MAS execution traces」。全部の型を足すと約 100% | 説明文を読み、合計を確かめた | 一致。面に「失敗する率ではない」と書いた |
| 5-1 | 7 つの枠組み、実行記録 1,642 件、14 の型 | 同上。1 章「1642 annotated execution traces」、要旨「7 popular MAS frameworks」「14 unique modes」 | 本文を読んだ | 一致 |
| 5-1 | 印は LLM の判定器が付けた。人の専門家の判定と照らして確かめた | 同上。3.3 節「LLM-as-a-Judge pipeline (LLM annotator) … OpenAI's o1 model」「accuracy 94%, Cohen's Kappa of 0.77」、4 章「For MAST-Data, our LLM annotator identifies MAST failure modes in each trace」 | 本文を読んだ | 一致（94%・0.77 は面に載せていない） |
| 5-1 | 検証役を置いた枠組みでも、コンパイルが通るかを見るだけの浅い確認が多かった | 同上。FC3 の次の段落「many existing verifiers perform only superficial checks … such as checking if the code compiles or if there are leftover TODO comments」「the presence of a verifier is not a silver bullet」 | 本文を読んだ | 一致 |
| 5-1 | 著者の所属（カリフォルニア大学バークレー校など。ノート） | 同上。著者の所属の欄「UC Berkeley」 | 本文を読んだ | 一致 |
| 5-1 | 掲載先：NeurIPS 2025 Datasets & Benchmarks | https://neurips.cc/virtual/2025/poster/121528 （「Datasets & Benchmarks」「2025 Spotlight Poster」）。arXiv の版 3 は 2025-10-26 | ページを読んだ | 一致 |
| 5-2 自分の出力は、甘く見える | 要約の評価で、GPT-4・GPT-3.5・Llama 2 が、自分の要約を他のモデルや人の要約より高く評価した | https://arxiv.org/html/2404.13076v1 1 章「On two summarization tasks, LLMs (GPT-3.5 Turbo, GPT-4, and Llama 2) disproportionately favor summaries written by themselves over those by other LLMs and from humans」 | 本文を読んだ | 一致。面はモデル名を「OpenAI と Meta の 3 つのモデル」とした（検査 SL14 のため。ノートに名前） |
| 5-2 | 自分の出力を見分ける力が強いほど、ひいきも強い | 同上。要旨「By fine-tuning LLMs, we discover a linear correlation between self-recognition capability and the strength of self-preference bias」 | 要旨と図 1 の説明を読んだ | 一致（微調整での実験であることはノートに書いていない。面は「強かった」とだけ） |
| 5-2 | 掲載先：NeurIPS 2024 | https://proceedings.neurips.cc/paper_files/paper/2024/hash/7f1f0218e45f5414c79c0679633e47bc-Abstract-Conference.html 「Advances in Neural Information Processing Systems 37 (NeurIPS 2024) Main Conference Track」 | ページを読んだ | 一致 |
| 5-2 | 同じ誤りでも、自分の出力にあると、正解にたどり着く割合が平均 64.5% 低かった。推論型でない 14 のモデル | https://arxiv.org/html/2507.02778v3 要旨「Testing 14 open-source non-reasoning models reveals a 64.5% Self-Correction Blind Spot」、3 章の式 (1)：盲点＝1 −（自分の誤りのときの正解の割合）÷（利用者の誤りのときの正解の割合） | 式を読み、言い方を式に合わせた | 直した（メモの「64.5% の盲点」を、何と比べた値かが分かる文にした） |
| 5-2 | 課題は、誤りを入れた算数・数学など | 同上。1 章「task complexities ranging from trivial arithmetic to multi-step mathematical reasoning」、データは SCLI5、GSM8K-SC、PRM800K-SC | 本文を読んだ | 一致 |
| 5-2 | 推論型のモデルでは、盲点は小さいか、逆 | 同上。4.4 節「Reasoning models exhibit a small, even negative, Self-Correction Blind Spot」 | 本文を読んだ | 一致 |
| 5-2 | 査読の状況：arXiv の版 3（2026-08-02）の備考に「Accepted to COLM 2026」 | https://arxiv.org/abs/2507.02778 の Comments 欄 | ページを読んだ | 直した（依頼とメモは「査読前」。一次資料に採択の記載があるので、根拠の行を「COLM 2026 採択と記載」とした。会議のページでは確かめていない） |
| 5-2 | 書籍：目で見る・勘に頼る確かめ方は思い違いを生む | メモ 10 の対応表（9.1.2、p.206〜207） | 対応表から引いた | 一致（考え方として） |
| 5-3 報告は申告として読み、自分で実行して確かめる | 4 つの順（報告を読む → 差分を読む → 自分で実行する → 完了条件と照らす） | `appendix/A_leader-member-instructions.md` 3.4 節の 1〜5 | 付録を読んだ | 一致。本ガイドの考えと面・根拠の行に書いた |
| 5-3 | 公式の手引き：証拠（実行したコマンドと出力）を出させる。出力を読むほうが、再実行より速い | https://code.claude.com/docs/en/best-practices 「Give Claude a check to run」の節「ask Claude for evidence: the command it ran and its output … reading the output is faster than rerunning the check yourself」 | 本文を読んだ | 一致。人が Claude に頼む場面の記述なので、注記のラベルに範囲を書いた |
| 5-3 | 書籍：確かさの点数を申告させ、低ければ人へ上げる方法を勧める。9 章は実行の跡で判定する | メモ 10 の 3 章の 5（p.250〜251、p.214） | 対応表から引いた | 一致。隠さず注記に並べた |
| 5-4 確かめる関門のない並列は、誤りの増幅が最大だった | 係数：単独 1.0、中央 4.4、ハイブリッド 5.1、分散 7.8、独立 17.2 | https://arxiv.org/html/2512.08296v3 4 章「single-agent (Aetrace=1.0), centralized (Aetrace=4.4), decentralized (Aetrace=7.8), hybrid (Aetrace=5.1), and independent multi-agent (Aetrace=17.2)」、表 5 | 本文を読んだ | 一致 |
| 5-4 | 作業の記録からの推定。課題の成否で測る別の指標では約 1.1〜1.3 倍 | 同上。3 章「trace-level error amplification factor … estimated from execution-trace token analysis」「Aetask≈1.1–1.3 vs. Aetrace≈4–17」 | 本文を読んだ | 直した（メモと構成案には、この条件が無かった） |
| 5-4 | 回帰では、この係数は成績の差を有意に説明しなかった | 同上。4 章「neither the main effect of error amplification (β=0.014, p=0.658) nor its interaction with tool count … reaches statistical significance」 | 本文を読んだ | 直した（題を「関門がないと増幅した」から、測られた事実に合わせた） |
| 5-4 | 中央＝まとめ役が確かめてから集める。独立＝やり取りせず、結果を集めるだけ | 同上。3 章「Independent: agent-to-aggregator only, no peer communication」、4 章「sub-agent outputs pass through an orchestrator that cross-checks reasoning steps before aggregation」 | 本文を読んだ | 一致 |
| 5-4 | 6 つの評価課題、260 の構成、同じ道具と計算量。版 3 は 2026-04-08。査読前 | https://arxiv.org/abs/2512.08296 （版の履歴、要旨。備考欄に掲載先の記載なし） | ページを読んだ | 一致 |
| 5-4 | 版で数値が違う（ノート） | Google Research のブログ https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/ は R²=0.513・+80.9%、arXiv 版 3 は R²=0.373・+80.8%。17.2 倍と 4.4 倍は両方にある | 両方を読んだ | 一致 |
| 5-5 効果が測られた手段は、役の分離・実行・台帳の 3 つ | AgentCoder：テストの正確さ 61.0% → 87.8%（HumanEval。1 つの役に両方 対 役を分ける） | https://arxiv.org/html/2312.13010v3 4.7 節、表 6「Single Agent 61.0 / 51.8、Multiple Agents 87.8 / 89.9」。GPT-3.5-turbo | 本文を読んだ | 直した（メモは 61.0% を「プログラマ単独の成績」と書いていたが、テストの正確さの値） |
| 5-5 | AgentCoder：テストを書く役にはコードを見せない | 同上。1 章「AgentCoder generates tests without seeing the whole code snippet」 | 本文を読んだ | 一致 |
| 5-5 | AgentCoder は査読前 | https://arxiv.org/abs/2312.13010 （版 3、2024-05-24。備考欄は「24 pages, 12 figures」だけ） | ページを読んだ | 一致（掲載先の記載が無いので「査読前」） |
| 5-5 | MetaGPT：実行の結果で直す仕組みで、正答率 +4.2 ポイント（HumanEval） | https://arxiv.org/html/2308.00352v7 4 章「adding executable feedback into MetaGPT leads to a significant improvement of 4.2% and 5.4% in Pass@1 on HumanEval and MBPP」、1 章「5.4% absolute improvement on MBPP」 | 本文を読んだ | 一致（絶対値の差なので「ポイント」） |
| 5-5 | MetaGPT は ICLR 2024 | https://iclr.cc/virtual/2024/oral/19756 （「2024 Oral」） | 検索結果のページの記載で確かめた | 一致 |
| 5-5 | Magentic-One：台帳を外すと成績が 31% 低下（GAIA の検証用の課題）。まとめ役が毎回問う 5 つ | https://arxiv.org/html/2411.04468v1 5 章「without the full ledgers, performance drops by 31%」、3 章「Is the request fully satisfied」「Is the team looping or repeating itself?」「Is forward progress being made?」 | 本文を読んだ | 一致。比べた相手は、台帳・計画・進み具合の確認をすべて持たない司会役（AutoGen の GroupChat）。arXiv のみなので「査読前」 |
| 5-5 | Anthropic：役を分けただけでは甘さは消えず、評価役を厳しく調整するほうが扱いやすい | https://www.anthropic.com/engineering/harness-design-long-running-apps （2026-03-24）「The separation doesn't immediately eliminate that leniency on its own … tuning a standalone evaluator to be skeptical turns out to be far more tractable」 | 本文を読んだ | 一致 |
| 5-5 | 書籍：見る役（品質ゲート）と、置く価値のある条件 | メモ 10 の対応表（8.3.4、p.181、183） | 対応表から引いた | 一致 |
| 5-6 テストが通ることは、受け入れられることではない | テストを通った AI の PR の約半分は、保守者がマージしないと判断 | https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/ 要約「roughly half of test-passing SWE-bench Verified PRs … would not be merged into main by repo maintainers, even after adjusting for noise」 | 本文を読んだ | 一致（メモは原典の URL を確かめられていなかった。今回開けた） |
| 5-6 | 保守者 4 人、3 つのリポジトリ（scikit-learn 2 人、Sphinx、pytest）、AI の PR 296 件 | 同上。「4 active maintainers from 3 SWE-bench Verified repositories review 296 AI-generated pull requests」 | 本文を読んだ | 一致 |
| 5-6 | 人が書いたマージ済みの変更でも、通ったのは 68%。補正した値 | 同上。「about 68% of golden patches are indeed merged by our maintainers」「We report all our scores as % of golden baseline」 | 本文を読んだ | 一致 |
| 5-6 | 1 回だけの提出。モデルは 2024 年半ば〜2025 年後半。理由は、コードの質・ほかのコードを壊す・中心の機能の誤り | 同上。要約と「Reasons for Rejection」。保守者は CI を使えず、テストの要件は見ないよう頼まれている | 本文を読んだ | 一致（CI なしの条件は面に載せていない） |
| 5-6 | 査読のない研究ノート。著者は能力の限界を主張しない | 同上。冒頭「Notes are unpolished research updates … have gone through less review」、要約「we do not claim that this represents a fundamental capability limitation」 | 本文を読んだ | 一致 |
| 5-6 | メモの「採用率は自動採点より約 24 ポイント低い」 | 同上「about 24.2 percentage points (standard error: 2.7)」 | 本文を読んだ | 載せるのをやめた（数は 1 つに絞った。値は一致） |
| 5-7 検証の強さは、リスクで変える | ISTQB：リスクの分析が、テストの徹底の度合いと範囲に影響する | https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf 5.2.3「Product risk analysis may influence the thoroughness and test scope」 | PDF を文字にして読んだ | 一致 |
| 5-7 | IEEE 1012：検証の要求を、完全性のレベルごとに定める | https://standards.ieee.org/ieee/1012/7324/ （IEEE 1012-2024 の公開の要旨）「V&V life cycle process requirements are specified for different integrity levels」 | 公開の要旨だけを読んだ。規格の本文は有償で開いていない | 一致（要旨が支える範囲だけ） |
| 5-7 | IEEE 1012 の独立性（技術・管理・資金の 3 面） | 規格の本文（附属書）は開けなかった | — | 載せるのをやめた。独立性は ISTQB 1.5.3 で読んだが、この枚には使っていない |
| 5-7 | Google：全行を見ないときは、見た範囲を書く | https://google.github.io/eng-practices/review/reviewer/looking-for.html 「Exceptions」「note in a comment which parts you reviewed」 | 本文を読んだ | 一致（複数のレビュー担当がいる場合などの例外の記述） |
| 5-7 | 3 段の分け方 | 一次資料に無い | — | 本ガイドの考えと面に書いた |
| 5-7 | 書籍：人が入る条件を、リスクの高さなどで先に決める | メモ 10 の対応表（13.3.3、p.301〜302） | 対応表から引いた | 一致（考え方として） |
| 5-8 承認の記録には、確かめた事実を書く | 記録の例（コマンド、終了コード、件数、判定） | `appendix/A_leader-member-instructions.md` 3.4 節の台帳の型と末尾の 1 文 | 付録を読んだ | 一致。数字とコマンドは例と、ノートに書いた |
| 5-8 | 公式の手引き：「All tests pass」だけでは分からない。証拠を求める | https://code.claude.com/docs/en/best-practices 「"All tests pass" on its own tells you very little」 | 本文を読んだ | 一致 |
| 5-9 リーダーの価値は、検証にある | まとめ。新しい事実は無い | この Part の各行 | — | 一致 |

行数：48。

## 載せるのをやめたもの

- Cognition 2026 の「1 PR あたり約 2 件、58% が重大」（メモ 03）。一次のページを開いていない
- Weng ほか（同調）、Zhang ほか（Who&When）。この Part の主張に要らない
- IEEE 1012 の独立性の 3 面。規格の本文を開けなかった
- MAST の旧版の割合（41.8%／36.9%／21.3%）と、枠組みごとの失敗率

## 一次資料が、構成案・メモと食い違った点（直さずに列挙）

1. Tsui 2025 は、arXiv の版 3 の備考に「Accepted to COLM 2026」とある。依頼とメモ 03 は「査読前」
2. Kim ほかの 17.2 倍と 4.4 倍は、作業の記録から推定した係数。課題の成否で測る指標では約 1.1〜1.3 倍で、著者の回帰ではこの係数は有意でない。構成案の題「検証の関門がないと、誤りは増幅した」は強すぎるので、題を変えた
3. AgentCoder の 61.0% は、メモ 05 の「プログラマ単独」ではなく、1 つの役にコードとテストの両方を書かせたときのテストの正確さ
4. メモ 05 の MAST の行は旧版の割合（41.8%／36.9%／21.3%、200 件超）。版 3 は 44.2%／32.3%／23.5%、1,642 件（メモ 03 は版 3）
5. Claude Code の公式の手引きは「出力を読むほうが、自分で再実行するより速い」と書く。構成案 5-3 の「自分で実行して確かめる」は本ガイドの考えで、手引きより厳しい
6. 構成案 5-5 の題は「確かめる者を別にすること」だが、証拠の 3 行のうち分離は 1 行だけ。題を 3 つの手段に合わせた
