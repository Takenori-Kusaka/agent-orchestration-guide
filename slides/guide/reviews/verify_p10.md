# Part 10「人が関わる場所と権限」確かめたことの記録

- 確認日：2026-12-03。対象：`slides/guide/deck/p10.mjs`（扉 1 枚と内容 10 枚）
- 確かめ方：一次資料のページを取得して（HTML・Markdown・PDF を保存し、文字にして）該当箇所を読んだ。GitHub の勧告は GitHub の API（`advisories/GHSA-cxm3-wv7p-598c`）で本文を取得した。書籍は `research/notes/10_book-albada.md` の対応表から引いた（本文は開いていない）。Kiro CLI の実機の結果は `research/notes/01a_kiro-cli-local-check.md` の追記の表だけを使った（自分では実行していない）
- EU の AI 法は、条文を載せている artificialintelligenceact.eu（Future of Life Institute の運営）で読んだ。EUR-Lex の原文は開いていない
- 画像での確認はしていない（PowerPoint を使う検査は取りまとめ役が行う）。配置は数値で見積もった

| スライドの題 | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 10-1 承認の求めの 93% は、そのまま通されていた | 利用者は承認の求めの 93% を受け入れている | https://www.anthropic.com/engineering/claude-code-auto-mode 冒頭「Manual prompts sit in the middle, and in practice users accept 93% of them anyway」 | 本文を読んだ | 一致 |
| 10-1 | 記事の日付は 2026-03-25。題は「How we built Claude Code auto mode」 | 同ページ「Published Mar 25, 2026」 | 本文を読んだ | 一致 |
| 10-1 | 既定では、コマンドの実行やファイルの変更の前に承認を求める。押し続けると中身を見なくなる（approval fatigue） | 同ページ「By default, Claude Code asks users for approval before running commands or modifying files … approval fatigue, where people stop paying close attention」 | 本文を読んだ | 一致 |
| 10-1 | 93% の期間・件数の説明は、この箇所に無い | 同ページ。93% は上の 1 文だけに出る | 「93%」で本文を検索した | 一致（無いことを確かめた範囲は、この記事の本文） |
| 10-1 | 自動の判定は、行き過ぎた操作の 17% を見逃した。丁寧な人の確認の代わりにならない | 同ページ「The 17% false-negative rate on real overeager actions」「It is not a drop-in replacement for careful human review on high-stakes infrastructure」 | 本文を読んだ | 一致 |
| 10-1 | 書籍：人を挟む仕組みの弱点（通知が多すぎることによる見落とし） | メモ 10 の対応表：12.1、p.268〜269 | 対応表を読んだ | 一致（対応表のとおり） |
| 10-1 | 「操作のたびに聞かせる設計は、形だけになりやすい」 | 一次資料の文ではない | ― | 本ガイドの読み、と面に書いた |
| 10-2 守るのは、承認ではなく境界 | 社内の利用で、サンドボックスにより承認の求めが 84% 減った | https://www.anthropic.com/engineering/claude-code-sandboxing 「In our internal usage, we've found that sandboxing safely reduces permission prompts by 84%」 | 本文を読んだ | 一致 |
| 10-2 | 記事の日付は 2025-10-20 | 同ページ「Published Oct 20, 2025」 | 本文を読んだ | 一致 |
| 10-2 | 書き込みは作業ディレクトリの中、通信は許可した先だけ | 同ページ「allowing read and write access to the current working directory, but blocking the modification of any files outside of it」「only allowing internet access through … a proxy server … enforces restrictions on the domains」 | 本文を読んだ | 一致 |
| 10-2 | 中では承認なしに進み、外へ出る操作は人に知らされる | 同ページ「Inside the safe sandbox, Claude can run more autonomously … without permission prompts. If Claude tries to access something outside of the sandbox, you'll be notified immediately, and can choose whether or not to allow it」 | 本文を読んだ | 一致 |
| 10-2 | サンドボックスが動くのは macOS・Linux・WSL2。Windows 単体では働かない | https://code.claude.com/docs/en/sandboxing 「The sandbox runs on macOS, Linux, and WSL2. On native Windows, Claude Code runs commands unsandboxed」 | 文書（.md）を読んだ | 一致 |
| 10-2 | 書籍：守りの手段（権限の線引き、サンドボックスでの隔離） | メモ 10 の対応表：12.5.1、p.281〜282 | 対応表を読んだ | 一致（対応表のとおり） |
| 10-3 人が残るのは、入口と 4 つの場所 | HULA：人の確認は計画とコードの 2 か所。663 件のうち計画が作られた 527 件で、433 件（82%）が承認 | https://arxiv.org/html/2411.12924v2 「plans are successfully generated for 527 out of the 663 … approved the generated plans for 433 out of 527 … 82%」 | 本文を読んだ | 一致 |
| 10-3 | HULA の書誌（Takerngsaksiri ほか、ICSE SEIP 2025） | https://arxiv.org/abs/2411.12924 コメント欄「ICSE SEIP 2025」 | 要旨のページを読んだ | 一致 |
| 10-3 | 書籍：人が入る条件を、判断の種類とリスクの高さで先に決める | メモ 10 の対応表：13.3.3、p.301〜302 | 対応表を読んだ | 一致（対応表のとおり） |
| 10-3 | 入口と 4 つの場所（マージ、外向きの行為、取り消せない操作、お金と認証） | 一次資料の文ではない。付録 A の 3.7 節、AUTHORING.md の 5 と同じ範囲 | 付録 A を読んだ | 本ガイドの考え、と面と根拠の行に書いた |
| 10-3 | 依存パッケージの追加、認証のエラーでもリーダーは人に聞く（ノート） | 付録 A の 3.7 節の表 | 付録 A を読んだ | 一致（本ガイドの規則） |
| 10-4 全自動承認の指定は、攻撃する側も使う | 2025-08-26、悪意ある版が npm に約 4 時間出ていた | https://nx.dev/blog/s1ngularity-postmortem 「On August 26, 2025, malicious versions of several Nx packages were published to npm … for 4 hours」。勧告の時刻表（EDT）：6:32 PM 公開、10:44 PM に npm が削除 | 事後報告と勧告を読んだ | 一致 |
| 10-4 | インストール後のスクリプトが端末を調べ、AI の道具を使おうとし、結果を GitHub の公開リポジトリに置いた | 同ページ「ran a post-install script that scanned user systems for sensitive data, attempted to use local AI tools (like Claude and Gemini), and uploaded the results to a public GitHub repo」 | 本文を読んだ | 一致 |
| 10-4 | 3 つの CLI の起動のしかた（`--dangerously-skip-permissions`、`--yolo`、`--trust-all-tools --no-interactive`） | https://www.wiz.io/blog/s1ngularitys-aftermath （2025-09-03）に載る悪意あるコードの `cliChecks` | 本文を読んだ | 一致（Nx 自身の 2 つの文書は指定の名前を書いていない。面では Wiz の解析と明記した） |
| 10-4 | AI に探させたのは秘密のファイル（鍵、`.env`、ウォレットなど）の場所 | 同ページの `PROMPT` の引用 | 本文を読んだ | 一致 |
| 10-4 | AI が断った例、設定の不備で動かなかった例も多い | 同ページ「almost a quarter of Claude interactions were rejected」「Configuration was a recurring issue」 | 本文を読んだ | 一致 |
| 10-4 | 勧告の番号と公開日（GHSA-cxm3-wv7p-598c、2025-08-27） | GitHub の API の `published_at`：2025-08-27T16:42:47Z | API で取得した | 一致 |
| 10-4 | 影響を受けた端末・秘密の件数 | Nx の文書に数は無い。調査メモの「1,079 システム・2,349 件」は GitGuardian の集計とされ、開いていない | ― | 載せるのをやめた |
| 10-5 詰まったら、回避せずに止まる | AI は削除を頼まれておらず、別の問題を直す手段として削除を選んだ | https://blog.railway.com/p/your-ai-wants-to-nuke-your-database （2026-04-29）「The agent … wasn't told to delete a database. It decided that deletion was a reasonable step toward fixing something unrelated」 | 本文を読んだ | 一致 |
| 10-5 | 端末にあった、アカウント全体に効くトークンを使った | 同ページ「found a Railway API token stored locally on the user's machine」「the token was provisioned with account scoped access」 | 本文を読んだ | 一致 |
| 10-5 | 削除はその場で実行され、取り消せなかった。事後に 48 時間取り消せる形にした | 同ページ「Until this week, calling volumeDelete on the API ran the deletion immediately, with no way to undo it … all deletes now soft delete for 48 hours」 | 本文を読んだ | 一致 |
| 10-5 | データは提供元が復旧した | 同ページ「We've since recovered the database」 | 本文を読んだ | 一致 |
| 10-5 | 利用者は PocketOS。創業者は、検証用の環境での作業中に認証の不一致に当たった AI が自分の判断で削除した、と書いた | https://abcnews.com/GMA/News/rogue-ai-agent-haywire-tech-company-ceo-bullish/story?id=132473181 （2026-04-29）が創業者の X の投稿を引用「It encountered a credential mismatch and decided -- entirely on its own initiative -- to 'fix' the problem by deleting a Railway volume」。Railway の CEO の発言も同記事にある | 記事を読んだ。創業者の X の投稿そのものは開けていない | 一致（報道による引用、と面に書いた） |
| 10-5 | 「9 秒」「30 時間」「使われたモデルの名前」 | 創業者の投稿（開けていない）と報道だけにある。Railway の報告には無い | ― | 載せるのをやめた |
| 10-6 封じ込めは、外側の手段ほど強い | Kiro：禁止の規則（deny）は、すべて自動承認にしても効く | https://kiro.dev/docs/permissions 「Rules are evaluated using a deny-overrides algorithm: deny > ask > allow > evaluate」「A deny rule in any scope blocks the action regardless of allow rules elsewhere」、https://kiro.dev/docs/cli/v3/permissions 「--trust-all-tools approves sub-agent tool calls that would otherwise prompt. deny rules still apply」 | 文書を読んだ | 一致 |
| 10-6 | 実機：Kiro CLI 3.8.1、Windows 11、無料プラン、小さな課題で 1 回、`--trust-all-tools` でも deny が効いた | メモ 01a の追記の表「deny の効き」 | メモを読んだ | 一致 |
| 10-6 | Claude Code：禁止の規則は、同じプログラムの別の呼び方には当たらない | https://code.claude.com/docs/en/permissions 「A deny rule doesn't match the same program by path or inside sh -c, so pair it with the sandbox network allowlist」 | 文書を読んだ | 一致 |
| 10-6 | Kiro で、書き方を変えたコマンドが通るか | 付録 A の第 7 部「試していない」 | 付録 A を読んだ | 未検証、とノートに書いた |
| 10-6 | 4 つの手段の順番 | 一次資料の文ではない。付録 A の第 5 部と同じ順 | ― | 本ガイドの整理、と根拠の行に書いた |
| 10-7 「マージは人」は、お願いでなく仕組みで守る | 保護ブランチ：決めた数の承認を必須にできる | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches 「require that all pull requests receive a specific number of approving reviews before someone merges」 | 文書を読んだ | 一致 |
| 10-7 | 既定で force push と削除が止まる | 同ページ「By default, each branch protection rule disables force pushes to the matching branches and prevents the matching branches from being deleted」 | 文書を読んだ | 一致 |
| 10-7 | 最後に push した本人以外の承認を必須にできる | 同ページ「require that the most recent reviewable push must be approved by someone other than the person who pushed it」 | 文書を読んだ | 一致 |
| 10-7 | 担当者（CODEOWNERS）の承認を必須にできる | 同ページ「require reviews from code owners」、https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | 文書を読んだ | 一致 |
| 10-7 | 既定では、管理者に保護は当たらない | 同ページ「By default, the restrictions of a branch protection rule don't apply to people with admin permissions」 | 文書を読んだ | 一致 |
| 10-7 | トークンは、リポジトリと権限を絞れる | https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens 「Each token can be further limited to only access specific repositories」「granted specific, fine-grained permissions」 | 文書を読んだ | 一致 |
| 10-7 | PR の作者は、自分の PR を承認できない | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews 「Pull request authors cannot approve their own pull requests」 | 文書を読んだ | 一致 |
| 10-8 コードは 2 社に出る。規約とデータの扱いを先に確かめる | Claude Code：個人向けのプランは設定がオンなら学習に使う。商用は顧客が選ばない限り使わない | https://code.claude.com/docs/en/data-usage 「We will train new models using data from Free, Pro, Max, and Ultra accounts when this setting is on」「does not train … under commercial terms, unless the customer has chosen」 | 文書を読んだ | 一致 |
| 10-8 | Claude Code：利用の上限は「ふつうの個人の利用」が前提 | https://code.claude.com/docs/en/legal-and-compliance 「Advertised usage limits for Pro, Max, and Ultra plans assume ordinary, individual usage of Claude Code and the Agent SDK」 | 文書を読んだ | 一致 |
| 10-8 | 個人向けは消費者向けの規約、Team・Enterprise・API は商用の規約 | 同ページ「License」 | 文書を読んだ | 一致 |
| 10-8 | Kiro：無料と個人の契約は、止めなければ改善に使われうる。エンタープライズは使わない | https://kiro.dev/docs/privacy-and-security/data-protection 「Subject to your opt out, content may be used for service improvement」「We do not use content from Kiro enterprise users for service improvement」 | 文書を読んだ | 一致 |
| 10-8 | Kiro：開発の自動化（CI など）は可。第三者の自動化の仕組み経由は不可 | https://kiro.dev/pricing 「automation in software development (ex: reviews during CI/CD). Use through third-party automation harnesses (such as OpenClaw) that route requests outside of Kiro's native interfaces is not permitted」 | ページを読んだ | 一致 |
| 10-8 | 別の AI から公式の CLI を呼び続ける使い方の扱い | 上の 2 つのページと、Anthropic の消費者向けの規約（自動の手段でのアクセスの条項）を読んだ範囲で、明文は見つからなかった | 文書を読んだ | 「明文が見つからない」「人が確かめる」と書いた |
| 10-8 | AWS の規約（Kiro に適用される本文） | 開いていない | ― | 「この資料では読めていない」と面に書いた |
| 10-9 国内外の指針も、権限を絞り人が関わる形を挙げる | OWASP LLM06:2025：機能・権限・自律を絞る。影響の大きい操作は人が承認。認可は下流のシステムで | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ 「excessive functionality; excessive permissions; excessive autonomy」「Utilise human-in-the-loop control to require a human to approve high-impact actions」「Implement authorization in downstream systems rather than relying on an LLM」 | ページを読んだ | 一致 |
| 10-9 | NIST AI RMF 1.0（2023-01）は任意。人による監督の手順を定め、文書にする | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf 「The Framework is intended to be voluntary」「MAP 3.5: Processes for human oversight are defined, assessed, and documented」 | PDF を読んだ | 一致 |
| 10-9 | NIST AI 600-1：自動化への頼りすぎを危険の 1 つに数える（ノート） | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf 2.7「Human-AI Configuration … automation bias」 | PDF を読んだ | 一致 |
| 10-9 | AI 事業者ガイドラインは第 1.2 版、2026-03-31、総務省・経済産業省。拘束力のない指針 | https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html （最新版＝第 1.2 版）、本編 PDF の表紙「令和 8 年 3 月 31 日」、はじめに「非拘束的なソフトローによって」 | ページと PDF を読んだ | 一致 |
| 10-9 | 同：対象は、事業で AI を開発・提供・利用する者 | 本編 PDF「様々な事業活動において AI の開発・提供・利用を担う全ての者…を対象」 | PDF を読んだ | 一致 |
| 10-9 | 同：AI エージェントの定義がある。自動化バイアスへの対策。人の判断を介在させる利用を検討 | 本編 PDF 第 1 部「AI エージェントとは…」、共通の指針「自動化バイアス等の AI に過度に依存するリスクに注意を払い、必要な対策を講じる」「適切なタイミングで人間の判断を介在させる利用を検討する」（後者は公平性の項） | PDF を読んだ | 一致 |
| 10-9 | 同：エージェントについて「連携先と権限の設定」「操作履歴の定期的な確認」を挙げる（調査メモの記載） | 本編と別添の PDF を「エージェント」「権限」「履歴」で検索したが、この文は見つからなかった | PDF を検索した | 載せるのをやめた |
| 10-9 | EU の AI 法 第 14 条：高リスクの AI システムは、人が実効的に監督でき、止められる設計にする | https://artificialintelligenceact.eu/article/14/ 14(1)「High-risk AI systems shall be designed and developed in such a way … that they can be effectively overseen by natural persons」、14(4)(e)「'stop' button」 | 条文を読んだ（EUR-Lex は開いていない） | 一致 |
| 10-9 | EU の AI 法の適用の時期 | 確かめていない | ― | 載せていない |
| 10-10 聞かせる場所を絞り、境界で守る | 書籍：人の役割は、信頼が積み上がると方針と監査へ移る | メモ 10 の対応表：13.1.1、p.290〜291 | 対応表を読んだ | 一致（対応表のとおり） |

