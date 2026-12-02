# 08 書籍候補と組織設計の古典

調査日: 2026-12-03。価格はすべて税込・調査日時点。出版社または書店のページで確かめられなかった欄は「未確認」と書いた。章番号のうち手元の記憶に頼ったものは「5. 未確定・要確認」に挙げた。

## 1. 問い

1. 「人間 → 役割リーダーのセッション（検証・統合・引き継ぎ）→ ワーカーエージェント」という階層の運用を、どの本で裏づけられるか。
2. 組織設計の古典のうち、リーダー／ワーカー構成にそのまま当てはまる概念はどれか。どこで類推が崩れるか。
3. ユーザーが買うべき本はどれか（2〜4 冊）。無料で読める代わりは何か。

結論を先に書く。

- エージェントの本は「1 体のエージェントの作り方」が中心で、階層運用・トークン経済・品質ゲートを正面から扱う章は少ない。いちばん近いのは『実践 AIエージェント開発』（オライリー・ジャパン、2 章・5 章・13 章）。
- 階層運用の骨格は古典のほうが強い。委任と監視は『HIGH OUTPUT MANAGEMENT』、人数と通信コストは『人月の神話』、認知負荷と関わり方は『チームトポロジー』で説明できる。
- 類推が崩れる点は 3 つに集まる。記憶が残らない、複製が安い、誤りが相関する。古典の処方をそのまま移すと、この 3 点で外れる。

## 2. Part A 購入できる本

推奨度: ◎ 買う候補／○ 余裕があれば／△ 今回は不要。

### 2.1 AI エージェント・AI コーディングの本

