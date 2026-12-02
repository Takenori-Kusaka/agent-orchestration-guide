# 01 Kiro CLI を「別のエージェントから非対話で呼ぶワーカー」として使う

- 調査日: 2026-12-03
- 調べ方: kiro.dev の公式文書の Markdown 版（各ページ URL の末尾に `.md`）と料金ページを取得して読んだ。ページに更新日の表記はないため「2026-12-03 に取得した版」として扱う。文書中に出てくる最新の版番号は Kiro CLI 3.8.1
- **この PC に `kiro-cli` は入っていない**（`which kiro-cli` で見つからず）。したがって下のコマンドはすべて「公式文書に書いてある」までで、実機では 1 つも動かしていない
- 印: 【確】= 公式文書に書いてある／【推】= 公式文書からの推論／【未】= 公式文書で見つからなかった

## 1. 問い

Claude Code のリーダーが、シェル経由で `kiro-cli` を非対話のワーカーとして起動する。そのための正確な構文、エージェント定義、会話の継続、モデル、無料枠で請求を出さない方法、落とし穴は何か。

## 2. 公式文書で確認できたこと

### 2.1 導入（installation）

- 【確】CLI の対応 OS は macOS、**Windows 11（PowerShell）**、Linux（glibc 2.34 以上、または musl 版）。ネイティブ Windows 対応で、WSL は必須ではない
- 【確】Windows は Windows 11 と、Windows Terminal か PowerShell が要る。コマンドプロンプトは不可
- 【確】導入コマンド
  - macOS / Linux: `curl -fsSL https://cli.kiro.dev/install | bash`
  - Windows (PowerShell): `irm 'https://cli.kiro.dev/install.ps1' | iex`
- 【確】版の確認は `kiro-cli --version`（短縮 `-V`）。環境の診断は `kiro-cli diagnostic`。更新は `kiro-cli update`（`--check` で確認のみ）。既定でバックグラウンド自動更新
- 【確】CLI は最新版だけが配布され、旧版は入れ直せない
- 【未】Git Bash（MSYS）から `kiro-cli` を呼ぶことへの言及はない。公式が名指しするのは PowerShell と Windows Terminal

### 2.2 認証（authentication、cli-commands）

- 【確】方法: GitHub、Google、AWS Builder ID、AWS IAM Identity Center、外部 IdP、API キー（CLI のみ）
- 【確】`kiro-cli login [--license pro|free] [--identity-provider <URL>] [--region <REGION>] [--social google|github] [--use-device-flow]`
  - 手元の PC ではブラウザが開き、そこで方法を選ぶ。`--license` や `--social` は手元では概ね無視される
  - リモートでは端末にコードと URL が出るデバイスフロー。`--use-device-flow` で強制できる
- 【確】状態の確認は `kiro-cli whoami`、サインアウトは `kiro-cli logout`
- 【確】API キーは環境変数 `KIRO_API_KEY`（`ksk_...`）。**有料プラン（Pro、Pro+、Pro Max、Power）だけ**。app.kiro.dev の API Keys で発行する
- 【確】優先順位: 保存済みのブラウザログイン → `KIRO_API_KEY` → なし。**無料枠では API キーが使えないので、人が一度 `kiro-cli login` を済ませ、その保存済みログインで非対話実行する**
- 【推】`aws sso login` のセッションは Kiro の認証に関係しない。認証の文書に AWS CLI のプロファイルや `aws sso login` は一度も出てこない。IAM Identity Center を使う場合も `kiro-cli login --license pro --identity-provider ... --region ...` で Kiro 側にログインする
- 【未】保存済みログインの有効期間（何日で切れるか）

### 2.3 エージェントハーネス V2 / V3（agent-harness）— 最重要

- 【確】Kiro CLI 3.0.0 以降、会話を動かす「ハーネス」に V3（現行）と V2（機能追加なし）がある。Classic（V1）は対話では廃止
- 【確】**手元の非対話実行は、ハーネスを指定しないと V2 になる**。例外は `--trust-all-tools` を付けたとき（対話の既定＝V3）、`--cloud` / `--repo`、V3 のセッション ID を `--resume-id` で指したとき
- 【確】公式の勧め: スクリプトでは毎回 `--v3` か `--v2` を明示する。フラグを足し引きしただけでハーネスが変わるのを防ぐため
- 【確】「標準入力が端末でない」起動も headless 扱い。Claude Code の Bash から呼ぶと該当する
- 【確】V3 と V2 はセッションの保存先が別。V2 は V3 のセッションを開けない
- 【確】macOS と Windows は常に V3 を動かせる

