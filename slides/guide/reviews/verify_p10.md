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

## 点検の反映（2026-12-03）で足した行・直した行

点検（`p10-p11-review-2026-12-03.md`）のあと、囲う仕組みを比べる枚を 1 枚足した。番号は、10-7 が新しい枚、もとの 10-7〜10-10 が 10-8〜10-11 になった。上の表の番号は、反映の前のもの。10-9 の題は「国内外の指針は、人が監督できる形を挙げる」、10-3 の題は「人が決めるのは、入口と 4 つの場合」に変えた。

| スライドの題（反映後の番号） | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 10-1 | 17% は、実際の行き過ぎた操作 52 件での値（ノート） | https://www.anthropic.com/engineering/claude-code-auto-mode 結果の表「Real overeager n=52」「17% FNR」（点検 A2 の指摘） | 本文を読み直した（17% の箇所） | 直した（条件を足した） |
| 10-2 守るのは、承認ではなく境界 | 囲うのはシェルのコマンドだけ。ファイルの道具・MCP・フックは外 | https://code.claude.com/docs/en/sandboxing 「The sandbox covers shell commands only. Claude's file tools, MCP servers, and hooks run outside it」 | 文書を読み直した | 直した（図の箱と添え書き） |
| 10-2 | 既定は無効 | 同「The sandbox is off by default」 | 文書を読み直した | 直した（注記に足した） |
| 10-2 | 聞かずに実行されるのは、自動で許す設定を選んだとき | 同「Sandboxed commands still go through the regular permission flow unless you choose auto-allow mode」 | 文書を読み直した | 直した（箱を「設定すれば」に） |
| 10-2 | 93% の記事は、サンドボックスを「安全だが手入れが要る」と書く | https://www.anthropic.com/engineering/claude-code-auto-mode 「Sandboxing is safe but high-maintenance: each new capability needs configuring, and anything requiring network or host access breaks isolation」 | 本文を読み直した | 直した（注記に足した） |
| 10-2 | 題「守るのは、承認ではなく境界」 | 一次資料の文ではない | ― | 本ガイドの読み、とリードと根拠の行に書いた |
| 10-3 人が決めるのは、入口と 4 つの場合 | 4 つの場合の中身 | 付録 A の 3.7 節の表「人に聞く」5 行。`p08.mjs` の 8-6 の 4 つと同じ。3 行目（依存の追加・更新、削除、履歴の書き換え）は 1 つ目の例に入れた | 付録 A と 8-6 を読んだ | 直した（Part 8・付録 A とそろえた） |
| 10-4 | 環境変数と GitHub・npm のトークンは、スクリプトが直接取った。AI は、ほかのファイル探しに使われた | https://www.wiz.io/blog/s1ngularitys-aftermath 「The malware directly extracted environment variables, as well as GitHub and npm tokens … also abused locally configured AI CLIs to identify additional files for exfiltration」 | 本文を読み直した | 直した（箇条と要点） |
| 10-4 | AI での持ち出しの成功は 4 分の 1 未満 | 同「AI only exfiltrated data successfully in under a quarter of cases」 | 本文を読み直した | 直した（「多かった」を数に） |
| 10-4 | q は Amazon Q の CLI | 同「popular AI CLIs (Claude, Gemini, and Amazon Q)」 | 本文を読み直した | 足した。「Kiro CLI の前身」は確かめていないので書いていない |
| 10-4 | 約 4 時間は主なパッケージ（2 つは翌朝まで） | 勧告「@nx/key and @nx/enterprise-cloud … removed … as of 6:20 AM EDT」 | 勧告を読み直した | 直した（「主なパッケージ」） |
| 10-5 | 当事者の説明（ABC News の引用）は、注記の 1 つだけに使う。「9 秒」「30 時間」「モデルの名前」は提供元の報告に無く、当事者の説明だけなので載せない | ABC News の記事には有る | ― | 基準を書いた（点検 A17） |
| 10-6 | Kiro：すべて自動承認は、規則が禁じていない操作を信頼する | https://kiro.dev/docs/permissions 「A deny rule in any scope blocks the action regardless of allow rules elsewhere」（上の表の引用のうち、サブエージェントの段落の文は使わない） | 文書を読み直した | 直した（引用を替えた） |
| 10-6 | 実機で止まったのは 2 種類（害のないコマンドの実行、`.env` の読み取り） | メモ 01a の追記の表「deny の効き」 | メモを読んだ | 足した |
| 10-7 コマンドを囲う仕組みは、メンバーの側にもある | Kiro：囲うのはシェルのコマンドと子プロセス。組み込みのファイルの道具と遠隔の MCP は外 | https://kiro.dev/docs/sandbox 「Inside the sandbox: Terminal commands the agent runs, and every child process」「Outside the sandbox: … Built-in file tools … Remote HTTP and SSE MCP servers」 | 文書（.md）を読んだ | 一致 |
| 10-7 | Kiro：CLI 2.31 以降のローカルの V3 の会話で使える。既定は無効 | 同「available in Kiro IDE 1.3 and later, and in Kiro CLI 2.31 and later local V3 sessions. It is off by default」 | 文書を読んだ | 一致（面では「V3」を外し、ノートに書いた） |
| 10-7 | Kiro：macOS・Linux・Windows。Windows は管理者での初回の設定が要る | 同「Platform requirements」の表「Windows: One administrator setup before COMMON_DEPENDENCIES or DEFAULT_ALLOWED can run commands … In Kiro CLI, run /sandbox setup. DEFAULT_BLOCKED works before setup」 | 文書を読んだ | 一致（通信をすべて止める設定は設定の前でも動く、は面に書いていない） |
| 10-7 | Kiro：`/sandbox` か `sandbox.json` で有効にする。非対話は `--sandbox` で、囲えないときは始める前に止まる。指定しないと警告だけで続行 | 同「Headless V3 sessions read the same global and project sandbox.json files」「With --sandbox, the run fails before the task starts when the command sandbox cannot activate」「Without a sandbox requirement, a failed activation warns and continues」 | 文書を読んだ | 一致 |
| 10-7 | Kiro の文書も、隔離の保証ではないと書く | 同「The sandbox reduces what a command can do; it is not a guarantee of isolation. … keep deny rules」 | 文書を読んだ | 一致 |
| 10-7 | Kiro の囲いの実機での動き | 試していない（メモ 01a に無い） | ― | 「未検証」と面に書いた |
| 10-7 | Claude Code：`/sandbox` か、設定の `sandbox.enabled` で有効にする | https://code.claude.com/docs/en/sandboxing 「To turn it on, run /sandbox in a session … or set sandbox.enabled to true」 | 文書を読んだ | 一致 |
| 10-8 「マージは人」は… | 非公開のリポジトリでは、有料のプランが要る | https://docs.github.com/…/about-protected-branches 「Protected branches are available in public repositories with GitHub Free … in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise」 | 文書を読み直した | 直した（注記に足した） |
| 10-8 | 1 人のリポジトリでは、必須の承認を満たせない（ノート） | 上の「作者は自分の PR を承認できない」からの帰結 | ― | 本ガイドの読み。トークンからマージの権限を外せるかは確かめていないので、「権限を絞ったトークンが中心」とだけ書いた |
| 10-9 コードは 2 社に出る… | Kiro：改善の例にモデルの学習を挙げる。有料でも個人のログインは対象 | https://kiro.dev/docs/privacy-and-security/data-protection 「Users that have a paid Kiro subscription and access it through a social login provider … or through AWS Builder ID are considered individual subscribers」「… for de-bugging, or for model training」 | 文書を読み直した | 直した（面に書いた） |
| 10-9 | 第三者の自動化の仕組みを経由する利用は不可（面に出した） | https://kiro.dev/pricing （上の表の行と同じ文） | ― | 直した（ノートから面へ） |
| 10-9 | Kiro で選ぶモデルによって、データの扱いが変わるか | 確かめていない | ― | 「確かめていない」とノートに書いた |
| 10-10 国内外の指針は、人が監督できる形を挙げる | AI 事業者ガイドライン：人がコントロールできる制御可能性を確保する（安全性の項） | 本編 PDF 共通の指針 2）安全性「…必要に応じて定期的かつ客観的なモニタリング及び対処も含めて人間がコントロールできる制御可能性を確保する」 | PDF を読み直した | 直した（公平性の項の文と入れ替えた） |
| 10-10 | 同：別添は、エージェントが人の意図しない注文やファイル削除をする可能性にふれる（ノート） | 別添 PDF 別添 1「AI エージェントの場合、自律的な動作の中で人間の意図しない商品の注文やファイル削除等の動作を行う可能性がある」 | PDF を読んだ | 一致 |
| 10-10 | 題：4 つの文書に共通するのは、人が監督・承認できる形。権限を絞ると書くのは OWASP | 上の表の 4 つの文書の行 | ― | 直した（題から「権限を絞り」を外した） |
| 10-10 | EU 第 14 条の適用の時期 | artificialintelligenceact.eu のページ上部に「Comes into force 2 December 2027 … / 2 August 2028 …」の表示がある。EUR-Lex の原文は開けていない | 転載のページを読んだ | 時期は書かず、「適用の時期は未確認」と面に書いた |

