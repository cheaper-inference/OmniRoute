# Supply-Chain Gates (Phase 8 · Block A) (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../security/SUPPLY_CHAIN.md) · 🇪🇹 [am](../../../am/docs/security/SUPPLY_CHAIN.md) · 🇸🇦 [ar](../../../ar/docs/security/SUPPLY_CHAIN.md) · 🇦🇿 [az](../../../az/docs/security/SUPPLY_CHAIN.md) · 🇧🇬 [bg](../../../bg/docs/security/SUPPLY_CHAIN.md) · 🇧🇩 [bn](../../../bn/docs/security/SUPPLY_CHAIN.md) · 🇧🇦 [bs](../../../bs/docs/security/SUPPLY_CHAIN.md) · 🇨🇿 [cs](../../../cs/docs/security/SUPPLY_CHAIN.md) · 🇩🇰 [da](../../../da/docs/security/SUPPLY_CHAIN.md) · 🇩🇪 [de](../../../de/docs/security/SUPPLY_CHAIN.md) · 🇬🇷 [el](../../../el/docs/security/SUPPLY_CHAIN.md) · 🇪🇸 [es](../../../es/docs/security/SUPPLY_CHAIN.md) · 🇪🇪 [et](../../../et/docs/security/SUPPLY_CHAIN.md) · 🇮🇷 [fa](../../../fa/docs/security/SUPPLY_CHAIN.md) · 🇫🇮 [fi](../../../fi/docs/security/SUPPLY_CHAIN.md) · 🇫🇷 [fr](../../../fr/docs/security/SUPPLY_CHAIN.md) · 🇮🇪 [ga](../../../ga/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [gu](../../../gu/docs/security/SUPPLY_CHAIN.md) · 🇳🇬 [ha](../../../ha/docs/security/SUPPLY_CHAIN.md) · 🇮🇱 [he](../../../he/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [hi](../../../hi/docs/security/SUPPLY_CHAIN.md) · 🇭🇷 [hr](../../../hr/docs/security/SUPPLY_CHAIN.md) · 🇭🇺 [hu](../../../hu/docs/security/SUPPLY_CHAIN.md) · 🇦🇲 [hy](../../../hy/docs/security/SUPPLY_CHAIN.md) · 🇮🇩 [id](../../../id/docs/security/SUPPLY_CHAIN.md) · 🇳🇬 [ig](../../../ig/docs/security/SUPPLY_CHAIN.md) · 🇮🇹 [it](../../../it/docs/security/SUPPLY_CHAIN.md) · 🇬🇪 [ka](../../../ka/docs/security/SUPPLY_CHAIN.md) · 🇰🇭 [km](../../../km/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [kn](../../../kn/docs/security/SUPPLY_CHAIN.md) · 🇰🇷 [ko](../../../ko/docs/security/SUPPLY_CHAIN.md) · 🇱🇹 [lt](../../../lt/docs/security/SUPPLY_CHAIN.md) · 🇱🇻 [lv](../../../lv/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [ml](../../../ml/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [mr](../../../mr/docs/security/SUPPLY_CHAIN.md) · 🇲🇾 [ms](../../../ms/docs/security/SUPPLY_CHAIN.md) · 🇲🇹 [mt](../../../mt/docs/security/SUPPLY_CHAIN.md) · 🇲🇲 [my](../../../my/docs/security/SUPPLY_CHAIN.md) · 🇳🇵 [ne](../../../ne/docs/security/SUPPLY_CHAIN.md) · 🇳🇱 [nl](../../../nl/docs/security/SUPPLY_CHAIN.md) · 🇳🇴 [no](../../../no/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [or](../../../or/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [pa](../../../pa/docs/security/SUPPLY_CHAIN.md) · 🇵🇭 [phi](../../../phi/docs/security/SUPPLY_CHAIN.md) · 🇵🇱 [pl](../../../pl/docs/security/SUPPLY_CHAIN.md) · 🇵🇹 [pt](../../../pt/docs/security/SUPPLY_CHAIN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/SUPPLY_CHAIN.md) · 🇷🇴 [ro](../../../ro/docs/security/SUPPLY_CHAIN.md) · 🇷🇺 [ru](../../../ru/docs/security/SUPPLY_CHAIN.md) · 🇱🇰 [si](../../../si/docs/security/SUPPLY_CHAIN.md) · 🇸🇰 [sk](../../../sk/docs/security/SUPPLY_CHAIN.md) · 🇸🇮 [sl](../../../sl/docs/security/SUPPLY_CHAIN.md) · 🇷🇸 [sr](../../../sr/docs/security/SUPPLY_CHAIN.md) · 🇸🇪 [sv](../../../sv/docs/security/SUPPLY_CHAIN.md) · 🇰🇪 [sw](../../../sw/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [ta](../../../ta/docs/security/SUPPLY_CHAIN.md) · 🇮🇳 [te](../../../te/docs/security/SUPPLY_CHAIN.md) · 🇹🇭 [th](../../../th/docs/security/SUPPLY_CHAIN.md) · 🇹🇷 [tr](../../../tr/docs/security/SUPPLY_CHAIN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/SUPPLY_CHAIN.md) · 🇵🇰 [ur](../../../ur/docs/security/SUPPLY_CHAIN.md) · 🇺🇿 [uz](../../../uz/docs/security/SUPPLY_CHAIN.md) · 🇻🇳 [vi](../../../vi/docs/security/SUPPLY_CHAIN.md) · 🇳🇬 [yo](../../../yo/docs/security/SUPPLY_CHAIN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/SUPPLY_CHAIN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/SUPPLY_CHAIN.md)