### 2.4 非対話実行（headless、cli-commands、exit-codes）

- 【確】構文は `kiro-cli chat [OPTIONS] [INPUT]`。`--no-interactive` と、空でない指示（位置引数か、パイプした標準入力）が要る
- 【確】標準入力: 位置引数がないときだけ、ストリーム全体を指示として読む。位置引数と標準入力の併用は不可（位置引数があれば標準入力は読まれない）
- 【確】信頼フラグの綴りは次の 2 つだけ
  - `--trust-all-tools`（すべてのツール呼び出しを自動承認）
  - `--trust-tools=<カンマ区切り>`（V3 のツール ID。3.3.0 以降は V2 のツール名、`@server`、`@builtin`、`*`/`?` パターンも可）
  - **`--tools trust-all` という書き方は公式文書にない**。`/tools trust <name>` は対話中のスラッシュコマンド
- 【確】`--trust-tools=write` は `delete_file` と `str_replace` も信頼する。信頼したツールはワークスペースの外のパスでも動く
- 【確】承認が要るのに信頼されていない呼び出しは、非対話では拒否される（`[denied] tool permission approval is not supported in non-interactive mode...`）。止まって待つのではなく拒否
- 【確】出力: 既定はプレーンテキストを標準出力へ。`--output-format stream-json` で JSON Lines（V2/V3）。失敗時は最終行が `runError` のレコード（3.5.0 以降の V3）。警告は標準エラー
- 【確】終了コード: 0 成功／1 一般的な失敗（認証、引数、コンテキスト超過など）／3 `--require-mcp-startup` で MCP が起動しない／4 指名したエージェントか `--mode` が使えない
- 【確】エージェント未検出は、ターンが始まった後に分かることがあり、その場合は既定エージェントがすでにツールを呼んでいる可能性がある
- 【確】V3 で `--agent` に指定したエージェントが V2 形式（`allowedTools` や `toolsSettings` だけで `permissions` がない）だと「使えない」扱いで終了コード 4
- 【確】`--model <id>` はエージェントの `model` と `chat.defaultModel` より優先。V3 の非対話では、モデルを設定できないと**警告を標準エラーに出して続行する**（別モデルで走りうる）
- 【確】`--agent` を付けると `--mode` は無視される（警告）
- 【確】タイムアウト: 実行全体の時間制限フラグは文書にない。あるのは MCP 接続待ち `mcp.noInteractiveTimeout`（既定 30 秒）と、ワークフロー待ち `KIRO_HEADLESS_WORKFLOW_TIMEOUT_SECS`（既定 6 時間）
- 【確】ログ: Windows は `%TEMP%\kiro-log\logs\kiro-chat.log`、macOS は `$TMPDIR/kiro-log/kiro-chat.log`、Linux は `$XDG_RUNTIME_DIR/kiro-log/kiro-chat.log`。`KIRO_CHAT_LOG_FILE` で変更。`-v`/`-vv`/`-vvv` で詳細化
- 【確】非対話の制限: 途中入力不可、`/model` や `/agent` のピッカー不可、端末 UI は無効
- 【確】`--sandbox` で、サンドボックスが有効にできなければ開始前に終了させられる（V3）

### 2.5 カスタムエージェント（custom-agents、creating、configuration-reference）

