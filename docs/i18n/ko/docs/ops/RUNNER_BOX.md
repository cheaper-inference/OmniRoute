# Self-Hosted Runner Box Operations (.113 pool) (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

자체 호스팅 풀은 다음에서 실행됩니다.** .113** 상자(`tomni-proxmox-113`). 2026-10-18 이후 각 OmniRoute 주자는** 하나의 역할** , 레이블 1개, memory/CPU 예산은 작업 부하 측정에 맞춰 조정됩니다. Turbopack 슬롯은 빌드에 필요한 것을 얻습니다. 다른 슬롯은 측정된 피크에 맞게 크기가 조정됩니다. 이 상자는 Turbopack 빌드가 Release-Green 웹팩 빌드 및 Lint 작업과 일치하는 경우에만 오버커밋됩니다. 호스트 스왑(16 GB)은 이를 흡수하고 풀 요청 빌드가 호스트로 실행되기 때문에 Turbopack 슬롯은 대부분의 시간 동안 유휴 상태입니다.

| 달리는 사람          | 상표            | 역할                                                                                                                                       | `MemoryHigh` / `MemoryMax` | `CPUQuota` |
| -------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- | ---------- |
| `omniroute-113-5`    | `omni-build`    | Turbopack 빌드: `ci.yml` `Build` (push/dispatch 전용), Docker amd64, `npm-publish`, `nightly-v4-build`, `preview-artifact`, 야간 a11y 빌드 | 56 GB / 60 GB (스왑 0)     | 1600 %     |
| `omniroute-113-6`    | `omni-release`  | 릴리스-그린(`release-green` + `main-green`), 웹팩 빌드                                                                                     | 20 GB / 24 GB (4 GB 스왑)  | 800 %      |
| `omniroute-113-2`    | `omni-light`    | nightlies(Schemathesis, Promptfoo, garak, k6)                                                                                              | 12 GB / 16 GB (4 GB 스왑)  | 600 %      |
| `omniroute-113`      | `omni-light`    | 위와 같은 수영장                                                                                                                           | 8 GB / 12 GB               | 400 %      |
| OmniHeuris, OmniMind | (그들의 저장소) | Didabot 전용(피크 각각 155 MB, 2026-10-18)                                                                                                 | 4 GB / 6 GB                | 각각 200%  |

2026년 10월 18일 측정:

| 의지      | 값                                      | 일정 관리의 의미                                                                                                                                                                                                                                                                                                                                                           |
| --------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RAM / CPU | **GB / 32코어**                         | Turbopack 프로덕션 빌드는 49 GB 무제한(`tests/unit/ci-build-bundler-webpack.test.ts`)으로 최고치를 기록했습니다. Next 16.3.8에서는 컴파일 단계에서만 ~ 40 GB ( `next-build` 의 36 GB RSS + 3 GB 의 17개 로더 작업자, 2026-10-18 측정)를 보유합니다. ~ 14–16 GB 의 웹팩 빌드. 하나의 Turbopack + 하나의 웹팩 빌드가 서로 맞습니다. 두 개의 Turbopack 빌드는 그렇지 않습니다 |
| 교환      | 16 GB                                   | `omniroute-113-5` 스왑 오프(`MemorySwapMax=0`)로 실행되므로 상자를 교체하는 대신 런어웨이 빌드가 최대로 잘립니다.                                                                                                                                                                                                                                                          |
| `/tmp`    | **12 GB tmpfs = RAM**                   | 거기에 주차된 모든 것은 기억입니다. 남은 음식은 3시간 후에 쓸어냅니다.                                                                                                                                                                                                                                                                                                     |
| CPU       | 32개 코어에서 60 로드가 관찰되었습니다. | 할당량 이전에 하나의 Turbopack 빌드(~ 1166 % CPU)와 동일한 상자의 적용 범위 제품군으로 인해 다른 청취자의 하트비트(`The self-hosted runner lost communication`, #16853)가 고갈되었습니다.                                                                                                                                                                                  |
| 주자      | **청취자 7명** (2026-10-28)             | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7` `omni-build` 도 운반합니다. `omniroute-113-3/-4/-8` 저장소에서 삭제되었습니다(2026-10-28).                                                                                                                                                                                                                          |

제한은 각 장치의 `/etc/systemd/system/actions.runner.<…>.service.d/override.conf` (이전 값은 `override.conf.bak-20261018` 로 유지됨)에 적용되며 `systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` — no restart를 사용하여 실시간으로 적용되었으므로 실행 중인 작업이 건드리지 않았습니다. 라벨은 러너 API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`)를 통해 변경되며 라이브에서도 변경됩니다.