---

OmniRoute 、npm + Dockerアーティファクトを公開します。 These gates provide provenance, inventory (SBOM) and CVE scanning, all OSS, plugged into release workflows.**アドバイザリーファースト**posture — they report now, promote to blocking after the 1st green release.

| ゲート                 | 道具                                                                                           | どこ                                                  | ブロック？                     | 出力                                                        |
| ---------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------ | ----------------------------------------------------------- |
| SLSA来歴 (npm)         | `npm --provenance` (OIDC)                                                                      | `npm-publish.yml`                                     | パブリッシュが失敗した場合のみ | バッジ npmjs / `npm audit signatures`                       |
| SBOM                   | `@cyclonedx/cyclonedx-npm`                                                                     | `npm-publish.yml`                                     | 生成が失敗した場合のみ         | アセット+アーティファクトをリリースする                     |
| SBOM画像               | `anchore/sbom-action` (syft)                                                                   | `docker-publish.yml` (マージ)                         | 勧告                           | CycloneDXワークフロー実行アーティファクト                   |
| SBOMイメージ証明書     | `docker/build-push-action`経由のBuildKit (`sbom: generator=…`、ピン留めされた syft スキャナー) | `docker-publish.yml` (ビルド、4 つのバリアントすべて) | ビルドが失敗した場合のみ       | SPDX SBOM attached to the image index in the registry       |
| 出所画像証明書         | BuildKit経由`docker/build-push-action` (`provenance: mode=max`)                                | `docker-publish.yml` (ビルド、4 つのバリアントすべて) | ビルドが失敗した場合のみ       | SLSA provenance attached to the image index in the registry |
| トリビーCVE (SARIF)    | `aquasecurity/trivy-action`                                                                    | `docker-publish.yml` (マージ)                         | 勧告                           | SARIF (HIGH+CRITICAL) → [セキュリティ] タブ                 |
| トリビーCRITICALゲート | `aquasecurity/trivy-action`                                                                    | `docker-publish.yml` (マージ)                         | **ブロッキング**               | 修正可能なCRITICAL上の`exit-code: '1'`                      |
| OSV vulnCount          | `osv-scanner` (`check:vuln-ratchet --ratchet`)                                                 | `ci.yml` (`quality-extended`)                         | **ブロッキング**               | ラチェット`metrics.vulnCount` (方向:下)                     |
| OpenSSFスコアカード    | `ossf/scorecard-action`                                                                        | `scorecard.yml` (クロン)                              | 勧告                           | SARIF →セキュリティ+バッジ                                  |

Both `audit:deps` and `check:vuln-ratchet` skip the advisories covered by a reviewed, expiring entry in `config/quality/dependency-audit-exceptions.json` (dev-only paths, listed and non-critical advisories only). `docs/architecture/QUALITY_GATES.md` → 「依存関係に関する勧告の例外」を参照してください。