- 【確】置き場所: ワークスペース `.kiro/agents/<name>.json|.md`、グローバル `~/.kiro/agents/<name>.json|.md`。同名ならワークスペースが優先。ワークスペース側は「信頼されたワークスペース」でだけ読み込まれる
- 【確】形式は JSON か Markdown（フロントマター＋本文がシステムプロンプト）。フィールドは同じ
- 【確】V3 のフィールド: `name`（省略時はファイル名）、`description`、`prompt`（インラインか `file://`）、`model`、`tools`、`excludedTools`、`permissions.rules`、`resources`（`file://`、`skill://`、knowledgeBase）、`hooks`、`mcpServers`、`includeMcpJson`、`includePowers`、`welcomeMessage`
- 【確】CLI 2.x の `allowedTools`、`toolsSettings`、`toolAliases`、`keyboardShortcut` は旧式。V3 は `toolsSettings` を無視し、`permissions` に置き換える。変換は `/upgrade-agent` か `kiro-cli agent upgrade <directory>`
- 【確】`tools` のタグ: `read`、`write`、`shell`、`web`、`subagent`、`@builtin`、`@mcp`、`@server`、`@server/tool`、`*`
- 【確】`permissions.rules` の各ルール: `capability`（`fs_read`、`fs_write`、`shell`、`web_fetch`、`web_search`、`mcp`、`subagent` ほか）、`match`（glob）、`effect`（`allow`/`ask`/`deny`）、任意で `exclude`。deny が常に勝つ
- 【確】モデルの固定は `"model": "<モデル ID>"`。ID はモデルサービスが返すものと一致が必要。公式の例は `claude-sonnet-4.6`。使えないモデルだと最初のプロンプトが失敗しうる（自動フォールバックなし）
- 【確】作成: 対話内 `/agent create`（AI 補助。`--manual`、`--from`、`--directory workspace|global|<path>`）、または端末から `kiro-cli agent create <name>`。**ファイルを直接置くだけでもよい**（ファイル名がエージェント名）
- 【確】一覧 `kiro-cli agent list`、検証 `kiro-cli agent validate --path ./my-agent.json`、既定の設定 `kiro-cli agent set-default <name>`
- 【確】カスタムエージェントは既定でステアリング、スキル、`AGENTS.md` を継承する（`chat.disableInheritingDefaultResources` で切れる）
- 【未】`kiro-cli agent create` が非対話で完結するか（エディタや質問が開く可能性）。指示書ではファイル直接作成を使う

### 2.6 会話の継続（session-management）

- 【確】毎ターン自動保存。**ディレクトリ単位**で、保存先は `~/.kiro/` のローカル DB。セッション ID は UUID
- 【確】`--resume` / `-r`（そのディレクトリの最新）、`--resume-id <ID>`、`--resume-picker`（対話）、`--list-sessions`、`--delete-session <ID>`
- 【確】`--no-interactive --resume` も使える。モデルを指定しなければ、再開したセッションは元のエージェントとモデルを保つ
- 【確】3.6 以降、別の端末で開いているセッションの再開は待たずにメッセージを出して終了する
- 【確】終了時にセッション ID と再開コマンドが表示される。対話中は `/session-id`。`/chat save <file>.zip` と `/chat load`（V3 は zip）
- 【推】非対話実行の終了時にもセッション ID が出力されるかは明記がない。確実に取るなら実行後に `kiro-cli chat --list-sessions`、または `stream-json` の `sessionId`（エラーレコードには `sessionId` があると明記。成功時のレコードの形は文書で未確認）
- 【確】ステアリング: `.kiro/steering/*.md`（ワークスペース）と `~/.kiro/steering/`（グローバル）。**`AGENTS.md` に対応**（ワークスペース直下、サブディレクトリ、`~/.kiro/steering/`。常に読み込まれる）
- 【確】V3 の非対話は knowledge とコードインテリジェンスが既定で有効。Memory 機能は V3 の機能として別ページあり（本調査では未読）

### 2.7 モデル（models、available-models）

- 【確】一覧は `kiro-cli chat --list-models`（`--format json` で JSON）。対話中は `/model`
- 【確】無料枠で選べるモデルとクレジット倍率（2026-12-03 の表）

| モデル | 倍率 | コンテキスト |
|---|---|---|
| Auto | 1.0x | — |
| Claude Sonnet 4.5 | 1.3x | 200K |
| Claude Sonnet 4.0 | 1.3x | 200K |
| GLM-5 | 0.5x | 200K |
| DeepSeek 3.2 | 0.25x | 128K |
| MiniMax M2.5 | 0.25x | 200K |
| MiniMax M2.1 | 0.15x | 200K |
| Qwen3 Coder Next | 0.05x | 256K |