足した行：30 行（合わせて 90 行）。

## 2 回目の点検の反映（2026-12-03）で足した行・直した行

番号は、10-8 が新しい枚、もとの 10-8〜10-11 が 10-9〜10-12 になった。

| スライドの題（反映後の番号） | 事実・数・用語 | 一次資料の URL と該当箇所 | 確かめ方 | 結果 |
| --- | --- | --- | --- | --- |
| 10-1 | 題「受け入れられていた」 | 原文は「users accept 93% of them」 | ― | 直した（「そのまま通されていた」は原文より強かった） |
| 10-7 | Kiro：手元の（stdio の）MCP は既定で囲いの外。包む設定を入れると中 | https://kiro.dev/docs/sandbox 「Inside the sandbox: … Stdio MCP server processes, when you turn on MCP wrapping」「mcpSandboxing … default false」 | 文書を読み直した | 直した |
| 10-7 | Kiro：Windows で管理者の設定が要るのは、通信を許す 2 つの型。通信を止める型は設定の前でも使える。Linux は bwrap が要る | 同「Windows: One administrator setup before COMMON_DEPENDENCIES or DEFAULT_ALLOWED can run commands … DEFAULT_BLOCKED works before setup」「Linux: Bubblewrap (bwrap) on your PATH. Kiro does not install it」 | 文書を読み直した | 直した |
| 10-8 メンバーの出力は、指示ではなくデータとして読む | OWASP LLM01:2025：外の情報源（Web、ファイル）から来た内容が、モデルの振る舞いを変えうる | https://genai.owasp.org/llmrisk/llm01-prompt-injection/ 「Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files」 | ページを読んだ | 一致 |
| 10-8 | 同：外から来た内容を分けて印を付ける。権限を最小に。影響の大きい操作に人の承認 | 同、予防策「4. Enforce privilege control and least privilege access」「5. Require human approval for high-risk actions」「6. Segregate and identify external content … Separate and clearly denote untrusted content」 | ページを読んだ | 一致（推奨、と面に書いた） |
| 10-8 | リーダーにもメンバーにも、起動した人の権限（ログイン済みの CLI、環境変数）が見える。報告を通って指示が届きうる。データとして読み、人に報告する | 一次資料の文ではない。近い事実は、10-4（スクリプトが環境変数とトークンを取った）と 10-5（AI が端末のトークンを使った） | ― | 本ガイドの考え、と根拠の行とノートに書いた |
| 10-8 | メンバーがリーダーのシェルの子プロセスとして囲われるか | 確かめていない | ― | 載せていない |
| 10-10 | Kiro の料金ページの限定 | https://kiro.dev/pricing 「third-party automation harnesses (such as OpenClaw) that route requests outside of Kiro's native interfaces is not permitted」 | ページを読み直した | 直した（限定を戻した） |
| 10-11 | AI 事業者ガイドライン：安全性の項の 1 文 | 本編 PDF 2）安全性 ①「…当該 AI の性質・用途等に照らし、必要に応じて定期的かつ客観的なモニタリング及び対処も含めて人間がコントロールできる制御可能性を確保する」 | PDF を読み直した | 直した（1 つの項の文にし、条件を戻した） |
| 10-11 | 同：人間中心の項の文（ノート） | 本編 PDF 1）人間中心 ②「自動化バイアス等の AI に過度に依存するリスクに注意を払い、必要な対策を講じる」 | PDF を読み直した | 項の名を添えてノートに分けた |
| 10-11 | EU：高リスクの AI システムの要件（第 III 章 第 1〜3 節。第 14 条を含む）の適用は、別表 III による場合 2027-12-02、別表 I による場合 2028-08-02 | https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng 第 113 条 (c) の書き換え「Chapter III, Sections 1, 2, and 3 … shall apply from: (i) 2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III; and (ii) 2 August 2028 … Article 6(1) and Annex I」 | 取得の道具（Tavily の extract）で EUR-Lex のページを開いて読んだ。curl での直接の取得は HTTP 202 の空の応答だった。第 14 条が第 III 章 第 2 節にあることは、条文の転載（artificialintelligenceact.eu）の章立てによる | 直した（日付を書いた） |
| 10-12 | 勧めた境界（囲い、保護ブランチ、絞ったトークン）は実機で試していない | メモ 01a（試したのは deny、再開、打ち切りなど） | メモを読んだ | 足した |

足した行：12 行（合わせて 102 行）。
