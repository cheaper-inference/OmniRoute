# Chaos Mode (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Nadzorna plošča:**** Način kaosa** (stranska vrstica) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (seja nadzorne plošče) · `POST /api/skills/collect/chaos` (tipka API )** Vir:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Chaos Mode pošilja** ena naloga več ponudnikom hkrati** — vsak sodelujoči ponudnik prispeva en primerek modela in vse odgovore dobite enega ob drugem (ali verižno). To je površina izvajanja več modelov in ne strategija usmerjanja: to nikoli ne vpliva na vaš običajni promet `/v1/chat/completions`.

**Razločitev — tri različne stvari imajo v imenu "kaos":**

| Stvar                           | kaj je                                                                                                                                                                    | Kjer je dokumentirano                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Način kaosa**                 | Stran z nadzorno ploščo + API opisana tukaj: razširite eno nalogo na več ponudnikov (vzporednih ali sodelovalnih).                                                        | Ta vodnik                                    |
| `auto/chaos`                    | ID modela Auto-Combo: vzporedno razprševanje, en model na ponudnika, en klic navzgor za vsakega. Vbrizgavanje brez napake ( [podrobnosti](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Kombinirana konfiguracija Chaos | Vztrajna kombinacija z `config.chaos.enabled` se razteza na enak način (samo API); `judgeModel` izbere samo končni odgovor, brez sinteznega klica.                        | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: vzporedna pahljača

`auto/chaos` je** ne** gumb za vbrizgavanje napak ali testiranje odpornosti. Zahtevanje `model: "auto/chaos"` na `/v1/chat/completions`:

1. Sestavi ploščo iz** en model na ponudnika** : prvi kandidat vsakega povezanega ponudnika, v vrstnem redu skupine kandidatov, do 5 članov (`OMNIROUTE_CHAOS_MAX_PANEL`, omejeno na 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Paket teže `chaos-mode` samo nastavi `weight` vsakega člana; fan-out tega ne bere.
2. Pošlje enako zahtevo vsem članom komisije** vzporedno** , tako da ena zahteva stane en klic navzgor na člana panela (`open-sse/services/autoCombo/chaosEngine.ts`, poslano z `open-sse/services/combo.ts`).
3. Pretaka eno statusno vrstico na člana plošče, ko pristane: komentar SSE (`: chaos <index> ok|fail <model>`) privzeto in dogodek `omni-chaos-part` (`model`, `index`, `ok`, `error`), ko zahteva nastavi `stream_options.include_chaos_parts: true`. Te ne vsebujejo besedila odgovora.
4. pošilja** eno** odgovor panela kot končni kos v slogu OpenAI: prvega člana panela (`auto/chaos` ga nastavi kot `judgeModel`), ko uspe, sicer pa zadnjega uspešnega člana. Odgovori druge plošče se ne vrnejo, tako da plačate za N klicev in prejmete en zaključek.

## Nastavitev

1. Odpri** Nadzorna plošča → Chaos Mode** (`/dashboard/chaos`).
2. Obrni ga** na** — Chaos Mode ladje** privzeto onemogočeno** (`enabled: false` v `src/lib/chaos/chaosConfig.ts`). Ko je onemogočen, `POST /api/chaos/run` odgovarja `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Izberite udeležence in privzete vrednosti (trajajo za vsak primerek prek shrambe nastavitev):

   | Polje               | Pomen                                                                            | Privzeto / omejitve                        |
   | ------------------- | -------------------------------------------------------------------------------- | ------------------------------------------ |
   | `enabled`           | Glavno stikalo                                                                   | `false`                                    |
   | `defaultMode`       | `parallel` ali `collaborative` (glejte spodaj)                                   | `parallel`                                 |
   | `providerOverrides` | Sodelovanje posameznega ponudnika (`providerId`, neobvezno `modelId`, `enabled`) | prazen = vsak aktivni ponudnik, največ 200 |
   | `systemPrompt`      | Preglasitev za vgrajen poziv sistema Chaos                                       | neobvezno, največ 10 000 znakov            |
   | `timeoutMs`         | Največji čas na klic modela                                                      | `120000` (5 000–600 000)                   |
   | `maxTokens`         | `max_tokens` na klic modela                                                      | `4096` (256–128 000)                       |

4. Vsakemu sodelujočemu ponudniku dajte a** model** . Ponudnikov model je `modelId` njegove omogočene preglasitve na strani Chaos Mode (zmaga), sicer** privzeti model** njegove povezave. ID ponudnika se nikoli ne uporablja kot ime modela. Ponudnik z nobenim ni** ni poklican** : v rezultatih se prikaže kot `status: "error"` s sporočilom _"Model ni nastavljen za tega ponudnika. Nastavite model zanj na strani Chaos Mode ali privzeti model na povezavi."_ in praznim `modelId`, medtem ko drugi ponudniki delujejo normalno. Če noben izbrani ponudnik nima modela, zagon ne uspe pred kakršno koli zahtevo navzgor z _"Noben ponudnik nima nastavljenega modela. …"_ (HTTP 500 na obeh končnih točkah).
5. Zaženi a** test na sami strani** — plošča z rezultati prikazuje odgovor, status in trajanje vsakega ponudnika.

## Načini izvajanja

- **`parallel`** — vsak model sočasno prejme isto nalogo; vse odgovore prejmete
  neodvisno.
- **`collaborative`** — modeli se izvajajo **v verigi**: vsak vidi rezultat prejšnjega modela in
  dobi navodilo, naj ga izboljša, razširi, kritično oceni ali ponudi alternativo. Polje `summary`
  v odgovoru združi uspešne rezultate v vrstnem redu verige (vzporedna izvajanja nimajo polja `summary`).

## API

### seja nadzorne plošče `POST /api/chaos/run` —

Preverjeno s piškotki (seja upravljanja — glej [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); uporablja stran nadzorne plošče.

```jsonc
// body
{
  "task": "Compare approaches to X", // required
  "providers": ["glm", "kimi"], // optional filter
  "mode": "parallel", // optional — overrides defaultMode
  "systemPrompt": "…", // optional override
  "maxTokens": 4096, // optional override
}
```

### `POST /api/skills/collect/chaos` — API ključ

Različica žetona nosilca za zunanje klicatelje. Ključ mora nositi** Dovoljenje za način kaosa** (`chaosModeEnabled`), kar je** privzeto izklopljeno** — ga omogočite na ključ** Dashboard → API Manager → edit key → permissions → Chaos Mode** . Enako telo kot zgoraj.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Obe končni točki vrneta enako obliko:

```jsonc
{
  "task": "…",
  "mode": "parallel",
  "startedAt": "2026-09-01T00:00:00.000Z",
  "totalProviders": 3,
  "totalResults": 3,
  "models": [
    {
      "providerId": "glm",
      "providerName": "GLM",
      "modelId": "glm-4.7",
      "status": "success",
      "content": "…",
      "durationMs": 3210,
    },
  ],
  "summary": "…", // collaborative mode only
}
```

## Odpravljanje težav

- **`400 Chaos Mode is not enabled`** — 2. korak zgoraj: globalno stikalo je izklopljeno.
- **ključ API je zavrnjen na `/api/skills/collect/chaos`** — ključ nima dovoljenja `chaosModeEnabled` za posamezen ključ (privzeto izklopljeno; to je nastavitev, ne napaka).
- **Ponudnik prikaže `No model set for this provider`** — nastavi svoj model na strani Chaos Mode ali privzeti model na svoji povezavi (glejte Nastavitev, 4. korak).
- **Med rezultati manjka ponudnik, ki ste ga pričakovali** — preverite `providerOverrides` na strani Chaos Mode (onemogočena preglasitev ga izključuje) in ali je povezava ponudnika aktivna.