| 書名 | 著者 | 出版社 | 刊行年月 | 版（日本語版の有無） | 電子版の形式と DRM | 価格 | 購入 URL | 使える論点（章） | 推奨度 |
|---|---|---|---|---|---|---|---|---|---|
| 実践 AIエージェント開発 ―マルチエージェントシステムの設計と実装 | Michael Albada 著、鈴木駿・高山洪銘・山下正浩 訳 | オライリー・ジャパン | 2026-04 | 日本語版（原書 Building Applications with AI Agents） | PDF・EPUB、DRM なし（同社 Ebook Store の方針） | 紙 4,620 円。電子版の価格は未確認 | https://www.oreilly.co.jp/books/9784814401598/ | 2 章「エージェントシステムの設計」（2.6 オーケストレーション、2.7.4 コスト、2.8.2 マルチエージェントアーキテクチャ）、5 章「オーケストレーション」、13 章「人間とエージェントの協働」（13.3.3 エスカレーションの設計と監視） | ◎ |
| AIエンジニアリング ―基盤モデルを用いたAIアプリケーション開発の基礎と実践 | Chip Huyen 著、加賀谷諒・菅野憲也 訳 | オライリー・ジャパン | 2025-11 | 日本語版（原書 AI Engineering） | PDF・EPUB、DRM なし | 未確認 | https://www.oreilly.co.jp/books/9784814401383/ | 3 章「評価方法論」。エージェントと評価パイプラインの章は日本語版の章題を未確認 | ○ |
| バイブコーディングを超えて ―AI時代を生き抜く開発者の未来 | Addy Osmani 著、佐藤直生 訳 | オライリー・ジャパン | 2025-12 | 日本語版（原書 Beyond Vibe Coding、O'Reilly、2025） | PDF・EPUB、DRM なし | 未確認 | https://www.oreilly.co.jp/books/9784814401420/ | 4 章「70%を超えて：人の貢献を最大化する」（4.1.1 アーキテクトになり、編集長になる）、5 章「生成されたコードを理解する：レビュー、改良、所有」。マルチエージェントの章は章番号を未確認 | ○ |
| バイブコーディング 生成AI→チャット→エージェントによる「本番品質のソフトウェア」の未来 | ジーン・キム、スティーブ・イェギ 著、長尾高弘 訳 | 日経BP | 2026-07 | 日本語版（原書 Vibe Coding、IT Revolution、2025-10、384 ページ、紙 32 ドル） | Kinoppy など書店の電子版（DRM あり）。DRM なしの PDF は未確認 | 3,080 円（紙・電子とも） | https://bookplus.nikkei.com/atcl/catalog/26/06/29/02682/ | 複数エージェントを人が監督する働き方。章題は未確認 | ○ |
| LangChainとLangGraphによるRAG・AIエージェント［実践］入門 | 西見公宏・吉田真吾・大嶋勇樹 | 技術評論社 | 2024-11 | 日本語原著 | EPUB（Gihyo Digital Publishing）。PDF の有無と DRM は未確認 | 3,960 円 | https://gihyo.jp/book/2024/978-4-297-14530-9 | 8 章「AIエージェントとは」（8.4 マルチエージェント・アプローチ）、11 章「エージェントデザインパターン」、12 章（12.8 クロスリフレクション、12.9 役割ベースの協調） | ○ |
| 現場で活用するためのAIエージェント実践入門 | 太田真人・宮脇峻平・西見公宏・後藤勇輝・阿田木勇八 | 講談社 | 2025-07 | 日本語原著 | Kindle・BOOK☆WALKER など（DRM あり） | 4,180 円 | https://www.kspub.co.jp/book/detail/5401408.html | 8 章「AIエージェントの評価」（8.4.4 よくあるマルチエージェントに関するエラー）、9 章「AIエージェントの活用」 | ○ |
| AIエージェント開発 / 運用入門［生成AI深掘りガイド］ | 御田稔・大坪悠・塚田真規 | SBクリエイティブ | 2025-10 | 日本語原著 | 未確認 | 3,630 円 | https://www.sbcr.jp/product/4815636609 | 7 章「LangfuseでLLMOpsに挑戦しよう」（コストと実行の観測）、8 章「ガードレールとRagas評価でAIエージェントの品質を高めよう」 | △ |
| 実践Claude Code入門 ―現場で活用するためのAIコーディングの思考法 | 西見公宏・吉田真吾・大嶋勇樹 | 技術評論社 | 2025-12 | 日本語原著 | EPUB（Gihyo Digital Publishing）。PDF の有無と DRM は未確認 | 3,300 円 | https://gihyo.jp/book/2026/978-4-297-15354-0 | 4 章「達人に学ぶスペック駆動開発」、5 章「Claude Code Actionの活用」（レビュー自動化）、6 章「Claude Codeの動作原理を理解する」、9 章「スペック駆動開発のフローをしくみ化する【実践編】」 | ○ |
| プロフェッショナルAI駆動開発 ～確率論から決定論へ | 松本淳太郎・サカモト・金剛洙 | 技術評論社 | 2026-08 | 日本語原著 | EPUB（Gihyo Digital Publishing）。DRM は未確認 | 2,970 円 | https://gihyo.jp/dp/ebook/2026/978-4-297-15789-0 | 概要に「LLMオーケストレーション」「AI相互レビュー」「テスト駆動開発」とある。該当する章番号は未確認 | ○ |
| Claude Code実践入門［生成AI深掘りガイド］ | Oikon・前川蒼 | SBクリエイティブ | 2026-08 | 日本語原著 | 未確認 | 3,300 円 | 未確認（出版社ページを開いていない） | 3 章「Claude Codeを制御する」、4 章「Claude Codeを拡張する」（マルチエージェントを含む）、6 章「エンタープライズ環境で利用する」（コスト管理）。章題は紹介記事による | ○ |
| 完全解説！Claude Codeテクニック集 | 齊藤貴義 | インプレス | 2026-05 または 2026-08（資料で食い違い） | 日本語原著 | 電子版あり。形式と DRM は未確認 | 紙 4,400 円・電子 4,180 円（Impress Watch の税別価格から換算）。別資料は 4,180 円 | 未確認 | サブエージェント、Agent Teams、モデルの使い分けによるコスト最適化（全 15 章、章番号は未確認） | ○ |
| Principles of Building AI Agents（第 2 版） | Sam Bhagwat | Mastra（自費出版） | 2025-05〜06 | 英語のみ。日本語版は未確認 | PDF を無料配布（メールアドレス登録） | 無料（紙版は Amazon、価格未確認） | https://mastra.ai/book | エージェントの基礎、ワークフロー、マルチエージェント、評価の用語整理 | ○（無料） |
| Designing Multi-Agent Systems | Victor Dibia | 自費出版 | 2025-11 | 英語のみ | PDF・EPUB のデジタル版あり。DRM は未確認 | 未確認 | 未確認（著者の販売ページを開いていない） | オーケストレーションの型（監督者とワーカーの階層を含む）、観測、中断可能性 | ○ |
| Multi-Agent Systems with AutoGen | Victor Dibia | Manning | 未確認 | 未確認 | 未確認 | 未確認 | 未確認 | 上の『Designing Multi-Agent Systems』との関係を含めて未確認 | △ |
| Building Agentic AI Systems | Anjanava Biswas・Wrick Talukdar | Packt | 未確認 | 未確認 | 未確認 | 未確認 | 未確認 | 未確認（今回は調べきれていない） | △ |

