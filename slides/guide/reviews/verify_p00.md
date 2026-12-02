# Part 0 確かめたことの記録（verify_p00）

確認日：2026-12-03。一次資料は、この日に取得した本文（Claude Code の文書は `.md` 版、ヘルプと記事は HTML を文字にしたもの）を読んで確かめた。書籍は `research/notes/10_book-albada.md` の対応表から引いた（本文の PDF は開いていない）。画像での見た目の確認はしていない（PowerPoint を使う検査は取りまとめ役が行う）。

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 扉 | 大きく減るのはリーダーの枠に載る量。全体が減るかは条件しだい | `research/notes/06` の追記（2026-12-03）、`reviews/p02-review-2026-12-03.md` A10 | 式（自分でやる＝1.5C + 223,125、任せた合計＝0.2C + 314,375）に C＝6 万・10 万を入れて計算し直した（313,125→326,375、373,125→334,375） | 一致（本ガイドの試算） |
| 0-1 実作業を別の枠へ移し… | 会話は毎回、全体が送られる | https://code.claude.com/docs/en/costs 「Why usage climbs in a long session」Long context：「Claude Code sends your full conversation with every request」 | 本文を読んだ | 一致 |
| 0-1 | 同じ製品のサブエージェントは、同じ利用枠を使う | https://code.claude.com/docs/en/best-practices 「they count against the same usage as your main conversation」。costs「The subagent's own requests still draw on your usage」 | 本文を読んだ | 一致 |
| 0-1 | 任せても答えは賢くならない | best-practices の表：「Handing the same task to a subagent doesn't make the answer any better」。同じ製品のサブエージェントについての記述 | 本文を読んだ | 一致（範囲は同じ製品のサブエージェント。ノートに「サブエージェントについて」と書いた） |
| 0-1 | 質はリーダーの検証で保つ／枠を分けるには別の契約が要る | 一次資料に無い | ― | 本ガイドの考え・読み、と根拠の行とノートに書いた |
| 0-1 注記 | 試算の仮定（30 往復、リーダーの文脈 6 万トークン） | `research/notes/06` 5.1 の表（n＝30、C＝60,000） | メモの値と照合 | 一致（試算（例示）の注記つき） |
| 0-1 リード | 利用枠（契約で一定期間に使える量） | AUTHORING.md の用語の表 | 照合 | 一致 |
| 0-2 人の下に… | 役割の例（企画・開発・テスト・品質保証）、リーダー＝もとの役割のセッション、メンバー＝別の製品の CLI・別の契約 | `research/brief.md` 論点 2・5、outline の Part 6 | 照合 | 一致（本ガイドの整理、と根拠の行に書いた。brief の PM／スクラムマスターは「企画」1 つにまとめ、図の役割は例、と面に書いた） |
| 0-2 | AI の階層は 2 段、人を入れて 3 つの段 | AUTHORING.md の用語の表 | 照合 | 一致 |
| 0-2 | 人が判定する場面（課題と背景、計画の承認、マージ・公開） | AUTHORING.md 取り違えやすい点 5 | 照合。丹の面は「人」の箱 1 か所だけ | 一致（本ガイドの考え） |
| 0-2 ノート・根拠の行 | 書籍：階層型連携。上位が判断・下位が実行。情報が遅れる、下位が指示待ちになる。上位が成果物を検査する手順は無い | `research/notes/10` 対応表 Part 2 の 8.3.3（p.180〜181）、3 章の 3、4 章の 1 行目 | 対応表を読んだ（本文は開いていない） | 一致（「考え方として」と書いた） |
| 0-3 根拠の行は 3 種類…（点検で題を変えた） | ラベル 3 つ（公式・論文／事例・報告／書籍）と入るもの | `slides/guide/deck.json` の refs、AUTHORING.md「根拠の行」 | 照合 | 一致 |
| 0-3 | 書籍の書誌（Albada 著、オライリー・ジャパン、2026）と性格（アプリを作る人向け。コーディング用の CLI の運用は主題でない） | `research/notes/10` 1 章 | 対応表を読んだ | 一致 |
| 0-3 | 査読前の論文＝専門家の審査をまだ経ていない論文 | AUTHORING.md の用語（「プレプリント」とは書かない）。語の説明は一般的な意味 | 照合 | 一致 |
| 0-4 困りごとから… | 各 Part の題と扱う内容 | `slides/guide/outline.md` の Part 1〜11、`research/plan.md` の表 | 題を 1 つずつ照合 | 直した（点検のあと、表の「読む Part」は番号と短い名前にした。正式な題は各 Part の扉） |
| 0-4 注記・ノート | 付録 A は指示書。Claude Code が環境を調べて読み替え、メンバーの定義とリーダーの規則を作る | `research/brief.md`「成功の基準」、`research/plan.md` Part 0 の結論 | 照合 | 一致（付録 A の本文は今回開いていない） |
| 0-4 注記 | 付録 A の置き場所は appendix/A_leader-member-instructions.md | リポジトリの `appendix/` | フォルダの一覧でファイル名を確かめた | 一致 |
| 0-1 | この資料の例：リーダー＝Claude Code、メンバー＝別の製品の CLI | `research/brief.md`「対象の製品・実装」 | 照合 | 一致 |

## 載せるのをやめたこと

- 「約 10 分の 1」「境目は約 7 万」などの試算の数。Part 0 では数を出さず、仮定つきで Part 2 に任せた
- 書籍の Part 0 の行は「該当なし」なので、0-1、0-4 では書籍を引いていない