- 【確】有料のみ: Claude Opus 5.5（2.0x）、Opus 5 / 4.8 / 4.7 / 4.6 / 4.5（2.2x）、Sonnet 5.5 / 5 / 4.6（1.3x）、Haiku 5.5（0.06x、10 万トークン超は 0.3x）、Haiku 4.5（0.4x）、GPT-5.6 Sol（4.4x）/ Terra（2.2x）/ Luna（0.6x）、Grok 4.7（2.7x）、Amazon Ergo（1.2x）、Kimi K3（2.4x）。Claude Fable 5.1 / 5.2（6x）は Enterprise のみ
- 【確】Auto は無料枠では Sonnet 級以上、有料では Opus 級以上へ振り分ける
- 【確】同じ倍率でも消費は一致しない（出力量、思考の深さ、トークナイザの差）。`--effort` を上げると消費が増える
- 【注意】available-models のページに Sonnet 4.0 は 2026-10-14 に提供終了とあるが、比較表には無料枠の列に残っている。文書内の食い違い。実機の `--list-models` が正
- 【未】各モデルの正確な ID 文字列。文書で確認できた ID は例の `claude-sonnet-4.6` だけ。`claude-sonnet-4.5` や `auto` は推測になるので、`--list-models` の出力で確かめる

### 2.8 サブエージェント、フック、MCP

- 【確】どのカスタムエージェントもサブエージェントとして呼べる。親が `description` で選ぶか、プロンプトで名指しする。並列実行可、コンテキストは分離
- 【確】委任させる側は `tools` に `subagent`（または `@builtin`）が要る。V3 で呼べる相手を絞るなら `subagent/<name>`
- 【確】V3 では、サブエージェントのツール呼び出しは親セッションの方針も通る必要がある。非対話では承認待ちにならず拒否される。`trustedAgents` では解決しない
- 【確】フック: エージェントの `hooks`（`SessionStart`、`PreToolUse`、`PostToolUse` など）と単独の Hook ファイル。V3 の非対話でも読み込まれる（2.27.1 以降）。`PreToolUse` は終了コード 2 でツールを止められる。フックの確認要求は `--trust-all-tools` でしか自動承認されない
- 【確】MCP: エージェントの `mcpServers`、`includeMcpJson`。非対話は接続を最大 30 秒待ち、間に合わなければ警告してそのサーバーなしで走る。必須なら `--require-mcp-startup`
- 【確】ほかに ACP サーバー（`kiro-cli acp`）、ワークフロー、クラウドセッション（`--cloud`）、Kiro Crew がある。本件の範囲外

## 3. コマンドと設定の実例

すべて【確】= 公式文書の構文どおりだが、**この PC では未実行**。

### 3.1 導入と確認（人が行う）

```powershell
irm 'https://cli.kiro.dev/install.ps1' | iex
kiro-cli --version
kiro-cli login        # ブラウザで Builder ID / Google / GitHub を選ぶ
kiro-cli whoami
kiro-cli chat --list-models
```

### 3.2 エージェント定義（最小）

`.kiro/agents/worker.json`:

```json
{
  "name": "worker",
  "description": "Implements a single scoped task and reports what changed",
  "prompt": "You are a worker. Do only the task you are given. Report changed files and test results at the end.",
  "model": "claude-sonnet-4.5",
  "tools": ["read", "write", "shell"],
  "permissions": {
    "rules": [
      { "capability": "fs_write", "match": ["src/**", "tests/**"], "effect": "allow" },
      { "capability": "shell", "match": ["npm *", "git status*", "git diff*"], "effect": "allow" },
      { "capability": "shell", "match": ["rm -rf *", "git push*"], "effect": "deny" }
    ]
  }
}
```

- 構造とフィールド名は【確】。`"model": "claude-sonnet-4.5"` の ID は【未】（`--list-models` の表記に合わせて書き換える。迷うなら `model` 行を消して `--model` も付けず、既定に任せる）
- 検証【確】: `kiro-cli agent validate --path .kiro/agents/worker.json`、一覧【確】: `kiro-cli agent list`

### 3.3 1 回走らせて終了

