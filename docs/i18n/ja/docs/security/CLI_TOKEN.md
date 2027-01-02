# CLI Machine-ID Token (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## 概要

OmniRoute CLI コマンドは、`x-omniroute-cli-token` リクエストヘッダーで送信される
`HMAC-SHA256(machine-id, salt)` トークンを使用して、ローカル管理 API に対して認証を行います。

これにより、CLI サブコマンド（`omniroute status`、`omniroute providers` など）は、
呼び出しのたびにユーザーが JWT やパスワードを指定しなくても、管理エンドポイントを呼び出せます。

## 仕組み

1. `getMachineTokenSync()` `node-machine-id`経由でハードウェア マシンID読み取ります (失敗すると空の文字列に戻り、 CLI認証が無効になります)。
2. これは`HMAC-SHA256(machine_id, salt)`を計算し、完全な 64 文字の 16 進ダイジェスト—を返します。これは、このマシンに関連付けられた決定的で不可逆的なトークンです。
3. CLI、このマシンのサーバー (そのサーバーのポート上のループバックURL (`localhost`、 `127.0.0.0/8`、またはループバックIPv6)) にのみトークンを`x-omniroute-cli-token`として送信します。これらは、 `PORT` (未設定の場合は 20128)、 `DASHBOARD_PORT`、 `API_PORT`のポート、および実行中のサーバーが`<DATA_DIR>/server/.ports/`に書き込んだポートです。別のプログラムは他のポートで応答できるため、そこでAPIキーまたはコンテキストを使用します。 `OMNIROUTE_CLI_TOKEN`で設定したトークンは、任意のループバックURLに送信されます。トークンを運ぶリクエストは`redirect: error`使用するため、ローカル リダイレクトはトークンを別のオリジンに転送できません。リモート コンテキストは、代わりにスコープ指定されたアクセス トークンを使用します。派生が利用できない場合、 CLIはヘッダーを省略し、 `omniroute doctor`空のトークンを有効なものとして扱う代わりに失敗を報告します。
4. サーバー (`src/server/authz/policies/management.ts`) は、同じソルトを使用して予期されるトークンを再計算し、 `timingSafeEqual`を介して比較して、タイミングベースの抽出を防ぎます。

## セキュリティプロパティ

| 財産                            | 詳細                                                                                                                                                                                                          |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ループバックのみ**            | サーバーの信頼できるピアローカリティ スタンプ (実際のTCPピア アドレスから派生) がループバックを示している場合にのみ受け入れられます。クライアント制御の`Host`ヘッダーは、局所性に関して決して信頼されません。 |
| **定数時間比較**                | `crypto.timingSafeEqual`タイミング攻撃を防ぎます。                                                                                                                                                            |
| **不可逆的**                    | HMAC出力ではマシン ID を回復できません。                                                                                                                                                                      |
| **`always` -protectedルート上** | 他の管理ルートと同様に受け入れられます。トークンは`isAlwaysProtectedPath()`の前にチェックされ、ログインが無効な場合にのみこれらのルートがロックされたままになります。                                         |
| **輸出不可**                    | トークンがディスクに書き込まれたり、ログに記録されることはありません。                                                                                                                                        |

## デフォルトのソルト（インストールごとにランダム）

`OMNIROUTE_CLI_SALT` が設定されていない場合、ソルトは一度だけ生成され、`<DATA_DIR>/cli-token-salt.json`（モード `0600`）に永続化されるランダムな64文字の16進数文字列です。リポジトリに含まれるリテラル `omniroute-cli-auth-v1` ではありません。`src/lib/machineToken.ts` の `getActiveSalt()` と、それに対応する `bin/cli/utils/cliToken.mjs` は同じファイルを読み取るため、サーバーと、このインストール環境で実行されるすべての CLI は同じ値を使用します。リポジトリに含まれるリテラルは、永続化されたソルトも環境変数のソルトもまだ確立できない場合（たとえば、サーバーが一度も実行されていない、CLI のみの新規インストール）に限り、最後の手段として使用されます。これにより、以前の固定リテラルによるデフォルトの脆弱性が解消されます。`/etc/machine-id` は一般にすべてのユーザーが読み取り可能であるため、そうでなければ任意のローカルユーザーが、`OMNIROUTE_CLI_SALT` を設定していないすべてのインストール環境で同じトークンを導出できてしまいます。