## janitor 설치(최초 1회, 해당 머신에서)

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron(root): 30분마다 실행하고 /var/log/runner-janitor.log에 기록
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

`lsof`는 필수입니다. janitor는 경로를 제거하기 전에 열린 파일을 한 번
스냅샷으로 확인하여 해당 경로가 유휴 상태임을 검증하며, 이 도구가 없으면 아무것도
제거하지 않고 그 사실을 알립니다(exit 1). 모든 변경 사항은 먼저 `--dry-run`으로
시험하세요. 실제로 수행할 작업을 정확히 출력하며 아무것도 건드리지 않습니다.

매번 실행할 때 수행하는 작업: **tmpfs에서는 3시간**, 디스크의
`_work/_temp`에서는 24시간이 지난 자체 잔여물(`runner-*`, `omniroute-*`,
`next-build*`, `e2e-build.tar.gz`)을 정리합니다. 75분보다 오래된 `next-build`를
종료합니다(어떤 작업도 그렇게 오래 실행되지 않습니다. 2026-08-27에는 GitHub가
작업을 유실된 것으로 선언한 후에도 한 작업이 70분 동안 실행되었습니다). 유닛이
**중지된** runner의 48시간 이상 된 체크아웃을 제거합니다. 디스크 사용률 ≥ 85%,
메모리 PSI `full/avg60` ≥ 10%, listener 수가 `MAX_ACTIVE_RUNNERS`보다 많은 경우
경고합니다(omniroute/기타 내역 포함). Exit 1 = 확인이 필요하므로 로그를 읽으세요.

75분 규칙은 GitHub가 이미 포기한 작업의 빌드를 감지하지 못합니다.
`Runner.Listener`가 작업을 갱신할 수 없으면 `_diag/Runner_*.log`에
`POST request to …/renewjob timed out after 100 seconds`가 표시되고, 마지막 갱신 성공
후 약 10분이 지나면 API가 작업을 `completed`(실패)로 보고하지만 `next-build`는
연결된 작업 없이 계속 실행됩니다(2026-10-18: #17066의 Build는 19:43에 실패 처리되었지만,
해당 빌드는 5분 후에도 여전히 40 GB를 점유하고 있었습니다). 최신
`_diag/Worker_*.log`에서 ref를 확인한 다음, PID를 기준으로 빌드 트리만 SIGTERM으로
종료하세요. 대상은 `next-build`, `npm run build`, `build-next-isolated.mjs` 및
`_work` worker입니다. `Runner.Listener`, `RunnerService.js` 또는 `Runner.Worker`는
절대 건드리지 마세요. worker가 작업을 취소된 것으로 보고하면 listener는 자동으로
다시 온라인 상태가 됩니다.

## Runner 유닛: KillMode

runner의 기본 `KillMode=process`는 유닛이 중지되거나 재시작될 때
`Runner.Worker → npm → next-build`를 계속 실행된 상태로 남깁니다. 이 고아 빌드는
연결된 작업 없이 RAM과 CPU를 계속 소모합니다. 모든 OmniRoute 유닛에는
`KillMode=mixed`가 설정된 drop-in
(`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`)이
있습니다. 먼저 listener에 SIGTERM을 보내고, `TimeoutStop` 시점에 전체 cgroup에
SIGKILL을 보냅니다. 이 설정은 유닛이 다음에 재시작될 때 적용됩니다. **한 번에
runner 하나만, 유휴 상태일 때에만** 재시작하고, 유휴 상태 확인과 재시작을 동일한
명령에서 수행하세요.

## 운영 규칙

