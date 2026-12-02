# Part 6「役割ごとの受け入れ基準」確かめたことの記録

確認日：2026-12-03。一次資料は、この日にページ本文（ISTQB は PDF を文字にしたもの）を取得して該当箇所を読んだ。書籍は `research/notes/10_book-albada.md` の対応表から引いた。「結果」は、一致・直した・載せるのをやめた。

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 6-1 完成の定義は、始める前に役割ごとに書く | 完成の定義は、プロダクトに求められる品質を満たした状態の、正式な記述 | https://scrumguides.org/scrum-guide.html 「Commitment: Definition of Done」「a formal description of the state of the Increment when it meets the quality measures required for the product」 | 本文を読んだ | 一致 |
| 6-1 | 満たさない項目は、リリースも、スプリントレビューでの提示もできない | 同上「it cannot be released or even presented at the Sprint Review」 | 本文を読んだ | 一致 |
| 6-1 | 開発者は完成の定義に従うことを求められる。スクラムのチームへの規範 | 同上「The Developers are required to conform to the Definition of Done」、End Note「The Scrum framework, as outlined herein, is immutable … the result is not Scrum」 | 本文を読んだ | 一致（「スクラムのチームへの規範」と面に書いた） |
| 6-1 | 「役割ごとに、依頼の前に」 | Scrum Guide に無い。定義はインクリメントに対するもので、複数のチームでも同じ定義に従うと書く | 本文を読んだ | 直した（点検 A29。Scrum Guide は 1 つの共通の定義を求める：「they must mutually define and comply with the same Definition of Done」。左に Scrum Guide が求めること、右に本ガイドの考えを分けて書いた） |
| 6-1 | ISTQB：終了条件は、完了と言うために何が要るかを定める。アジャイルでは完成の定義と呼ぶことが多い | https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf 5.1.3「Exit criteria define what must be achieved to declare an activity completed」「In Agile software development, exit criteria are often called Definition of Done」 | PDF を読んだ | 一致 |
| 6-1 | Anthropic（1 人の筆者の体験）：書き手と評価役のエージェントが、コードを書く前に「完了」の中身を取り決めた | https://www.anthropic.com/engineering/harness-design-long-running-apps 「the generator and evaluator negotiated a sprint contract: agreeing on what "done" looked like for that chunk of work before any code was written」 | 本文を読んだ | 一致 |
| 6-1 | 書籍：チェックリストで試験と見直しが済んだことを確かめる | メモ 10 の対応表（9.4、p.219） | 対応表から引いた | 一致（考え方として） |
| 6-2 企画：合否を判定できる受け入れ条件があるか | 確かめること 4 つ、証拠 3 つ | `appendix/A_leader-member-instructions.md` 第 4 部の表（プロダクトマネージャーの行）。「受け入れ条件の一覧」はメモ 05 の 3.2 から | 付録を読んだ | 一致。本ガイドの考えと根拠の行に書いた。付録の「質問なしで着手できるか」はリードに置いた |
| 6-2 | ISTQB：良いストーリーはテストできる（INVEST） | 同 PDF 4.5.1「Good user stories should be: Independent, Negotiable, Valuable, Estimable, Small and Testable (INVEST)」 | PDF を読んだ | 一致 |
| 6-2 | ISTQB：受け入れ条件は、明確であいまいさがないこと | 同 PDF 4.5.2「as long as the acceptance criteria are well-defined and unambiguous」 | PDF を読んだ | 一致 |
| 6-2 | シラバスは資格の学習の内容で、義務のある規格ではない | 同 PDF の表題「Certified Tester Foundation Level Syllabus v4.0.1」 | 表題を読んだ | 一致 |
| 6-2 | ノートの例文（検索の結果が 0 件のとき…） | 一次資料に無い | — | 説明のための例と、ノートに書いた |
| 6-2b スクラムマスター：障害に持ち主と次の一手があるか | Scrum Guide 2020：チームの支え方の例として（「serves the Scrum Team in several ways, including」。点検 A32 で「責任」を直した）、進みを妨げるものが取り除かれるようにする。イベントが行われ、前向きで生産的で、時間内に収まるようにする | https://scrumguides.org/scrum-guide.html 「Scrum Master」「Causing the removal of impediments to the Scrum Team's progress」「Ensuring that all Scrum events take place and are positive, productive, and kept within the timebox」 | 本文を読んだ | 一致（責任の一覧からの抜粋） |
| 6-2b | 成果物（進行の整理、障害の一覧、振り返りの記録）、確かめること 3 つ、証拠（数えた元） | `appendix/A_leader-member-instructions.md` 第 4 部（スクラムマスターの行）。Scrum Guide には、障害の一覧の書き方も、事実と解釈の区別も無い | 付録と Scrum Guide を読んだ | 一致。本ガイドの考えと注記・根拠の行に書いた |
| 6-2b | ノートの「元の記録を自分で開いて、数字を何件か照らす」 | 一次資料に無い（Part 5 の「自分で確かめる」の当てはめ） | — | 本ガイドの考え |
| 6-3 開発：小さい差分と、変更を確かめるテストがあるか | 100 行はたいてい妥当、1,000 行はたいてい大きすぎる。厳密な決まりはなく、レビューする人の判断 | https://google.github.io/eng-practices/review/developer/small-cls.html 「There are no hard and fast rules … 100 lines is usually a reasonable size for a CL, and 1000 lines is usually too large, but it's up to the judgment of your reviewer」 | 本文を読んだ | 一致 |
| 6-3 | 200 行でも、50 のファイルにまたがれば大きすぎることが多い | 同上「A 200-line change in one file might be okay, but spread across 50 files it would usually be too large」 | 本文を読んだ | 一致 |
| 6-3 | 1 つのことだけを扱う。関連するテストを同じ変更に入れる | 同上「The CL makes a minimal change that addresses just one thing」「The CL should include related test code」 | 本文を読んだ | 一致 |
| 6-3 | 変更を戻すと、テストは失敗するか | https://google.github.io/eng-practices/review/reviewer/looking-for.html 「Will the tests actually fail when the code is broken?」 | 本文を読んだ | 一致（問いは手引きにある。変更を戻して確かめるやり方は本ガイドの考えと、ノートに書いた。点検 A34） |
| 6-3 | リーダーの手元で通るか。付けさせる証拠 | `appendix/A_leader-member-instructions.md` 第 4 部（開発の行） | 付録を読んだ | 一致。本ガイドの考えとノートに書いた |
| 6-3 | Google の手引きは 1 つの会社の推奨 | https://google.github.io/eng-practices/ （Google's Engineering Practices documentation） | ページを読んだ | 一致 |
| 6-4 PR の説明は、レビューする人の立場で書かせる | 1 行目は、何をしたかの短い要約。それだけで通じること | https://google.github.io/eng-practices/review/developer/cl-descriptions.html 「First Line: Short summary of what is being done」「the first line should stand alone」 | 本文を読んだ | 一致 |
| 6-4 | 本文は、なぜ変えたか、背景、取った方法の弱点 | 同上「Body is Informative … why this is the best approach. If there are any shortcomings to the approach, they should be mentioned」 | 本文を読んだ | 一致 |
| 6-4 | 「バグを修正」は不十分 | 同上「"Fix bug" is an inadequate CL description. What bug? What did you do to fix it?」 | 本文を読んだ | 一致 |
| 6-4 | レビューする人には文脈が無いことが多い | small-cls.html「the reviewer often has no context」 | 本文を読んだ | 一致 |
| 6-4 | どう確かめたか／どこを見てほしいか／影響の範囲と戻し方 | Google の手引きに無い。`appendix/A_leader-member-instructions.md` 第 4 部（開発の行） | 付録と手引きを読んだ | 直した（構成案は 4 項目を 1 つの表にしていた。手引きにある項目と、本ガイドが足す項目に分けた） |
| 6-5 テスト：受け入れ条件から導き、変更の前に失敗するか（点検 A37 で題とリードを変更） | テストのもと（テストベース）を分析して、何をテストするかを決める | ISTQB の同 PDF 1.4.1「Test analysis includes analyzing the test basis to identify testable features」 | PDF を読んだ | 一致 |
| 6-5 | 受け入れ条件は、テストで確かめる条件と見られる | 同 PDF 4.5.2「acceptance criteria may be viewed as the test conditions that should be exercised by the tests」 | PDF を読んだ | 一致 |
| 6-5 | 書く役は、できれば実装と分ける | AgentCoder https://arxiv.org/html/2312.13010v3 4.7 節（HumanEval、GPT-3.5-turbo、テストの正確さ） | 本文を読んだ | 直した（点検 A38。根拠の行に論文名を書き、「できれば」にした） |
| 6-5 | ISTQB は、分けることの欠点も挙げる（詰まり、書いた側の責任感の低下） | ISTQB の同 PDF 1.5.3「Developers may lose a sense of responsibility for quality. Independent testers may be seen as a bottleneck」 | PDF を読んだ | 一致（点検 A38 で面に足した） |
| 6-5 | 動きを変えない整理では、前も後も通ることを確かめる | 一次資料に無い（点検 A37 の指摘による一般的な説明） | — | 本ガイドの考え |
| 6-5 | 動きを変える変更では、変更の前に失敗し、変更の後に通ることを確かめる | Google looking-for.html「Will the tests actually fail when the code is broken?」。流れにしたのは `appendix` 第 4 部とメモ 05 の 3.2 | 本文と付録を読んだ | 一致。流れは本ガイドの考えと書いた |
| 6-5 | あわせて確かめること 3 つ、証拠 3 つ | `appendix/A_leader-member-instructions.md` 第 4 部（テストの行）。「テストのもとにした文書の所在」「直す前に失敗した実行の記録」はメモ 05 の 3.2 | 付録を読んだ | 一致 |
| 6-6 品質保証：見た範囲と、残るリスクが書かれているか | ISTQB：典型的な完了の報告は、計画との差、軽減されていないリスク、直っていない欠陥を含む（「Typical test completion reports include」） | 同 PDF 5.3.2「Deviations from the test plan」「Unmitigated risks, defects not fixed」 | PDF を読んだ | 一致 |
| 6-6 | 確かめること 4 つ、見た範囲・見ていない範囲 | `appendix/A_leader-member-instructions.md` 第 4 部（品質保証・品質管理の行） | 付録を読んだ | 一致。本ガイドの考えと根拠の行に書いた |
| 6-7 AI の利用が進んだチームで、レビューの時間が延びていた | 2025 年版：マージした PR +98%、PR のレビュー時間 +91%、PR の大きさ +154% | https://www.faros.ai/blog/ai-software-engineering （2025-07-23。報告書の要点を事業者が載せたページ）「merge 98% more pull requests, but PR review time increases 91%」「154% increase in average PR size」 | 本文を読んだ。報告書の PDF は登録が要るので開いていない | 一致（報告書そのものではなく、事業者の要点のページで確かめた） |
| 6-7 | 2025 年版：1,255 チーム、1 万人超。AI の利用が最も少ない 2 四半期と最も多い 2 四半期の比較。順位相関 | 同上「Methodology Note」「1,255 teams and over 10,000 developers」「Spearman rank correlation」 | 本文を読んだ | 一致 |
| 6-7 | 2026 年版：マージした PR +16.2%、レビューにかかる時間の中央値 +441.5%、レビューなしのマージ +31.3% | https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways （2026-04-12）「PR merge rate per developer is up 16.2%」「Median time in review is up 441.5%」「Pull requests merged without any review, human or agentic, are up 31.3%」 | 本文を読んだ | 一致（メモには 2025 年版しか無かった。条件の違う値として足した） |
| 6-7 | 2026 年版のレビューの時間の 3 つの値：最初のレビューまでの中央値 +156.6%、平均 +199.6%、中央値 +441.5% | ai-acceleration-whiplash-takeaways「Median time to first PR review is up 156.6%. Average time spent in code review is up 199.6%. Median time in review is up 441.5%」 | 本文を読んだ | 直した（点検 A42。3 つとも表に出した） |
| 6-7 | PR の大きさ（2025 年版 +154%、2026 年版 +51.3%） | https://www.faros.ai/blog/key-takeaways-from-the-dora-report-2025 の比較の表 | 本文を読んだ | 載せるのをやめた（表の行数を保つため。値は一致） |
| 6-7 | 2025 年版は、有意な相関が出た指標だけの報告。2 つの版は対象が違う | ai-software-engineering「Reported only those metrics with data from ≥6 companies and statistically significant correlations」 | 本文を読んだ | 一致（点検 A43・B15 で面に足した） |
| 6-7 | 2026 年版：2.2 万人、4,000 超のチーム。各組織で、AI の利用が最も少ない時期と最も多い時期の比較 | ai-acceleration-whiplash-takeaways「22,000 developers and more than 4,000 teams … tracking metric change between each organization's periods of lowest and highest AI adoption」 | 本文を読んだ | 一致 |
| 6-7 | 事業者のデータ。観察の比較で、原因を確かめた実験ではない | 上の 2 ページの方法の記述（計測の記録の比較と相関）。Faros は開発の計測の製品を売る会社（同ページの「About Faros」） | 本文を読んだ | 一致（「因果ではない」は事業者の文ではなく、方法からの読み） |
| 6-7 | 題の「速く書けるほど、レビューが詰まる」 | 相関の報告で、因果は示されていない | — | 直した（題を、測られたことに合わせた） |
| 6-8 | 「通った」「確認した」は、コマンドと結果が添えられて初めて、確かめる材料になる | 付録 A 第 4 部の共通の項は「事実として扱う」。Part 5 の最低線（リーダーが自分で実行）に合わせて言い直した | 付録を読んだ | 直した（点検 B16） |
| 6-8 基準は人の標準からの当てはめ。効果は測られていない | 断り書き | `appendix/A_leader-member-instructions.md` 第 4 部の前書き「この文書の考え方であり、効果を測ったものではない」 | 付録を読んだ | 一致。「研究が見つからない」とは書いていない（自分では探していないため） |