```bash
# 位置引数で渡す【確】
kiro-cli chat --v3 --no-interactive --agent worker --trust-all-tools "<指示>"

# 長い指示は標準入力で渡す（位置引数は付けない）【確】
cat task.md | kiro-cli chat --v3 --no-interactive --agent worker --trust-all-tools

# 信頼するツールを絞る【確】
kiro-cli chat --v3 --no-interactive --agent worker --trust-tools=read,write,shell "<指示>"

# JSON Lines で受ける【確】
kiro-cli chat --v3 --no-interactive --agent worker --trust-all-tools --output-format stream-json "<指示>"

# 終了コードを見る【確】 0 成功 / 1 失敗 / 3 MCP / 4 エージェントかモードなし
echo $?
```

### 3.4 やり直しを同じ会話で頼む

```bash
# そのディレクトリの最新セッションを続ける【確】
kiro-cli chat --v3 --no-interactive --resume --trust-all-tools "<やり直しの指示>"

# ID を指定して続ける【確】（ID は --list-sessions で調べる）
kiro-cli chat --list-sessions
kiro-cli chat --v3 --no-interactive --resume-id <SESSION_ID> --trust-all-tools "<やり直しの指示>"
```

- `--resume` と `--agent` の併用時の挙動は【未】。文書は「`--model` なしなら再開セッションは元のエージェントとモデルを保つ」とだけ書く。再開時は `--agent` を付けない形が文書に沿う
- `--list-sessions` に `--format json` が付くかは【未】

### 3.5 使用量の確認

- 【確】対話中の `/usage`（3.1.0 以降はそのセッションの消費も表示）。「非対話では完全な内訳を出す」と書かれている
- 【未】非対話での呼び方の正確な形（`kiro-cli chat --no-interactive "/usage"` で通るか）は例がない
- 【確】Web の利用状況: https://app.kiro.dev/account/usage （反映は少なくとも 5 分ごと）

## 4. 料金と無料枠

| プラン | 月額 | 月のクレジット | 追加クレジット |
|---|---|---|---|
| Free | $0 | 50 | 買えない |
| Pro | $20 | 1,000 | $0.04/クレジット |
| Pro+ | $40 | 2,000 | 同上 |
| Pro Max | $100 | 5,000 | 同上 |
| Power | $200 | 10,000 | 同上 |

- 【確】Free は恒久の枠。月 50 クレジット、オープンウェイトのモデルと Claude Sonnet 4.5（表では Auto と Sonnet 4.0 も）
- 【確】**Free は追加クレジットを買えず、上限に達したら翌月のリセットまで止まる**。支払い方法の登録なしで使えるので、Free のままなら請求は発生しない（有料への切り替えにはクレジットカードが要る、と料金ページにある）
- 【確】有料プランでも、追加クレジットは「買ったときに即請求」のパック制（最小 $5 = 125 クレジット）。買わなければ上限で止まる。個人プランに自動の従量超過はない（overage は既存の Enterprise 向け）
- 【確】クレジットは小数第 2 位まで計量（最小 0.01）。請求月は UTC の暦月。未使用分は繰り越さない
- 【確】IDE、CLI、Web、モバイル、Crew、ACP、CI の自動化は**同じサブスクリプションのクレジットを共有**する。API キーでの消費もサブスクリプションから引かれる
- 【確】2026-11-01 から、Free からの初回アップグレードは当月の Pro が無料、加えて 500 の試用クレジット（12 か月有効）。翌月 1 日から課金が始まる点に注意
- 【推】無料枠でどこまで行けるか: 50 クレジットを倍率で割ると、Auto（1.0x）基準の作業量で 50、Sonnet 4.5（1.3x）で約 38、Qwen3 Coder Next（0.05x）で約 1,000 に相当する。ただし「1 プロンプト = 1 クレジット」ではなく、複雑な依頼は 1 を超える。小さな試行（数回〜十数回の短いタスク）なら収まる見込みだが、1 タスクあたりの実消費は実測するしかない
- 【未】無料枠に、クレジット以外の制限（レート制限、1 日あたりの上限）があるか。料金ページは「with limits」とだけ書く

## 5. 落とし穴