- **레이블에 의해 시행되는 — 한 번에 하나의 Turbopack 빌드입니다.** 전체 Turbopack `next build` 실행하는 모든 작업은 `[self-hosted, omni-build]` 대상으로 하며**`omniroute-113-5`** `ci.yml` `Build`, `npm-publish.yml` `publish`, `nightly-v4-build`, `preview-artifact`, nightly a11y 빌드(#16853) 및 `docker-publish.yml` 라벨이 있습니다.** amd64** ( BuildKit — Turbopack 내부의 웹팩이 패닉 상태에 빠졌습니다. 33253576569를 실행하세요). arm64 Docker 다리는 `ubuntu-24.04-arm` 에 유지됩니다. `docker-publish` amd64는 `ci.yml` `Build` (`cancel-in-progress: false`)와 `heavy-build-main` 동시성 그룹을 공유합니다. Docker 엔진은 `omniroute-113-5` 에 있어야 합니다. 두 번째 Turbopack 슬롯은 78 GB (2 × 33–37 GB + 상자의 나머지 부분)에 맞지 않습니다. 두 번째 슬롯은 웹팩 빌드에만 안전합니다.
- **풀 요청 빌드가 호스팅되어 실행됩니다(2026-10-18).** `ci.yml` `Build` `push` 및 `workflow_dispatch` 에 대해서만 `omni-build` 에 도달합니다. 모든 `pull_request` (자체 원본 또는 포크) 및 `merge_group` Build는 webpack을 사용하여 `ubuntu-latest` 에서 실행됩니다. 모든 자체 원본 PR 슬롯으로 라우팅되면 Turbopack 빌드는 이를 29~58분 동안 유지했고, 18개의 빌드는 최대 18시간 동안 대기열에 추가되었으며, 릴리스 라인의 자체 푸시 빌드는 40개의 작업에 한 번씩 슬롯을 얻었습니다. 호스팅된 동일한 PR 빌드는 PR 의 다른 작업 옆에 8~12분 정도 걸립니다. `npm-publish` 번들러인 Turbopack 은 기본 브랜치(04:41 UTC)의 야간 a11y 빌드, 슬롯에 도달하는 모든 푸시 또는 디스패치 빌드, 그리고 `npm-publish` 자체에 의해 릴리스 라인에서 계속 실행됩니다. `tests/unit/build/heavy-build-queue.test.ts` 4절 게이트를 고정합니다.
- **Turbopack 슬롯의 크기를 측정된 요구량 이하로 조정하지 마십시오.** 2026-10-18 18:06에 `omni-release` 위한 공간을 확보하기 위해 슬롯이 56G/60G 에서 40G/44G 로 낮아졌습니다. 컴파일 단계는 전체 실행 동안 `MemoryHigh` 에 있었고(메모리 PSI `full` 30~43%) cgroup을 공유하는 `Runner.Listener` 는 작업을 갱신할 수 없었습니다. 2026-10-17 소유자의 56G/60G 같은 날 복원되었습니다. 해당 값 미만에서는 빌드가 실패하지 않습니다. 그것은 흔들리고 일자리를 잃습니다.
- **Release-Green에는 자체 슬롯(2026-10-18)이 있습니다.** 그때까지는 두 가지 Release-Green 검증이 모두 `omni-build` 에서 실행되었습니다. 모든 푸시(~10/hour, 하루에 100번의 푸시 실행 중 97번이 작업 중에 취소됨)와 하루에 3번의 ~ 2시간 전체 스윕(05:29 스윕이 슬롯을 위해 6시간을 대기함) — 단일 빌드 슬롯이 여러 번 초과 구독되었고 자체 원본 PR 빌드가 몇 시간 동안 대기했습니다. `release-green` 및 `main-green` 이제 `OMNIROUTE_USE_TURBOPACK=0` 사용하여 `omni-release` (`omniroute-113-6` 만 해당)를 대상으로 하며 시작된 실행은 더 이상 새로운 푸시로 인해 취소되지 않습니다(보류 중인 슬롯은 여전히 폭풍을 축소합니다). `tests/unit/build/runner-capacity-routing.test.ts` 라우팅, 웹팩 스위치를 고정하며 `omni-release` 에서는 Turbopack 으로 빌드되는 것이 없습니다.
- **라이트 풀: `omni-light`.** `omniroute-113` 및 `omniroute-113-2` 백엔드 전용 `next build` (~ 5–6 GB; webpack)가 필요한 nightlies를 실행합니다. `omniroute-113` 2026-10-18까지 `MemoryHigh=4G` 가졌습니다. — Promptfoo 빌드는 그곳에서 54분 동안 복구되었습니다. 8 GB 조절을 제거합니다.
- **의도적으로 청취자를 줄였습니다.** 4개의 OmniRoute 장치는 2026년 8월 29일 — 에서 비활성화되었습니다. 각 추가 수신기는 위의 메모리 예산에 대한 또 다른 테넌트입니다. 관리인 한도는 8(cron의 `MAX_ACTIVE_RUNNERS=8` )입니다. 상자에 있는 모든 `Runner.Listener` 계산하고 OmniHeuris + OmniMind 5에 2를 더합니다.
- **Unit 및 Vitest 작업은 계속 호스팅됩니다.** `ci.yml` 저장소 변수 `vars.USE_VPS_TEST_RUNNER` `true` 일 때만 유닛 샤드와 Vitest 작업을 `[self-hosted, omni-ci]` 로 보내고 동일한 저장소 `pull_request` 실행되는 경우에만 보냅니다. 포크, `merge_group` 및 푸시는 `ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`)에 유지됩니다. 변수는 `false` 입니다. 2026년 10월 28일에 3개의 4코어 `omni-ci` 리스너는 `npm ci` 의 경우 250~270초가 걸렸고 모든 단위 샤드는 30분 작업 제한에 도달했습니다. 반면 호스팅 샤드의 경우 ~ 634초는 로드가 17~24입니다. 리스너가 삭제되었습니다. 단위 샤드에 맞는 크기의 리스너 없이 변수를 다시 설정하지 마십시오.
- **단위 적용 범위에는 하나의 결제 경로에 모든 샤드가 필요합니다.** 각 유닛 샤드는 자체 V8 적용 범위를 부분으로 병합하고 `Coverage` 작업은 16개 부분을 접습니다(`docs/architecture/QUALITY_GATES.md`, "유닛 적용 범위: 샤드당 병합"). 부분에는 변환 증거가 없으므로 `prepare-v8-coverage.mjs combine` 다른 체크아웃 루트(`partial-checkout-roots-differ`) 아래에 병합된 부분을 거부합니다. 변수가 켜져 있으면 동일한 저장소 풀 요청의 샤드가 자체 `_work` 경로 아래의 자체 호스팅 슬롯에서 실행되며 이러한 모든 풀 요청에 대한 `Coverage` 검사는 해당 거부로 인해 실패합니다. 변수를 켜기 전에 `ci.yml` 변경하여 유닛 샤드가 호스팅 상태를 유지하도록 하거나(변수는 Vitest 작업도 이동함) 부분이 `combine` 한 레이아웃을 다른 레이아웃에 투영하는 데 필요한 변환 증거를 전달하도록 합니다.
- **주자가 바쁜 동안에는 `/tmp` 또는 `_work` 손으로 청소하지 마십시오.** 둘 사이에 간격이 있는 확인 후 삭제는 2026-08-27에 라이브 빌드 작업이 `_work` 를 잃은 방법입니다. 관리인은 확인과 제거를 한 단계로 수행합니다. 하자.
- 작업 도중에 러너를 중지하면 작업이 취소됩니다(라이브 관찰). `systemctl stop` 리스너에 `Runner.Worker` 하위 — 가 없는 경우에만 해당 작업을 하나의 명령으로 수행합니다.
- 워크플로는 아티팩트를 `/tmp` ( RAM)에 보관하면 안 됩니다. `$RUNNER_TEMP` 로 다운로드(디스크에서, 러너별) — 1.3 GB `next-build` 아티팩트가 tmpfs에 도달하는 데 27~32분이 걸렸고 디스크에서 업로드하는 데 2분이 걸렸습니다.
- `.15` VPS 는 승인 전용입니다. — CI 러너를 실행하지 않습니다.