CVEラチェットが使用するイメージ**二段階**in `docker-publish.yml`: the SARIF step (`HIGH,CRITICAL`, `exit-code: 0`) keeps HIGH+CRITICAL visible in the Security tab without blocking; the _CRITICAL gate_ step (`severity: CRITICAL`, `ignore-unfixed: true`, `exit-code: 1`) fails the release on a CRITICAL CVE**修正が利用可能**。 `ignore-unfixed` prevents blocking the release for a base-image CVE without an upstream patch.

## 画像証明書の検証

証明されたSPDX SBOM 、 BuildKitデフォルトである最終イメージ段階をカバーします。 `merge`ジョブは引き続き`anchore/sbom-action`使用して、 `main`以外のバージョンのワークフロー実行アーティファクトとして補完的なCycloneDX SBOMを公開します。これはGitHubリリースにアタッチされていません。ジョブには`contents: read`しかないため、アクションのリリースのアップロードはオフになります。

`<version>`証明書を含む公開バージョンに置き換えて、次のコマンドを実行します。

```sh
docker buildx imagetools inspect ghcr.io/cheaper-inference/omniroute:<version> --format '{{ json .SBOM }}'
docker buildx imagetools inspect ghcr.io/cheaper-inference/omniroute:<version> --format '{{ json .Provenance }}'
```

同じコマンドは`-web`、 `-bun`、および`-web-bun`タグ接尾辞とDocker Hub 上の`diegosouzapw/omniroute`イメージで機能します。

## ⚠️ CVEの変動 (osv/Trivyゲートのブロック)

osvとTrivyは、**継続的に増加する**CVEデータベースに対して依存関係を比較します。**依存関係に全く触れていない**PRでも、既存の依存関係に新しいCVEが公開されたために突然赤くなることがあります（osv: 測定された`vulnCount` > ベースライン; Trivy: イメージ内の新しい修正可能なCRITICAL）。**これは、ブロックするCVEゲートの予期される運用上の動作であり、製品の退行ではありません。**

osvまたはTrivyが新たに公開されたCVEによって赤くなった場合の対処法は次のとおりです。

1.  **影響を受ける依存関係を更新する**（推奨） — `package.json`の`overrides`（推移的依存関係）を介してパッチ適用済みのバージョンにアップグレードするか、パッチ適用済みのベースでイメージを再構築します。
2.  **アップストリームの修正がない場合：**
    - **osv:** `config/quality/quality-baseline.json`内の`metrics.vulnCount`を再ベースライン化します（`npm run quality:ratchet -- --update`は専用ゲートをカバーしないため、手動で値を編集し、`direction:down`を設定します）。これには正当化のメモと追跡課題を添えます。
    - **Trivy:** `.trivyignore`にエントリを追加します（1行に1つのCVE-ID）。これには正当化のコメントと追跡課題を添えます。`ignore-unfixed: true`は、パッチのないCVEを自動的にカバーします。

ツールが存在しない場合や測定が失敗した場合（osv-scannerがPATHにない、osv.dev/ネットワークに到達できない、無効なJSONなど）、両方のゲートは**正常にスキップ**します（終了コード0）。 — **測定**の失敗がブロックすることはなく、**測定された**退行のみがブロックします。

## 退職後の依存リスク

固定されたプロンプトフー開発ツールをアップグレードした後、ルート ロックファイルには`extract-zip`またはその依存関係エッジが含まれなくなりました。これにより、以前に受け入れられ、 #14482で追跡されていた`promptfoo` → `@openai/codex-security` → `extract-zip`チェーンが廃止されます。 `tests/unit/extract-zip-14482-exposure.test.ts`の回帰チェックはその再導入を拒否し、実稼働コードからのインポートの禁止を維持します。

現在の依存関係の修復では、互換性オーバーライドの範囲が Azure ID のMSALクライアントと get-uri のFTPクライアントにも適用されます。 Azure トークンの取得とFTPの取得は、制御されたトランスポートを使用してテストされます。どちらのOpenCodeパッケージも独自のビルド スイートとテスト スイートを実行します。レジストリ アドバイザリ カウントは、ある時点での測定値であり、ロックファイルがコミットされた後に変更される可能性があります。

## バックログ: Scorecardアドバイザリ → ブロッキング

Scorecardレポートを含む最初のグリーンリリース後:

- Scorecard: スコアラチェット (測定されたスコアを固定し、減少させない)。

フェーズ7のゲート (osv-scanner, gitleaks, actionlint+zizmor) を補完します。zizmor はワークフロー自体を監査し、Scorecard はリポジトリの全体的な姿勢を測定します。