1. **ハーネスが黙って変わる**: 非対話は無指定だと V2、`--trust-all-tools` を付けると V3。毎回 `--v3` を書く【確】
2. **V2 形式のエージェントは V3 で終了コード 4**: ネット上の古い例（`allowedTools`、`toolsSettings`）をそのまま使うと動かない。`permissions` で書く【確】
3. **承認待ちで固まるのではなく拒否される**: 信頼していないツールは拒否され、実行は続く。成果が出ていないのに終了コード 0、がありうる【推】。標準出力の `[denied]` を確認する
4. **モデル指定が効かなくても続行する**: V3 の非対話は警告を標準エラーに出すだけ。無料枠で有料モデルを指定した場合の挙動は要実測。標準エラーも必ず取る【確】
5. **エージェント未検出の検知が遅れる**: 既定エージェントが先に作業してから終了コード 4 になりうる。先に `kiro-cli agent list` で存在を確かめる【確】
6. **`--trust-tools=write` は削除も含む、ワークスペース外も対象**【確】。範囲は `permissions.rules` の `match` で絞る
7. **標準入力**: 位置引数があると標準入力は読まれない。位置引数なしで標準入力が空だと失敗する【確】。Claude Code の Bash から位置引数で渡すのが単純
8. **同じディレクトリでの並行実行**: セッションはディレクトリ単位で、`--resume` は「そのディレクトリの最新」を拾う。複数のワーカーを同じディレクトリで走らせると、`--resume` が別のワーカーの会話を拾いうる【推】。ワーカーごとに git worktree（別ディレクトリ）を分けるか、`--resume-id` で指名する。開いているセッションの再開はエラーで終了する【確】
9. **ワークスペースの信頼**（permissions の Workspace trust 節）: 未信頼のワークスペースでは `.kiro/agents/`、ステアリング、MCP 設定、スキルを読み込まず、シェルコマンドは許可ルールがあっても毎回確認になる【確】。ただし「`--no-interactive` の実行と V1/V2 はこの関門の対象外で、確認なしにワークスペースの設定を読み込む」と明記されている【確】。信頼の記録はフォルダごとに `~/.kiro/workspace-roots/` に保存される。2.34 以降は `--trust-workspace` で、その 1 回の V3 起動に限り現在のフォルダを信頼できる（保存はしない）【確】。非対話で「シェルの毎回確認」まで外れるのかは文面からは読み切れない【未】。新しい worktree で `[denied]` が出たら `--trust-workspace` を足すか、人が一度その場所で対話起動して信頼する。エージェントをグローバル `~/.kiro/agents/` に置けば読み込みの問題は避けられる
10. **実行全体のタイムアウトがない**: 呼ぶ側（Claude Code の Bash の timeout、または `timeout` コマンド）で切る【推】
11. **ANSI 出力と TTY**: 非対話では端末 UI は無効【確】。プレーンテキスト出力に色コードが混ざるかは【未】。機械処理するなら `--output-format stream-json`
12. **Windows**: 公式の対応シェルは PowerShell / Windows Terminal。Git Bash からの起動、パスの変換（`/c/...`）、`~` の解決は【未】。V3 は解析できない bash / PowerShell コマンドをブロックして書き直させる【確】
13. **自動更新で挙動が変わる**: 既定で自動更新、旧版に戻せない【確】。試行の記録には `kiro-cli --version` を残す
14. **MCP が遅いと黙って外れる**: 30 秒で打ち切り、警告だけで続行【確】

## 6. 未確定・要確認（実機で確かめること）

- この PC での導入と、Git Bash からの `kiro-cli` 起動可否（PATH、パス変換）
- 無料枠で使えるモデルの正確な ID（`kiro-cli chat --list-models`）
- 非対話の 1 タスクあたりの実クレジット消費（実行前後の `/usage` か Web の利用状況）
- 非対話で `/usage` を呼ぶ正確な形
- 非対話実行の出力にセッション ID が出るか、`stream-json` の成功時レコードの形
- `--resume` と `--agent` の併用時の挙動
- 新しい worktree でのワークスペース信頼の扱い（非対話でシェルの確認が外れるか、`--trust-workspace` が `--no-interactive` と併用できるか）
- 保存済みログインの有効期間、切れたときの非対話の挙動（終了コード 1 と推測）
- 無料枠のクレジット以外の制限
- 規約: 料金ページに「third-party automation harnesses（例: OpenClaw）経由で、Kiro のネイティブなインターフェースの外へリクエストを回す利用は不可」とある。一方で「CI/CD などソフトウェア開発の自動化」は可と明記。**公式の `kiro-cli` バイナリをシェルから呼ぶのはネイティブなインターフェースの利用**と読めるが【推】、別エージェントから常時駆動する使い方が該当しないかは明文がない。利用規約の本文（AWS Customer Agreement / Service Terms の Kiro の節）は本調査では未読