## 호스팅 레인(GitHub 호스팅 실행자)

저장소는 `cheaper-inference` 조직에 속합니다.** 팀** 계획:** 동시 호스팅 작업 60개** , 조직의 모든 저장소, 모든 PR 검사, 모든 푸시 트리거 워크플로 및 CodeQL 의 기본 설정에서 공유됩니다. 아래 수치는 측정된 수치입니다.** 찬성** 계획(동시 호스팅 작업 40개). 병합 캠페인 중 2026년 10월 18일에 측정되었습니다(~ 10 merges/hour on `release/v3.8.52`):** 24시간 동안 2,500개의 워크플로 실행 생성** , 6시간 동안 44번이 지점으로 푸시됩니다.** 106개의 호스팅된 작업이 대기 중입니다.** PR 검사는 몇 시간 동안 기다렸고 PRs 검사 없이 병합되었습니다. 분기에 푸시할 때마다 9개의 워크플로가 실행됩니다.

| `release/v*` 에 푸시할 때마다               | 호스팅 작업 | 폭풍 속의 결과                                                 | 2026년 10월 18일 이후                                                                   |
| ------------------------------------------- | ----------: | -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `ci.yml` (전체 행렬)                        |     최대 30 | 다음 푸시로 취소됨, 하루에 24개 중 24개                        | `release/**` 푸시 시 시작되지 않음(PR run + Release-Green)                              |
| `quality.yml`                               |          ~6 | 취소됨, 23개 중 23개                                           | `release/**` 푸시에서 시작되지 않음                                                     |
| `Release-Green` `--quick`                   |           0 | `omni-build` 에서 실행되었으며 100개 중 97개가 취소되었습니다. | `omni-release` 슬롯, 취소되지 않음, 보류 중인 실행 축소                                 |
| `Lock released branch`, `OpenSSF Scorecard` |           2 | 푸시당 하나의 대기 중인 실행                                   | 참조당 한 번 실행(`tests/unit/build/hosted-lane-concurrency.test.ts`)                   |
| `Release acceptance` (섀도우 보고서)        |           1 | 푸시당 하나의 호스팅된 `npm ci`, 취소되지 않음                 | `paths:` 필터에 대한 변경되지 않은 — 후보                                               |
| `Publish to Docker Hub` → `Deploy to VPS`   |           2 | 푸시마다 취소됩니다. amd64 다리는 `omni-build` 에서 경쟁합니다 | 변경되지 않은 — 소유자의 배포 채널                                                      |
| CodeQL 기본 설정(`dynamic`)                 |           4 | `javascript-typescript`, `actions`, `c-cpp`, `python`          | 변경되지 않은 — 설정 → 코드 보안; `c-cpp`/`python` 여기서는 아무것도 스캔하지 않습니다. |