ソルトを読み取ることも作成することもできない場合、サーバーと CLI はどちらも、互換性維持のためのフォールバックを使用する前に、プロセスごとに1回警告を出力します。警告には、ソルト、トークン、ファイルシステムパス、生のエラーは含まれません。`DATA_DIR` へのアクセスを復元するか、`OMNIROUTE_CLI_SALT` を設定してから、影響を受けたプロセスを再起動してください。この警告により障害が可視化されますが、公開されているフォールバックソルトが非公開になるわけでも、CLI 認証が無効になるわけでもありません。既存の有効な永続化済みソルトと、明示的な環境変数によるオーバーライドでは、以前のトークン値が維持されます。

## ソルトのローテーション

コードを変更せずに派生トークンをローテーションするには、`OMNIROUTE_CLI_SALT` を設定します。これは常に、インストールごとに永続化されたソルトよりも優先されます。ローテーション後、このマシン上のすべての CLI プロセスは新しいトークンを自動的に使用します。プロセス一覧からの漏洩によって、以前の派生値が露出した可能性がある場合に有用です。

```bash
# 永続的なローテーション（シェルプロファイルに追加）
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# 新しいトークンが使用されていることを確認
omniroute status
```

## レガシー形式（SHA-256、32文字）— 引き続き利用可能

上記の HMAC 形式が導入される前、CLI は
`bin/cli/utils/cliToken.mjs`（`src/lib/machineToken.ts` の `getLegacyCliTokenSync`）で、
`SHA-256(machineId + salt).hex[0..32]`（32文字のプレフィックス）としてトークンを派生していました。

後方互換性のため、サーバーは**両方**の形式を受け入れます。検証側は
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` を構築し、受信したヘッダーを
`timingSafeEqual` を使用して各トークンと比較します
（`src/server/authz/policies/management.ts` および `src/lib/middleware/cliTokenAuth.ts`）。
したがって、トークンが64文字の HMAC ダイジェストまたは32文字のレガシー SHA-256 プレフィックスの**いずれか**と一致すれば有効です。

**オプトアウト：** CLI トークン機構を完全に無効化するには、`OMNIROUTE_DISABLE_CLI_TOKEN=true`（環境変数または `.env`）を設定します。その場合、すべてのアクセスで明示的な API キーが必要になります。マルチユーザーホストでは、`machine-id` はユーザー単位ではなくデバイス単位であり、同じホスト上の別のユーザーが同じトークンを算出できるため、この設定を推奨します。

## ファイル

| ファイル                                  | 目的                                            |
| ----------------------------------------- | ----------------------------------------------- |
| `src/lib/machineToken.ts`                 | トークン導出 (`getMachineTokenSync`)            |
| `bin/cli/utils/cliToken.mjs`              | 同じ派生の CLI 側ミラー                         |
| `<DATA_DIR>/cli-token-salt.json`          | インストールごとにランダムに保存されるソルト    |
| `<DATA_DIR>/server/.ports/`               | 実行中のサーバーの PID とポート                 |
| `src/lib/runtime/serverPortsFile.ts`      | ファイルを`server/.ports/`に書き込みます        |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER`定数                          |
| `src/server/authz/policies/management.ts` | サーバー側の検証                                |
| `src/server/authz/routeGuard.ts`          | ループバック ホスト チェック (`isLoopbackHost`) |

## 関連項目

- `docs/security/ROUTE_GUARD_TIERS.md` — ルート保護の階層
- `docs/architecture/AUTHZ_GUIDE.md` — 認可パイプライン全体
