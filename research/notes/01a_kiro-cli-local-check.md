# 01a Kiro CLI を実機で確かめた記録

`01_kiro-cli.md` は公式文書だけの調査で、書いた時点ではこの PC に `kiro-cli` が入っていなかった。その後に導入して確かめたことを、ここに分けて記録する。

- 日付：2026-12-03
- 環境：Windows 11 Pro、Git Bash（Claude Code の Bash）から実行
- **確かめたのは導入と表示まで。** `chat` の実行、`login`、クレジットを使う操作はしていない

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

`01_kiro-cli.md` の 6 節のとおり。ログインが要るもの（モデルの ID、非対話の実行、定義の読み込み、`deny` の効き、会話の再開、消費量）はすべて未実行。