`tests/unit/build/push-storm-diet.test.ts` `ci.yml` 및 `quality.yml` 의 `main` -only 푸시 트리거를 고정합니다. 부작용: Codecov는 더 이상 릴리스 푸시당 기본 업로드를 수신하지 않습니다(단계는 정보 제공 및 `continue-on-error` 입니다). 저장소 내 커버리지 게이트와 PR 주석은 영향을 받지 않습니다.

**자체 호스팅 용량이 늘어나더라도 호스팅 대기열이 수정되지는 않습니다.** devbox(`devbox-vm-06-dev002`, 24 vCPU / 54 GB)는 실행기를 호스팅할 수 있지만 에이전트 세션은 이미 로드를 20~26으로 유지하고 에이전트 컨테이너에는 Docker 데몬이 없으며 포화 레인은 호스팅되는 레인입니다. `.113` 상자에는 71 GB 여유 공간이 있고 동시에 5-8을 로드했습니다. 제약 조건은 CPU 가 아니라 위의 리스너당 메모리 예산(최대 6개 리스너)입니다. 나머지 레버는 프로세스입니다. Mergify 대기열을 통해 캠페인 PRs 실행하고(`label=queue`, 배치는 PR 당 하나의 실행과 푸시당 하나의 실행 대신 하나의 `merge_group` CI 실행을 공유합니다), CodeQL 기본 설정 언어를 다듬고, 읽은 파일별로 `release-acceptance.yml` 필터링합니다.

> **2026년 11월 19일: Mergify 병합 대기열이 만료됩니다.** (주인의 결정). `.mergify.yml` 더 이상 대기열을 정의하지 않으며 풀 요청을 병합하거나 다시 작성하는 Mergify 명령을 거부합니다. 릴리스 PRs omni-queue가 라이브 모드에서 실행될 때까지 "활성 릴리스에 녹색 게이트 필요" 저장소 규칙 세트(`Gate / CI` + `Gate / Quality`) 하에 수동으로 병합되고 그 이후에는 omni-queue를 통해( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ) 병합됩니다. 위의 Mergify 레버는 더 이상 존재하지 않습니다.