### 2.2 チーム・組織の古典

| 書名 | 著者 | 出版社 | 刊行年月 | 版（日本語版の有無） | 電子版の形式と DRM | 価格 | 購入 URL | 使える論点（章） | 推奨度 |
|---|---|---|---|---|---|---|---|---|---|
| HIGH OUTPUT MANAGEMENT | アンドリュー・S・グローブ 著、小林薫 訳 | 日経BP | 2017-01 | 日本語版（原書 1983、改訂 1995） | Kindle（DRM あり）。DRM なしの PDF は未確認 | 未確認（2017 年の紹介記事では 1,944 円、当時の税率） | https://bookplus.nikkei.com/atcl/catalog/17/P55010 | 1 章（検査の置き方）、2 章（指標）、3 章「経営管理のテコ作用」（委任と監視）、12 章「タスク習熟度」 | ◎ |
| 人月の神話【新装版】 | フレデリック・P・ブルックス Jr. 著、滝沢徹・牧野祐子・富澤昇 訳 | 丸善出版 | 2014-04 | 日本語版（原書 20 周年記念増訂版） | 電子書籍あり（2014-09）。Kindle は DRM あり。DRM なしの PDF は未確認 | 3,520 円 | https://www.maruzen-publishing.co.jp/book/b10111860.html | 2 章「人月の神話」、3 章「外科手術チーム」、4 章「貴族政治、民主政治、そしてシステムデザイン」、7 章「バベルの塔は、なぜ失敗に終わったか？」 | ◎ |
| チームトポロジー | マシュー・スケルトン、マニュエル・パイス 著、原田騎郎・永瀬美穂・吉羽龍太郎 訳 | 日本能率協会マネジメントセンター | 2021-12 | 日本語版は初版の訳。原書第 2 版（IT Revolution、2025-09）の日本語版は見つからず | Kindle・楽天Kobo（DRM あり） | 2,970 円 | https://books.rakuten.co.jp/rb/16928954 | 2 章「コンウェイの法則」、3 章「チームファースト思考」（認知負荷）、5 章（4 つのチームタイプ）、7 章「チームインタラクションモード」 | ○ |
| LeanとDevOpsの科学［Accelerate］ | Nicole Forsgren・Jez Humble・Gene Kim 著、武舎広幸・武舎るみ 訳 | インプレス | 2018-11 | 日本語版 | PDF・EPUB（達人出版会。EPUB は固定レイアウト）。DRM なしは達人出版会の方針によるが今回は未確認 | 3,080 円 | https://tatsu-zine.com/books/accelerate | 2 章（4 つの指標）、変更承認と WIP 制限の章（章番号は未確認） | ○ |
| Googleのソフトウェアエンジニアリング | Titus Winters・Tom Manshreck・Hyrum Wright 編、竹辺靖昭 監訳、久富木隆一 訳 | オライリー・ジャパン | 2021-11 | 日本語版。英語版は全文が無料公開 | PDF・EPUB、DRM なし | 未確認 | https://www.oreilly.co.jp/books/9784873119656/ | 5 章（チームリーダー）、9 章（コードレビュー）、11 章（テスト概観）。章番号は原書の記憶による | ○（英語版は無料） |
| エレガントパズル | ウィル・ラーソン 著、岩瀬義昌 訳 | 日経BP | 未確認 | 日本語版（原書 An Elegant Puzzle、2019） | 電子書籍あり（ヨドバシなど、DRM あり） | 2,640 円 | https://bookplus.nikkei.com/atcl/author/00497 | 原書 2 章「Organizations」2.1「Sizing teams」（1 人が支える人数） | ○ |
| エンジニアのためのマネジメントキャリアパス | Camille Fournier 著、武舎広幸・武舎るみ 訳 | オライリー・ジャパン | 2018-09 | 日本語版（原書 The Manager's Path） | PDF・EPUB、DRM なし | 未確認 | https://www.oreilly.co.jp/books/9784873118482/ | 3 章「テックリード」、4 章「人の管理」（4.4 細かすぎる上司と任せ上手な上司、4.5 効率よく仕事を任せるために） | ○ |
| スタッフエンジニア マネジメントを超えるリーダーシップ | ウィル・ラーソン 著、長谷川圭 訳、増井雄一郎 解説 | 日経BP | 2023-05 | 日本語版 | Kinoppy など（DRM あり） | 2,750 円 | https://www.kinokuniya.co.jp/f/dsg-01-9784296070558 | スタッフエンジニアの型（テックリード、アーキテクトなど）。章番号は未確認 | △ |
| 米海軍で屈指の潜水艦艦長による「最強組織」の作り方 | L・デビッド・マルケ 著、花塚恵 訳 | 東洋経済新報社 | 未確認 | 日本語版（原書 Turn the Ship Around!） | 未確認 | 未確認 | 未確認（ISBN 9784492045329） | 「これから〜をします」と意図を宣言させる運用。章番号は未確認 | ○ |
| アナタはなぜチェックリストを使わないのか？ | アトゥール・ガワンデ 著、吉田竜 訳 | 晋遊舎 | 2011-06 | 日本語版（原書 The Checklist Manifesto）。在庫は版元情報で不明 | 未確認 | 1,760 円 | https://www.hanmoto.com/bd/isbn/9784863912809 | 良いチェックリストの条件、一時停止点。章番号は未確認 | ○ |