行数：60 行。

## 載せるのをやめたもの

- Nx の件で影響を受けた端末・秘密の件数（一次資料に数が無い）
- PocketOS の件の「9 秒」「30 時間」「モデルの名前」（創業者の投稿を開けず、提供元の報告に無い）
- AWS と Kiro の障害の報道（当事者の主張が食い違うため。指示のとおり使っていない）
- Replit の件、Amazon Q の拡張の件、Claude Code の CVE、PromptPwnd（一次資料を開いていない。面の主張に要らない）
- AI 事業者ガイドラインの「エージェントの権限の設定」「操作履歴」の記述（本編と別添で見つからなかった）
- EU の AI 法の適用の延期、デジタル庁の指針、ISO/IEC 42001、OWASP の 2026 年版とされる情報（確かめていない）
- Anthropic の自律性の調査の内訳の数字（開いて確かめていない）

## 一次資料と、構成案・調査メモの食い違い

- 構成案 10-9 の題「権限と人の介在を求めている」：4 つの文書のうち法令は 1 つで、その対象は高リスクの AI システム。残りは推奨・任意・非拘束。「求めている」を「挙げる」に変えた
- 調査メモ 07 の Nx の行：指定の名前（3 つのフラグ）は Nx の勧告と事後報告には無く、Wiz の解析にある
- 調査メモ 07 の PocketOS の行：一次資料は「未確認」とあったが、Railway の報告（2026-04-29）が開けた。同報告は利用者の名前と「9 秒」を書いていない
- 調査メモ 07 の AI 事業者ガイドラインの行：エージェントの留意点（権限の設定、操作履歴）は、第 1.2 版の本編・別添で見つからなかった。別添の利用者向けの部分に「ログ（操作履歴、入力・出力の記録等）の管理体制の整備」はあるが、エージェントに限った文ではない
- 調査メモ 07 の 7 章 1：「Windows ネイティブでのサンドボックスは未確認」とあったが、Claude Code の文書は「native Windows では unsandboxed」と明記している
- 付録 A の第 5 部の表：deny の行に【未検証：非対話で実際に止まるか】が残っているが、同じ文書の手順 2 と第 7 部は「試した」と書く（面は第 7 部とメモ 01a に合わせた）

