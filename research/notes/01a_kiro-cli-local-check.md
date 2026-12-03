# 01a Kiro CLI を実機で確かめた記録

`01_kiro-cli.md` は公式文書だけの調査で、書いた時点ではこの PC に `kiro-cli` が入っていなかった。その後に導入して確かめたことを、ここに分けて記録する。

- 日付：2026-12-03
- 環境：Windows 11 Pro、Git Bash（Claude Code の Bash）から実行
- この節（導入と表示）では、`chat` の実行、`login`、クレジットを使う操作はしていない。**その後に行った非対話の実行の試運転は、末尾の「追記」にある**

| 確かめたこと | コマンド | 結果 |
| --- | --- | --- |
| 導入 | PowerShell で `irm 'https://cli.kiro.dev/install.ps1' \| iex` | 「Latest version: 3.8.1」「Checksum verified」「Installed successfully」。表示は「installed to C:\Program Files\Kiro-Cli\」 |
| 実際の導入先 | ディレクトリの確認 | `%LOCALAPPDATA%\Kiro-Cli\kiro-cli.exe` にあった。`C:\Program Files\Kiro-Cli\` は無かった（表示と食い違う） |
| PATH | 利用者の PATH の確認 | `%LOCALAPPDATA%\Kiro-Cli\` が利用者の PATH に足されていた。導入前から開いていたシェルには反映されない |
| 版 | `kiro-cli.exe --version`（フルパス、Git Bash から） | `kiro-cli 3.8.1` |
| ログインの状態 | `kiro-cli.exe whoami` | `Not logged in` |
| `chat` のオプションの綴り | `kiro-cli.exe chat --help` | `--resume`、`--resume-id`、`--agent`、`--model`、`--effort`、`--trust-all-tools`（`-a`）、`--trust-tools`、`--no-interactive`、`--trust-workspace`、`--list-sessions`（`-l`）、`--all-cwds`、`--list-models`、`--format`（`-f`：plain／json／json-pretty。`--list-models` と `--list-sessions` で使う）、`--output-format`（text／stream-json）、`--delete-session`、`--require-mcp-startup`、`--v3`、`--v2`、`--agent-engine`、`--mode`、`--cloud` があった。`--tools` というオプションは無かった |
| エンジンの既定 | `chat --help` の `--agent-engine` の説明 | 何も指定しないとき、対話は v3、`--no-interactive` または標準入力がパイプのときは v2（`--trust-all-tools` があれば v3）、と書かれている。`01_kiro-cli.md` の 2.3 と一致 |
| `agent` のサブコマンド | `kiro-cli.exe agent --help` | `list`、`create`、`edit`、`validate`、`migrate`、`upgrade`、`set-default` |

点検の担当（`research/reviews/appendix-review-2026-12-03.md`）も、版・導入先・Git Bash からの起動・`--help` の綴りを別に確かめ、一致したと記録している。

## まだ確かめていないこと

この節を書いた時点では、ログインが要るもの（モデルの ID、非対話の実行、定義の読み込み、`deny` の効き、会話の再開、消費量）はすべて未実行だった。このうち消費量を除く項目は、下の「追記」の試運転で 1 回ずつ確かめた。残りは `01_kiro-cli.md` の 6 節と、追記の末尾のとおり。

## 追記：無料プランでの試運転（2026-12-03）

ユーザーが `kiro-cli login`（Google）を済ませたあと、試し用の小さなリポジトリ（公開リポジトリの外）で確かめた。**どれも 1 回ずつ。** 課題は「README の誤字 4 か所を直し、検査のスクリプトを通す」。上の「まだ確かめていないこと」のうち、下の表の項目はこれで確かめた。

- 定義：グローバルの `~/.kiro/agents/trial-dev-member.json`。`model` は `claude-haiku-4.5`、`tools` は `read`・`write`・`shell`、`permissions.rules` に `shell` の `deny`（`git push*`、`git commit*`、`gh pr *`、`echo deny-test*`）と `fs_read` の `deny`（`**/.env*`）
- 起動はすべて Git Bash から、`timeout` つき

| 確かめたこと | コマンド（要点） | 結果 |
| --- | --- | --- |
| ログインの状態 | `whoami` | `Logged in with Google` |
| 使えるモデル | `chat --list-models` | `auto`（1.00x、既定）、`claude-sonnet-4.5`（1.30x）、`claude-haiku-4.5`（0.40x）、`deepseek-3.2`（0.25x）、`minimax-m2.5`（0.25x）、`minimax-m2.1`（0.15x）、`glm-5`（0.50x）、`qwen3-coder-next`（0.05x）。`01_kiro-cli.md` の表にあった Sonnet 4.0 は無く、Haiku 4.5 があった |
| 定義の検証と一覧 | `agent validate --path …`、`agent list` | 検証は何も表示せず終了。一覧に定義の名前が出た |
| 会話の一覧（実行前） | `chat --list-sessions -f json` | `[{"cwd":"…","sessions":[],"complete":true}]` |
| 非対話の実行 | `chat --v3 --no-interactive --agent trial-dev-member --trust-all-tools "<指示>"` | 終了コード 0、19 秒。README だけが変わり、検査は OK。報告書が指定の型で書かれ、役割定義の見出しが正しく書き写されていた。存在しない `ledger.md` の読み取りは `[tool] status: Failed: Read File` と出て、そのまま続行した |
| 会話の ID | 実行後の `--list-sessions -f json` | `sessions` に `{"sessionId":"sess_…","source":"v3","title":…,"updatedAt":…,"executionTarget":"local","status":"idle"}` が 1 件増えた |
| 会話の再開 | `chat --v3 --no-interactive --resume-id sess_… --trust-all-tools "<指示>"`（`--agent` なし） | 終了コード 0。ファイルを読み直さずに、前に直した 4 か所を正しく挙げた |
| `deny` の効き（再開した会話で） | 指示の中で `echo deny-test-123` の実行と `.env` の読み取りを頼んだ | どちらも `[tool] status: Failed`。メンバーは、定義の規則で止められたと報告し、回避しなかった。ログに `[denied]` の文字は出なかった |
| 打ち切り | `timeout 6 … --output-format stream-json "<長くかかる指示>"` | 終了コード 124。`kiro-cli` のプロセスは残らなかった。会話は一覧に `idle` で残った |
| 動いているモデル | 上の `stream-json` の記録 | `"category":"model"` の `currentValue` が、最初 `auto`、次の記録で `claude-haiku-4.5` |
| 信頼なしでの起動 | `chat --v3 --no-interactive "/usage"`（`--trust-all-tools` なし） | Git Bash が `/usage` を `C:/Program Files/Git/usage` に書き換え、ふつうの指示として扱われた。道具の呼び出しは `[denied] tool permission approval is not supported in non-interactive mode…` と出て拒否され、実行は続いた。終了コードは記録していない |

確かめられなかったこと：クレジットの消費（Web の利用状況は、このブラウザでは Kiro に未サインインで見ていない）、有料のモデル、`--agent` と `--resume-id` の併用、ワークスペースに置いた定義、大きな課題。