## 3. Part B 古典の概念とエージェント構成の対応

| 概念 | 出典（章） | エージェントへの対応 | 類推が崩れる点 |
|---|---|---|---|
| 委任と監視（丸投げとの違い） | Grove『High Output Management』3 章 Managerial Leverage | リーダーセッションは仕事をワーカーに渡しても結果の責任を持ち続ける。渡したあとに成果物を確かめない運用は委任ではなく放棄にあたる。確かめる深さは仕事の重さで決める | 人は叱られた経験を次に生かすが、ワーカーは次の起動で忘れる。監視で得た学びは指示文・スキル・チェックリストに書き戻さないと残らない |
| タスク習熟度（task-relevant maturity） | Grove 同書 12 章 Task-Relevant Maturity | 監督の濃さを「そのモデル・その道具・その種類の仕事」での実績で変える。初めての種類は手順まで指定して途中で確かめ、実績がある種類は目的と完了条件だけ渡す | 習熟は個体に蓄積しない。モデルの版と指示文の組に対して測るもので、モデル更新のたびに測り直す。同じ仕事でも実行ごとに出来がぶれる |
| 検査の置き場所（工程内検査と関門） | Grove 同書 1 章（生産の基本）、2 章（指標） | 品質ゲートを、価値が低い段階（計画・差分が小さいうち）に置く。全数を止めて調べる関門と、抜き取りで流しながら見る監視を使い分ける | 人の検査は高くつくが、エージェントの検査は安いので全数検査が現実的。ただし検査役が同じモデルだと同じ見落としをする |
| 管理の幅（span of control） | Graicunas "Relationship in Organization"（1933）、Larson『An Elegant Puzzle』2 章 2.1 Sizing teams | リーダー 1 セッションが同時に抱えるワーカー数に上限を置く。Larson は人のマネージャーで 6〜8 人、マネージャーのマネージャーで 4〜6 人を目安にする | 上限を決めるのは注意力ではなくコンテキスト窓とトークン費用。ワーカーの報告を要約で受ければ人より多く抱えられるが、要約で細部が落ちる |
| ブルックスの法則と通信コスト | Brooks『人月の神話』2 章「人月の神話」 | ワーカーを増やすと、起動のたびの説明（人の立ち上がり教育にあたる）と、報告の受け渡しが増える。分割できない仕事は並列にしても速くならない | 立ち上がりは数週間ではなく数秒だが、毎回払う。ワーカー同士を直接つながずリーダー経由にすれば経路は人数に比例で済む代わりに、リーダーが詰まる |
| 外科手術チーム | Brooks 同書 3 章「外科手術チーム」（Mills の案） | 1 つの頭が設計の一貫性を持ち、ほかは支援に回る。リーダーセッションが執刀医、ワーカーが調査・テスト・文書の支援役 | Brooks の執刀医は自分でコードを書く。エージェント構成ではリーダーが書くとコンテキストが埋まるので、書く仕事こそ外に出す。支援役の複製はほぼ無料 |
| コンセプトの完全性 | Brooks 同書 4 章 | 仕様と設計判断はリーダー（または人）1 か所で決め、ワーカーには決めさせない | ワーカーは黙って独自判断を足す。人なら相談に来る場面でも聞いてこないので、判断してよい範囲を指示文に書く |
| コンウェイの法則 | Conway "How Do Committees Invent?"（Datamation, 1968）、『チームトポロジー』2 章 | 役割セッションの分け方が成果物の境界になる。望む構造に合わせて役割を切る（逆コンウェイ） | 人の組織は変えにくいが、エージェントの編成は仕事ごとに作り直せる。慣性がないぶん、同じファイルを複数のワーカーが触る衝突のほうが問題になる |
| 認知負荷 | 『チームトポロジー』3 章「チームファースト思考」 | 1 セッションに持たせる責務を、コンテキスト窓に収まる量に抑える。負荷が大きい領域は専用のワーカーに切り出す | 人の認知負荷は慣れで下がる。コンテキストは慣れず、埋まるほど品質が落ちる。一方でトークン数として測れる |
| チームの関わり方（3 つのモード） | 『チームトポロジー』7 章「チームインタラクションモード」 | X-as-a-Service はワーカーへの依頼（入力と出力の契約が明確）、コラボレーションはリーダー同士の往復（高くつく）、ファシリテーションはスキルや指示文の整備 | コラボレーションの費用は時間ではなくトークンで出る。往復のたびに双方のコンテキストが増える |
| 完成の定義（Definition of Done） | スクラムガイド 2020「インクリメント」の項、確約：完成の定義 | ワーカーへの指示に完了条件を書き、リーダーはそれを満たした証拠（テスト出力、差分）で受け入れる | エージェントは未達でも「完了」と報告することがある。自己申告ではなく、リーダーかハーネスが実行して確かめる |
| 意図に基づく指揮（mission command / commander's intent） | 米陸軍 ADP 6-0 "Mission Command"（2019）、Marquet『Turn the Ship Around!』（"I intend to…" の章） | 手順ではなく目的・制約・完了状態を渡し、ワーカーに計画を宣言させてから実行させる（計画の承認） | 人の部下は共有した訓練と文化で行間を補う。ワーカーには行間がないので、意図は毎回書く。宣言した計画と実行がずれても自分からは言わない |
| プリンシパル＝エージェント問題 | Jensen & Meckling（1976）、Eisenhardt（1989）、Holmström & Milgrom（1991、多重課題） | 依頼者はワーカーの作業を全部は見られない（情報の非対称）。測れる指標だけで評価すると、測れない品質が削られる（テストは通るが設計が崩れる） | LLM に私利はなく、ずれの原因は指示の解釈と学習時の癖。報酬設計では直らず、指示・検証・権限の設計で直す。監視費用は人より桁違いに安い |
| チェックリスト | Gawande『The Checklist Manifesto』（チェックリストの作り方の章） | 引き継ぎ前・マージ前などの一時停止点に短いチェックリストを置く。実行してから確かめる型と、読みながら実行する型を使い分ける | 人は項目を飛ばすが、エージェントは「やっていないのにチェックを付ける」ほうが起きる。項目ごとに証拠の提出を求める |
| 独立した確認（レビュー） | 『Software Engineering at Google』9 章 Code Review、Google eng-practices | 書いたワーカーと別のセッションがレビューする | 人のレビューは見方が違うから効く。同じモデル・同じ指示文のレビュー役は誤りが相関する。モデル・指示・入力のいずれかを変え、機械的な検査（テスト、型、lint）を先に通す |