行数：46。

## 載せるのをやめたもの

- Faros の 2025 年版の「完了タスク +21%」「バグ +9%」、2026 年版の「インシデント +242.7%」「バグ +54%」。この枚の主張（レビューが詰まる）に要らない
- Faros の 2026 年の 3 番目の報告（The Speed Trap）。ページを開いて読んでいない
- IEEE 1012、SLSA、NIST SP 800-53、ISO/IEC 25010、ISO/IEC/IEEE 29119、Conventional Commits、OWASP ASVS（メモ 05 の 3.1）。本文を開いていない、またはこの Part の枚に要らない
- Google の「承認の基準は、完璧ではなく全体の健全さが上がること」。読んで一致を確かめたが、レビューの役割の枚が構成案に無い
- Watanabe ほか、AIDev、DORA、GitClear（メモ 05 の 4.2）。開いていない

## 一次資料が、構成案・メモと食い違った点（直さずに列挙）

1. Scrum Guide の完成の定義は、インクリメントに対する 1 つの定義。構成案 6-1 の「役割ごとに」「始める前に」は Scrum Guide に無い
2. Google の手引きが変更の説明に求めるのは「何を」「なぜ」（と背景・弱点）。構成案 6-4 の「どう確かめたか」「どこを見てほしいか」は手引きに無い
3. Faros には 2026 年版があり、値が大きく違う（マージした PR +98% → +16.2%、レビュー時間 +91% → +441.5%、PR の大きさ +154% → +51.3%）。メモ 05 は 2025 年版だけ
4. Faros の数字は相関の報告。構成案 6-7 の題「速く書けるほど、レビューが詰まる」は因果に読める
5. 付録 A の役割は 5 つ。構成案の Part 6 にスクラムマスターの枚が無かったので、取りまとめ役の指示で 6-2 の次に 1 枚足した