## 自己点検（このスライドだけを見て言える 1 文）

| 番号 | 題 | 言える 1 文 | 直したこと |
| --- | --- | --- | --- |
| 10-1 | 承認の求めの 93% は、そのまま通されていた | 毎回聞いても、ほとんどは受け入れられている（提供元の値） | 条件を 3 つ面に書いた |
| 10-2 | 守るのは、承認ではなく境界 | 届く範囲を狭めれば、聞く回数を減らせる。ただし Windows 単体では働かない | WSL2 の説明を面に足した |
| 10-3 | 人が残るのは、入口と 4 つの場所 | 人が決めるのは、入口、マージ、外向き、取り消せない操作、お金と認証 | 丹の面を 2 つに限り、残りは箇条にした |
| 10-4 | 全自動承認の指定は、攻撃する側も使う | 承認を省く指定で、マルウェアが AI の CLI を呼んだ | 成功しなかった例があることを面に書いた |
| 10-5 | 詰まったら、回避せずに止まる | AI が端末のトークンで本番のデータを消した。回避させない | 当事者の説明と提供元の報告を分けた |
| 10-6 | 封じ込めは、外側の手段ほど強い | リポジトリの保護と認証情報が先。禁止の規則は補助 | 実機は 1 回、と条件を書いた |
| 10-7 | 「マージは人」は、お願いでなく仕組みで守る | 指示文ではなく、保護ブランチと権限で止める | 管理者に当たらない既定を面に書いた |
| 10-8 | コードは 2 社に出る。規約とデータの扱いを先に確かめる | 2 社それぞれの学習利用と規約を、人が確かめる | 読めていない規約を面に書いた |
| 10-9 | 国内外の指針も、権限を絞り人が関わる形を挙げる | 指針は権限の絞り込みと人の関与を挙げる。義務は一部だけ | 題の「求めている」を変えた |
| 10-10 | 聞かせる場所を絞り、境界で守る | 聞かせる場所を絞り、境界で守り、詰まったら止まる | ― |