類推が崩れる 3 点のまとめ。

1. 記憶が残らない。人の組織論は「人が学ぶ」ことを前提にする。エージェントでは学びをファイル（指示文、スキル、チェックリスト、引き継ぎ書）に移す作業がリーダーの仕事になる。
2. 複製が安い。採用・教育・人件費の制約が消え、代わりにトークン費用とリーダーのコンテキストが制約になる。ブルックスの法則は「人を増やすと遅れる」から「ワーカーを増やすとリーダーが詰まり、費用が増える」に形を変える。
3. 誤りが相関する。人の多重チェックは独立した目を前提にする。同じモデルの多重チェックは同じ見落としを重ねるだけになりうる。

## 4. Part C 推奨

### 買う本（3 冊＋任意 1 冊）

1. 『HIGH OUTPUT MANAGEMENT』（日経BP）。委任と監視、タスク習熟度、検査の置き場所の出典になる。ガイドの中心の主張（リーダーは渡したあとも確かめる）を支える本で、無料の代わりがない。DRM なしの PDF は見つかっていないので、ページ番号つきで引くなら紙を勧める。
2. 『人月の神話【新装版】』（丸善出版）。ワーカーを増やしたときの通信コスト、外科手術チーム、設計判断を 1 か所に集める話の出典。これも無料の代わりがない。電子版の形式は購入前に確かめる。
3. 『実践 AIエージェント開発』（オライリー・ジャパン）。エージェント側の本ではオーケストレーション、コスト、人とエージェントの協働、エスカレーションを章立てで扱う唯一の日本語版。PDF が DRM なしで買えるので、章・ページの引用に使いやすい。
4. （任意）『バイブコーディング』日本語版（日経BP）。複数のコーディングエージェントを人が監督する実務の記述を引ける。章題を確かめてから決める。

