# 任せて、確かめる ― AI コーディングエージェントの階層オーケストレーション（ガイド）

新任のテックリーダーに向けた、根拠つきのスライド資料（114 枚、2026 年 12 月時点）と、Claude Code に渡して使う指示書。

- Web 版（発表者ノートつき）：<https://takenori-kusaka.github.io/agent-orchestration-guide/>
- Docswell：<https://www.docswell.com/s/takenori_kusaka/58NXNY-2026-12-03-090834>
- スライド（PDF）：[slides/agent-orchestration-guide.pdf](slides/agent-orchestration-guide.pdf)
- スライド（PowerPoint、発表者ノートつき）：[slides/agent-orchestration-guide.pptx](slides/agent-orchestration-guide.pptx)
- 付録 A　指示書：[appendix/A_leader-member-instructions.md](appendix/A_leader-member-instructions.md)（Claude Code のセッションをリーダーに格上げし、手を動かす作業を Kiro CLI のメンバーへ任せる構成へ移すための、移行手順とリーダーの行動規範）

## 何の資料か

役割ごとに並列で動く AI コーディングエージェントのセッション（例：Claude Code）を、「リーダー（頼む・確かめる・渡す）」と「メンバー（別の契約の利用枠で手を動かす作業）」の階層に組み替える。利用枠の消費と成果物の品質を両立させるための、**設計と運用の判断の材料**をまとめた。

マルチエージェント一般の解説ではない。公式文書・論文・公開された事例を根拠に、「何を任せ、何を任せないか」「リーダーは何を確かめるか」「やり直しをどう収束させるか」「人はどこで関わるか」を扱う。

結論を先に言うと、こうなる。

- 試算では、リーダーの側の消費は 5〜10 分の 1 になる（公開された実測 1 件は約 27% 減）。全体のトークンが減るかは条件しだい
- 同じモデルに任せても、答えは賢くならない。品質は、リーダーが自分で動かして確かめることで保つ（効果は、この資料では測っていない）
- 人が決める場面（主なもの）は、課題と背景を渡す、大きな課題の計画を承認する、取り消しにくい操作（マージ・公開・削除）、お金（支払い）と認証（ログイン）

## 読者

- スライド：新任のテックリーダー。AI コーディングエージェントを 1 つ使ったことがある人。用語は初めて出る枚で説明する
- 付録 A：すでに複数のセッションを運用している人と、その環境で動く Claude Code

## 構成（12 Part）

| Part | 題 | 枚数（扉を含む） |
| --- | --- | --- |
| 0 | この資料の使い方 | 6 |
| 1 | 利用枠はなぜ 2 日で尽きるのか | 9 |
| 2 | 階層に組み替える | 11 |
| 3 | 任せる・任せないの境目 | 9 |
| 4 | 依頼を設計する | 10 |
| 5 | 検証を設計する | 10 |
| 6 | 役割ごとの受け入れ基準 | 10 |
| 7 | やり直しを収束させる | 8 |
| 8 | 失敗の型とアンチパターン | 10 |
| 9 | モデルと CLI の組み合わせ | 10 |
| 10 | 人が関わる場所と権限 | 13 |
| 11 | 導入して見直す | 8 |

Part 0 の枚数は表紙を、Part 11 は最終ページを含む。題の一覧は [slides/guide/slide-list.md](slides/guide/slide-list.md)。

## 根拠の読み方

各スライドの下の行が根拠。ラベルは 3 つ。

- **公式・論文**：製品の公式の文書（確かめた月つき）、論文（査読前のものはそう書く）
- **事例・本ガイド**：各社の技術記事、事故の報告、体験談（多くは自己申告）。この資料による組み立ては「本ガイドの考え」「本ガイドの試算」と書く
- **書籍**：『実践 AIエージェント開発』（Albada 著、オライリー・ジャパン、2026）の章・節・印刷ページ。一般論として借りるだけのときは「（考え方として）」

## 限界（使う前に読んでほしいこと）