## 7. 結論（指示書に書くこと）

- 前提として人が行う: PowerShell で導入 → `kiro-cli login`（Builder ID など、無料枠）→ `kiro-cli whoami` と `kiro-cli --version` を記録。API キーは無料枠では使えない
- プランは Free のままにする。Free は追加クレジットを買えず上限で止まるので、請求は出ない。アップグレードの案内には応じない
- エージェントは `.kiro/agents/<name>.json`（またはグローバル）に **V3 形式**（`tools` + `permissions.rules`）で直接書く。`allowedTools` / `toolsSettings` は使わない。`kiro-cli agent validate --path` と `kiro-cli agent list` で確かめる
- モデル ID は `kiro-cli chat --list-models` の出力から写す。無料枠は Auto、Sonnet 4.5、オープンウェイト系。節約するなら倍率の低いモデル
- 実行は必ず `kiro-cli chat --v3 --no-interactive --agent <name> --trust-all-tools "<指示>"`。`--v3` を省かない。`--tools trust-all` は存在しない
- 標準出力と標準エラーを両方ファイルに取り、終了コード（0/1/3/4）と `[denied]`、モデル警告を確認する
- やり直しは同じディレクトリで `--resume`、または `--list-sessions` で調べた ID を `--resume-id` に渡す
- ワーカーを並行させるなら worktree を分ける（セッションがディレクトリ単位のため）
- 呼ぶ側でタイムアウトを掛ける
- 試行の前後で利用状況（`/usage` か app.kiro.dev/account/usage）を見て、1 タスクの消費を実測して記録する
- プロジェクトの約束事は `AGENTS.md` か `.kiro/steering/` に置けば、カスタムエージェントにも既定で渡る

## 8. 出典

すべて 2026-12-03 取得。公式（kiro.dev）。ページに日付表記なし。

- CLI commands: https://kiro.dev/docs/reference/cli-commands/
- Headless mode: https://kiro.dev/docs/cli/headless/
- Exit codes: https://kiro.dev/docs/reference/exit-codes/
- Choose an agent harness: https://kiro.dev/docs/cli/agent-harness/
- Setup & First Run（ログの場所、診断）: https://kiro.dev/docs/cli/setup/
- Installation: https://kiro.dev/docs/getting-started/installation/
- Authentication: https://kiro.dev/docs/getting-started/authentication/
- Custom agents: https://kiro.dev/docs/custom-agents/
- Creating custom agents: https://kiro.dev/docs/custom-agents/creating/
- Agent configuration reference: https://kiro.dev/docs/custom-agents/configuration-reference/
- Invoking as sub-agents: https://kiro.dev/docs/custom-agents/subagents/
- Session management: https://kiro.dev/docs/cli/chat/session-management/
- Steering（AGENTS.md）: https://kiro.dev/docs/steering/
- Slash commands（/usage）: https://kiro.dev/docs/reference/slash-commands/
- Models overview（倍率と無料枠の表）: https://kiro.dev/docs/models/
- Available models: https://kiro.dev/docs/models/available-models/
- Billing: https://kiro.dev/docs/billing/
- Add-on credits: https://kiro.dev/docs/billing/add-on-credits/
- Billing related questions: https://kiro.dev/docs/billing/related-questions/
- Pricing: https://kiro.dev/pricing/
- CLI troubleshooting: https://kiro.dev/docs/cli/troubleshooting/
- Permissions（Workspace trust の節だけ読んだ）: https://kiro.dev/docs/permissions/

第三者の情報源は使っていない。読んでいない公式ページ: Permissions の詳細、Hooks、MCP、Memory、Workflows、Cloud sessions、upgrade-agent、利用規約の本文、changelog、GitHub リポジトリ。