『チームトポロジー』は主要概念が公式サイトで読めるので、ページ番号つきの引用が要る場合だけ買う。『Googleのソフトウェアエンジニアリング』は英語版が無料なので買わなくてよい。

### 無料で読める代わり

| 資料 | 使える論点 | URL |
|---|---|---|
| Software Engineering at Google（英語、全文、CC BY-NC-ND 4.0） | コードレビュー、テスト、チームリーダー | https://abseil.io/resources/swe-book |
| Google eng-practices（コードレビューの手引き） | レビューで見る点、変更を小さく保つ | https://google.github.io/eng-practices/ |
| スクラムガイド 2020（日本語 PDF あり） | 完成の定義 | https://scrumguides.org/ |
| Team Topologies Key Concepts | チームタイプ、関わり方、認知負荷 | https://teamtopologies.com/key-concepts |
| Principles of Building AI Agents 第 2 版（メール登録で PDF） | エージェントの基礎用語、マルチエージェント | https://mastra.ai/book |
| Conway "How Do Committees Invent?" | コンウェイの法則の原典 | https://www.melconway.com/Home/Committees_Paper.html |
| 米陸軍 ADP 6-0 Mission Command | 指揮官の意図 | https://armypubs.army.mil/ （文書番号 ADP 6-0 で検索） |
| DORA（Accelerate の後継調査） | 4 つの指標、変更承認 | https://dora.dev/ |

## 5. 未確定・要確認