- **効果は測っていない。** この回はケーススタディ（実測）を作っていない。リーダーの利用枠がどれだけ減るか、質が保てるかは、試算と他者の研究からの推論で、この構成そのものを測った結果ではない
- **試算は例示。** 重みに API の単価の比を代わりに使っている。定額の契約の利用枠が何をどの重みで数えるかは、公表されていない。仮定を変えると値が動く（スライドに仮定と幅を書いた）
- **実機で確かめたのは小さな範囲。** Kiro CLI 3.8.1（Windows 11、無料プラン、モデルは claude-haiku-4.5）で、小さな課題 1 件（README の誤字 4 か所の修正）を使い、起動・再開・禁止の規則・打ち切りを 1 回ずつ。記録は [research/notes/01a_kiro-cli-local-check.md](research/notes/01a_kiro-cli-local-check.md)
- **論文の数字は、特定の枠組み・課題・モデルでの測定。** Claude Code と別の製品の CLI の組み合わせを直接測った研究は、調べた範囲では見つかっていない。「リーダーが黙って作業を引き取る」「メンバーだから雑になる」「人に聞きすぎる」を直接測った研究も見つかっていない
- **製品の仕様・料金・規約は 2026 年 12 月に読んだもの。** 変わりうる。規約の本文は読み切れていない。会社で使う前に、規約と社内の決まりを人が確かめてほしい
- 人の職業上の標準（完成の定義、レビューの指針など）を AI のメンバーに当てはめているのは、この資料の考えである

## リポジトリの中身

| 場所 | 中身 |
| --- | --- |
| `slides/` | 書き出した PDF と PowerPoint |
| `slides/guide/deck/` | スライドの原稿（Part ごと）。`slides/guide/deck.json` が題材の設定。面に書く語と言い回しは `slides/guide/plain-terms.md` |
| `slides/guide/reviews/` | 書き手が一次資料で確かめた記録（`verify_pNN.md`）、別の担当の点検と対応の記録（事実の照合・読者役・見た目。2 回と最終確認）。3 版への書き直しの記録（`revise_pNN.md`）と、その点検（`reader-v3-*.md`、`fc-v3-*.md`） |
| `appendix/` | 付録 A　指示書 |
| `research/` | 依頼の整理（brief）、計画、調査メモ（`notes/`。初版で、誤りと「未確認」が残る。スライドは一次資料で確かめ直した）、付録の点検の記録 |
| `docs/` | Web 版（GitHub Pages 用） |
| `.claude/skills/slide-deck/`、`scripts/`、`brand/`、`lint/`、`tools/` | スライドの道具（生成器・検査・書き方の規則は、スキル `slide-deck` の写し） |

## 作り方

```bash
npm ci
npm run skills:check                            # スキルの写しが、写した版の記録（manifest.json）と一致するか
node .claude/skills/slide-deck/scripts/build.mjs guide --check     # .tmp/slides/guide/guide.pptx
node .claude/skills/slide-deck/scripts/check.mjs guide             # 密度・型の偏り・色などの検査
powershell -File .claude/skills/slide-deck/scripts/qa.ps1 -Topic guide       # はみ出しと重なり（PowerPoint が要る）
powershell -File .claude/skills/slide-deck/scripts/export.ps1 -Topic guide   # PDF と PNG
python tools/build_web_slides.py                # docs/ に Web 版
```

道具の出どころ：スライドの生成器・検査・書き方の規則は、[kusaka-ai-skills](https://github.com/Takenori-Kusaka/kusaka-ai-skills) のスキル `slide-deck` の写し（`.claude/skills/slide-deck/`。写した版は `.claude/skills/manifest.json`。写しは、このリポジトリで直さない。写しとのずれは `npm run skills:check`（`scripts/skills-check.mjs`）が、kusaka-ai-skills を取りに行かずに、記録のファイルごとの SHA-256 と比べて検査する）。表現と開示の型（`lint/policies/`）は publishing-hub から、見た目のトークンと書体（`brand/`）は [kusaka-brand](https://github.com/Takenori-Kusaka/kusaka-brand) 0.2.0（baccc9d）から複製した。Web 版のスクリプトは data-intensive-design-guide の `tools/build_web_slides.py` をもとにした。

## ライセンス

文章とスライドは [CC BY 4.0](LICENSE-CONTENT.md)、コードは [MIT](LICENSE)。書体は `brand/fonts/` の各 LICENSE（OFL 1.1）。引用・要約した論文・記事・製品資料の権利は、それぞれの著者と発行元にある。

## 生成 AI の利用

この資料は、生成 AI（Claude）を使って調査・執筆し、別の担当（同じく生成 AI）による点検と、著者の確認を経ている。