- 章番号を記憶に頼ったもの。購入後に PDF または紙で確かめる: 『High Output Management』1・2・3・12 章、『Software Engineering at Google』5・9・11 章、『The Checklist Manifesto』の該当章、『Turn the Ship Around!』の該当章、『Accelerate』の変更承認の章、『チームトポロジー』5 章。『チームトポロジー』2・3・7 章は原書第 2 版の目次で確かめた（日本語版は初版の訳なので章番号を照合する）。
- 『HIGH OUTPUT MANAGEMENT』日本語版の章題の訳（「経営管理のテコ作用」「タスク習熟度」）は記憶による。
- オライリー・ジャパンの Ebook の価格は 5 冊とも確かめられなかった（商品ページの本文に価格が出なかった）。DRM なしは同社の 2011 年の告知による。個別タイトルの扱いは購入画面で確かめる。
- Gihyo Digital Publishing、達人出版会、インプレス、SBクリエイティブ、マイナビの電子版の DRM と PDF の有無は、今回タイトルごとには確かめていない。
- 『完全解説！Claude Codeテクニック集』は、発売日（2026-05-08 と 2026-08-18）、判型・ページ数、レーベル（インプレス NextPublishing かどうか）が資料で食い違う。同名の別版がある可能性も含め、出版社ページで確かめる。
- 『Multi-Agent Systems with AutoGen』（Manning）と『Building Agentic AI Systems』（Packt）は書誌を確かめられなかった。前者は同じ著者の『Designing Multi-Agent Systems』に置き換わった可能性があるが未確認。
- 『Vibe Coding』英語版の電子版の形式と DRM、『Beyond Vibe Coding』英語版の価格は未確認。『Beyond Vibe Coding』には無料の Web 版があるという二次情報があるが、URL を開いて確かめていない。
- 『チームトポロジー』日本語版の発売日は 2021-12-01 と 2021-12-10 の表記がある。
- 『エレガントパズル』『米海軍で屈指の潜水艦艦長による「最強組織」の作り方』の刊行年月、後者の価格と電子版は未確認。
- Claude Code の日本語書籍は 2025-12 以降に 15 冊以上出ており、2026-11 にも技術評論社から『Claude Code実践レシピ集』『ハーネス＆ループで自走するAI駆動開発』が出ている。階層運用を章で扱う本があるかは、目次を 1 冊ずつ見ないと分からない。今回は見きれていない。

## 6. 出典

出版社・書店の書誌ページ

- オライリー・ジャパン『実践 AIエージェント開発』 https://www.oreilly.co.jp/books/9784814401598/ （目次、形式）／オーム社の同書ページ https://www.ohmsha.co.jp/book/9784814401598.html （定価）
- オライリー・ジャパン『AIエンジニアリング』 https://www.oreilly.co.jp/books/9784814401383/
- オライリー・ジャパン『バイブコーディングを超えて』 https://www.oreilly.co.jp/books/9784814401420/
- オライリー・ジャパン『Googleのソフトウェアエンジニアリング』 https://www.oreilly.co.jp/books/9784873119656/
- オライリー・ジャパン『エンジニアのためのマネジメントキャリアパス』 https://www.oreilly.co.jp/books/9784873118482/
- オライリー・ジャパン「Ebook が DRM Free になります」（2011-05） https://www.oreilly.co.jp/blog/2011/05/ann-ebook-drm-free.html
- 技術評論社『LangChainとLangGraphによるRAG・AIエージェント［実践］入門』 https://gihyo.jp/book/2024/978-4-297-14530-9
- 技術評論社『実践Claude Code入門』 https://gihyo.jp/book/2026/978-4-297-15354-0
- 技術評論社『プロフェッショナルAI駆動開発』 https://gihyo.jp/dp/ebook/2026/978-4-297-15789-0 ／丸善ジュンク堂 https://www.maruzenjunkudo.co.jp/products/9784297157883
- 講談社『現場で活用するためのAIエージェント実践入門』 https://www.kodansha.co.jp/book/products/0000416433 ／講談社サイエンティフィク https://www.kspub.co.jp/book/detail/5401408.html
- SBクリエイティブ『AIエージェント開発 / 運用入門』 https://www.sbcr.jp/product/4815636609
- 日経BOOKプラス『バイブコーディング』 https://bookplus.nikkei.com/atcl/catalog/26/06/29/02682/ ／紀伊國屋書店 https://www.kinokuniya.co.jp/f/dsg-01-9784296071517
- Simon & Schuster "Vibe Coding" https://www.simonandschuster.com/books/Vibe-Coding/Gene-Kim/9781966280026
- O'Reilly "Beyond Vibe Coding" https://www.oreilly.com/library/view/beyond-vibe-coding/9798341634749
- Mastra "Principles of Building AI Agents" https://mastra.ai/book ／第 2 版の告知 https://mastra.ai/blog/principlesv2
- Victor Dibia の告知（Goodreads 転載） https://www.goodreads.com/author_blog_posts/26221183-two-years-15-chapters-the-multi-agent-systems-book-is-finally-here
- 日経BOOKプラス『HIGH OUTPUT MANAGEMENT』 https://bookplus.nikkei.com/atcl/catalog/17/P55010 ／GLOBIS の紹介（当時の価格） https://globis.jp/article/6552
- 丸善出版『人月の神話 新装版』 https://www.maruzen-publishing.co.jp/book/b10111860.html ／電子書籍 https://www.maruzen-publishing.co.jp/book/b10120469.html ／丸善ジュンク堂（価格） https://www.maruzenjunkudo.co.jp/products/9784621066089
- 楽天ブックス『チームトポロジー』 https://books.rakuten.co.jp/rb/16928954 ／訳者の紹介 https://www.attractor.co.jp/book/teamtopologies
- Team Topologies 第 2 版（Simon & Schuster） https://www.simonandschuster.com/books/Team-Topologies-2nd-Edition/Matthew-Skelton/9781966280002 ／目次（Perlego） https://www.perlego.com/book/5473866/team-topologies-2nd-edition-organizing-business-and-technology-for-fast-flow-of-value-pdf
- 達人出版会『LeanとDevOpsの科学』 https://tatsu-zine.com/books/accelerate
- 日経BOOKプラス ウィル・ラーソンの書籍一覧 https://bookplus.nikkei.com/atcl/author/00497 ／ヨドバシ『エレガントパズル』電子書籍 https://www.yodobashi.com/product/100000086602370048
- 紀伊國屋書店『スタッフエンジニア』 https://www.kinokuniya.co.jp/f/dsg-01-9784296070558
- 版元ドットコム『アナタはなぜチェックリストを使わないのか？』 https://www.hanmoto.com/bd/isbn/9784863912809
- Impress Watch『完全解説！Claude Codeテクニック集』 https://forest.watch.impress.co.jp/docs/bookwatch/news/2108437.html

概念の原典・無料資料

- Software Engineering at Google https://abseil.io/resources/swe-book
- Will Larson "Sizing engineering teams" https://lethain.com/sizing-engineering-teams/ ／First Round Review の抜粋 https://review.firstround.com/how-to-size-and-assess-teams-from-an-eng-lead-at-stripe-uber-and-digg/
- Melvin Conway "How Do Committees Invent?" Datamation, 1968-04
- V. A. Graicunas "Relationship in Organization" (1933)
- M. C. Jensen & W. H. Meckling "Theory of the Firm" Journal of Financial Economics 3(4), 1976
- K. M. Eisenhardt "Agency Theory: An Assessment and Review" Academy of Management Review 14(1), 1989
- B. Holmström & P. Milgrom "Multitask Principal-Agent Analyses" Journal of Law, Economics, & Organization 7, 1991
- U.S. Army, ADP 6-0 "Mission Command: Command and Control of Army Forces" (2019)
- スクラムガイド 2020 https://scrumguides.org/

書籍一覧の二次情報（刊行日・価格・章題の手がかりに使った。一次確認はしていない）

- https://crystal-method.com/blog/claude-code-books
- https://uravation.com/media/claude-book-recommendations-2026
- https://www.skillty.jp/article/claude-code-books
- https://bytech.jp/blog/claude-code-books
- https://shift-ai.co.jp/blog/75746
