# Remote Mode (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Pokrenite `omniroute` CLI na svom prijenosnom računalu dok sam OmniRoute radi negdje drugdje ( VPS, kućni poslužitelj, drugo računalo na vašem Tailnetu). Jednom se prijavite sa `omniroute connect` i od tada CLI naredbe ciljaju taj udaljeni poslužitelj — iste naredbe, isti izlaz, samo se izvršavaju na daljinskom upravljaču. Nekoliko njih može djelovati samo na stroju na kojem rade: pogledajte [Naredbe koje ostaju na vašem stroju](#commands-that-stay-on-your-machine).

Ne postoji drugi alat za instalaciju: udaljeni način rada je uobičajeni `omniroute` CLI plus opseg** pristupne tokene** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Kako funkcionira

```
vaše prijenosno računalo                 udaljeni OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (lozinka → token)          │
│  kontekst: vps     │ ───────────────►  │ izdaje pristupni token         │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ svaka upravljačka ruta, uz     │
│ zapisuje konfigur. │ ◄───────────────  │ provjeru opsega tokena         │
│ LOKALNO            │                   └───────────────────────────────┘
└────────────────────┘
```

- **Konteksti** pohranjuju po jedan poslužitelj (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` mijenja aktivni poslužitelj; `default` je lokalni.
- **Pristupni tokeni** (`oma_live_…`) autoriziraju upravljačke naredbe. Razlikuju se
  od API ključeva za inferenciju (`sk-…`, koji se koriste za `/v1/chat/completions`).
- Na strani poslužitelja pohranjuje se samo SHA-256 sažetak tokena. Token u običnom tekstu prikazuje se
  **jednom**, pri stvaranju.

---

## Povezivanje

### S lozinkom za upravljanje (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Tijek lozinki mints an** admin** token prema zadanim postavkama (vi imate lozinku, tako da već imate punu kontrolu). Downscope sa `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opcije: `--port <p>` (kada ih host nema), `--name <ctx>` (naziv konteksta), `--scope read|write|admin`. Puni URL poštuje se takav kakav jest: `omniroute connect https://omni.example.com`.

Kada poslužitelj ima omogućenu dvofaktorsku autentifikaciju na nadzornoj ploči (Postavke → Sigurnost), sama lozinka se odbija: CLI tada traži kod iz aplikacije autentifikatora (ili kod za oporavak). Proslijedite naprijed sa `--totp <code>` za neinteraktivnu upotrebu.

Tijek lozinki slijedi pravila prijave nadzorne ploče. Kada je OIDC jedini put za prijavu ili je uključena prijava samo putem lozinke, `omniroute connect` se odbija sa `403` na isti način kao i prijava lozinkom nadzorne ploče; u načinu samo zaporke i dalje radi sa samog hosta. Umjesto toga upotrijebite unaprijed generirani token (sljedeći odjeljak).

### S unaprijed generiranim tokenom

Generirajte označeni token na nadzornoj ploči (ili pomoću `omniroute tokens create`) i zalijepite ga — nije potrebna lozinka:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI ga potvrđuje putem `GET /api/cli/whoami` i sprema ga kao aktivni kontekst.

---

## Opsezi

Tri razine, hijerarhijske (`admin ⊃ write ⊃ read`):

| Opseg   | Može učiniti                                                                      |
| ------- | --------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`         |
| `write` | pročitati**+** configure/apply — `setup-codex`, `config set`, kombinacije         |
| `admin` | pisati**+** upravljati — `tokens` CRUD, dodati pružatelje, usluge, pravila, oauth |

Poslužitelj zaključuje opseg koji zahtijeva svaka ruta iz metode HTTP (`GET` → čitanje, mutacije → pisanje) plus popis dopuštenih administratora za osjetljive površine (`/api/cli/tokens`, `/api/providers` i `/api/provider-nodes` mutacije, `/api/oauth`, `/api/services`, …). Pogledajte Provjera [autentičnosti upravljanja](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Token s nedovoljnim opsegom dobiva `403` s jasnom porukom.

> Rute koje rađaju procese (`/api/services/*`, `/api/mcp/*`, …) ostaju** samo povratna petlja** — udaljeni token nikada ne može doći do njih, bez obzira na opseg.

---

## Naredbe koje ostaju na vašem računalu

Ove naredbe rade na bazi podataka, datotekama ili procesima stroja na kojem se izvode:

| Naredba                                                                                                                                                            | Za udaljeni poslužitelj koristite                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` ga postiže za kompatibilni čvor) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                      |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                         |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                        |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                             |
| `status`                                                                                                                                                           | `health`                                                                |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | ista naredba, na tom stroju                                             |

Kada imenujete udaljeni poslužitelj sa `--context` ili `--base-url`, oni se zaustavljaju, ne mijenjaju ništa i ispisuju naredbu za korištenje umjesto toga. Kada dolazi samo iz aktivnog konteksta ili iz okruženja, `keys add`, `keys list`, `keys remove` i `providers rotate` također prestaju; ostali djeluju na vašem stroju i tako govore.

`keys add`, `keys list`, `keys remove`, `providers rotate` i `combo` naredbe okreću se bazi podataka vašeg stroja samo kada je cilj poslužitelj vašeg stroja i taj je poslužitelj isključen. Tri `keys` naredbe također to rade kada poslužitelj nema rutu koja im je potrebna. Vlastiti poslužitelj vašeg stroja znači povratnu adresu na `PORT` (zadano `20128`), `DASHBOARD_PORT` ili `API_PORT`. Bilo koji drugi port povratne petlje može biti tunel do udaljenog poslužitelja, pa se računa kao jedan. Tunel na jednom od portova vašeg stroja ne može se razlikovati: zatvorite ga prije pokretanja ovih naredbi.

Ako promijenite `PORT` nakon spremanja konteksta, `default` kontekst zadržava stari priključak i također se računa kao udaljeni poslužitelj. Spremite kontekst s novim portom i prebacite se na njega:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Povezivanje Antigravityja na udaljenoj instalaciji

Antigravity koristi Googleov zaslon za pristanak firstparty/nativeapp. Google
objavljuje autorizacijski kod samo kada je **povratno preusmjeravanje na lokalnu petlju**
(`http://127.0.0.1:<port>/callback`) **dostupno iz preglednika koji
odobrava prijavu**. Na udaljenoj VPS instalaciji ta se lokalna petlja nalazi na
poslužitelju, a ne na vašem računalu, pa zaslon za pristanak **zauvijek ostaje visjeti i
nikad ne izdaje kod** — uobičajena zamjenska mogućnost „zalijepite URL povratnog poziva”
nema što zalijepiti. (To je ograničenje na Googleovoj strani: isto se blokiranje događa
u svakom proxyju koji koristi ugrađeni Antigravityjev klijent za stolna računala, a ne
samo u OmniRouteu.)

Nadzorna ploča to otkriva prije nego što zapnete: otvaranje stavke **Davatelji → Antigravity →
Poveži** s adrese koja nije localhost zamjenjuje generičku obavijest „kopirajte URL povratnog poziva”
dvama rješenjima u nastavku, pri čemu su vaš host i port već uneseni.
(Računa se i LAN adresa — `192.168.x.x` nije localhost kada je riječ o ovom povratnom
pozivu.)

Postoje dva podržana načina povezivanja Antigravityja s udaljenim OmniRouteom.

### Opcija A — lokalni pomoćnik za prijavu (preporučeno)

Pokrenite OAuth na **vlastitom računalu**, gdje je `127.0.0.1` dostupan. Pomoćnik
izravno komunicira s Googleom, pa se davanje pristanka dovršava ondje gdje verzija
s nadzorne ploče to ne može.

**Ako ste već povezani** (`omniroute connect <host>`), ne morate ništa
kopirati — pomoćnik će vjerodajnicu isporučiti toj instalaciji umjesto vas:

```bash
# Na vašem LOKALNOM računalu (potrebni su Node.js i preglednik):
omniroute connect 192.168.0.15        # jednom — stvara kontekstni token s administratorskim opsegom
npx omniroute login antigravity
#   ↳ otvara Googleov zaslon za pristanak, hvata povratni poziv na lokalnom portu lokalne petlje,
#     razmjenjuje ga i šalje vjerodajnicu aktivnom kontekstu putem POST zahtjeva:
#
#   Antigravity je povezan na http://192.168.0.15:20128 (veza abc123).
#   Ne morate ništa zalijepiti — možete zatvoriti ovaj terminal.
```

Slanje se odvija automatski kad god aktivni kontekst upućuje na drugo
računalo. Prisilno ga omogućite ili onemogućite s `--push` / `--no-push`, ili ciljajte određeni
kontekst s `--context <name>`.

**Ako vaše računalo ne može pristupiti VPS-u** (vatrozid, nema SSH-a, fizički izolirano radno mjesto),
pomoćnik i dalje radi — zapravo mu je _potreban_ samo Google. Upotrijebite `--no-push` ili jednostavno
dopustite da slanje ne uspije: tada će umjesto odbacivanja već dovršene autorizacije
ispisati blob.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Zatim na **udaljenoj** nadzornoj ploči otvorite **Davatelji → Antigravity → Poveži** i zalijepite
blob `omniroute-cred-v1.…` u polje **Korak 2** (prihvaća ili URL povratnog
poziva ili blob vjerodajnice). OmniRoute ga dekodira, izvršava uvođenje u Cloud Code
na strani poslužitelja i trajno pohranjuje vezu.

> Blob sadrži token za osvježavanje — postupajte s njim kao sa zaporkom. Pri izravnom slanju
> šalje se jednom putem autentificirane veze vašeg konteksta; pri ručnom lijepljenju šalje se
> putem veze s nadzornom pločom. U oba slučaja pohranjuje se šifriran, a nakon
> uspješnog slanja nikad se ne ispisuje u vašem terminalu.

Opcije: `--no-browser` (ispiši URL umjesto automatskog otvaranja), `--port <n>`
(fiksiraj port lokalne petlje), `--timeout <ms>`, `--push` / `--no-push` (nadjačaj
automatsku isporuku), `--context <name>` (ciljaj određeni kontekst).

### Opcija B — SSH tunel s lokalnim prosljeđivanjem

Ako imate SSH pristup VPS-u, proslijedite port nadzorne ploče tako da se
povratni poziv na lokalnu petlju kroz tunel ponovno usmjeri prema poslužitelju:

```bash
# Na vašem LOKALNOM računalu:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# zatim otvorite http://localhost:20128 u LOKALNOM pregledniku i povežite Antigravity
# na uobičajen način — preusmjeravanje na 127.0.0.1:20128/callback sada putem SSH-a stiže do VPS-a.
```

Budući da nadzornoj ploči pristupate kao `localhost:20128`, Googleov postupak davanja
pristanka dovršava se, a povratni poziv isporučuje se poslužitelju kroz isti tunel —
blob nije potreban. Držite tunel otvorenim dok se veza ne prikaže kao aktivna.

Za razliku od davatelja s fiksnom lokalnom petljom u nastavku, ovdje je **dovoljno jedno prosljeđivanje**:
Antigravityjev povratni poziv koristi sam port nadzorne ploče, pa nema drugog
porta specifičnog za davatelja koji bi trebalo tunelirati.

> Potpuno bezglava alternativa (bez pomoćnika i bez tunela) jest konfiguriranje **vlastitih**
> Google OAuth vjerodajnica za web i javnog osnovnog URL-a; pogledajte OAuth
> varijable okruženja davatelja. Za dvije prethodno navedene opcije nije potrebna dodatna konfiguracija Googlea.

---

## Povezivanje Codex / Grok na udaljenoj instalaciji (pružatelji fiksne petlje)

Codex, xAI (`xai-oauth`) i Grok CLI (`grok-cli`) registriraju a** fiksni** loopback `redirect_uri` s njihovom upstream OAuth aplikacijom. OmniRoute ga ne može promijeniti — pružatelj uvijek šalje preglednik natrag na istu tvrdo kodiranu adresu:

| Davatelj    | Fiksni povratni poziv na kojeg pružatelj preusmjerava |
| ----------- | ----------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                 |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                     |

`localhost` tamo znači** stroj koji pokreće preglednik** , dok OmniRoute-ov PKCE poslužitelj povratnog poziva sluša na** poslužitelja** povratna petlja. Otvorite kontrolnu ploču na LAN adresi kao što je `http://192.168.0.15:20128` i njih dvoje se nikad ne susreću: autorizacijski kod se isporučuje na `localhost:1455` vašeg prijenosnog računala, gdje ništa ne sluša, a pružatelj ne uspijeva prijaviti se bez pojavljivanja pogreške.

Nadzorna ploča to otkriva prije otvaranja skočnog prozora i prikazuje naredbu tunela umjesto da dopusti da prijava tiho ne uspije (#8046).

### Popravi — naprijed** oba** luke

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Potrebna su dva prosljeđivanja, a prosljeđivanje samo jednog i dalje ne uspijeva:

- **`20128`** (priključak na kontrolnoj ploči) čini izvor pravim lokalnim hostom, što je ono zbog čega OmniRoute uopće pokreće PKCE poslužitelj povratnog poziva — izvor LAN nikada ne doseže tu granu.
- **`1455`** (provajderov fiksni port za povratni poziv) mjesto je na koje se preglednik šalje natrag; mora se tunelirati do povratne petlje poslužitelja.

Zamijenite `1455` za `56121`/`56122` kada povezujete xAI ili Grok CLI, i `20128` za vaš stvarni priključak na nadzornoj ploči. Držite tunel otvorenim dok se veza ne prikaže kao aktivna.

> **Nemate SSH pristup?** Codex i Grok CLI također prihvaćaju zalijepljeni token —** Zalijepi API ključ** /** Uvezi auth.json** karticu u dijaloškom okviru za povezivanje. Taj put nema povratnu petlju, tako da radi iz bilo kojeg izvora. Codex dodatno prihvaća token golog pristupa ili `~/.codex/auth.json` blob sesije. Neprozirni Codex osobni pristupni token (`at-...`) ulazi u** Pristupni token** tab. Račun se provjerava prije spremanja tokena. Token ima ograničen vijek trajanja i treba ga rotirati, čak i kada izdavatelj ne nudi istek. Brisanje lokalne veze ne opoziva uzvodni token. Opozovite ga na <https://chatgpt.com/admin/access-tokens>. Ovo je kompatibilnost sa službenom vjerodajnicom za pouzdanu privatnu implementaciju, a ne potvrda. Namjenska stranica s pristupnim tokenom trenutno opisuje poslovne i poslovne prostore; generički Codex autentifikacijski dokumenti još uvijek opisuju Enterprise.

---

## Upravljanje tokenima

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ ispisuje tajnu SAMO JEDNOM — odmah je kopirajte
omniroute tokens list                 # maskirano: id, naziv, opseg, prefiks, status, istek
omniroute tokens revoke <id|prefix>   # trenutačni opoziv
omniroute tokens scopes               # objašnjava tri opsega
```

Naredbe `tokens` zahtijevaju vjerodajnicu **admin**. Tokenima možete upravljati i na nadzornoj ploči pod **Settings → Access Tokens** (stvaranje, opoziv, kopiranje jednom). Token se nikada ne može izdati s većim privilegijama od onih koje ima njegov tvorac. Token `admin` može izdati samo operater — sesija nadzorne ploče, lokalni CLI na samom poslužitelju ili `omniroute connect` s lozinkom. Strojne vjerodajnice (pristupni token `admin` ili API ključ s opsegom `manage`/`admin`) mogu izdavati samo tokene `write` i `read`; traženje `--scope admin` od njih vraća `403`. Isključivanje prijave ne otvara izdavanje: pristupni token bilo kojeg opsega vjerodajnica je koju prihvaćaju rute koje uvijek zahtijevaju autentifikaciju, pa anonimni poziv dobiva `401` pri bilo kojem opsegu.

---

## Konfiguriranje CLI kodiranja iz udaljenog kataloga

`omniroute configure` čita** aktivnih poslužitelja** živi katalog modela i piše konfiguraciju** tvoje** stroj.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Alat za odabir zadržava samo model IDs (nikada URLs ili vjerodajnice) u lokalnoj `model-preferences.json` datoteci, s opsegom prema kontekstu i CLI cilju. Favoriti se prikazuju prije nedavnih odabira; koristite `--unfavorite` za uklanjanje odabranog modela s tog context/target popisa.

Pisani profil upućuje na ključ zaključka env var (`OMNIROUTE_API_KEY`) — tajna se nikada ne zapisuje na disk. Za jednokratnu osnovnu Codex postavku ( `[model_providers.omniroute]` blok), pogledajte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Pokretanje CLI na daljinskom upravljaču (nije napisana konfiguracija)

`omniroute run <target>` također poštuje aktivni kontekst: udaljena baza URL i vjerodajnica konteksta ubacuju se samo u stvoreni proces.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Ciljevi: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (jedan izvor: `bin/cli/cli-manifest.mjs`). Qwen i Gemini rade s privremenim izoliranim domom koji se uklanja pri izlasku, tako da pokretanje nikada ne dodiruje — niti curi u — vašu osobnu konfiguraciju alata.

### Naredbe za postavljanje po CLI-u

Svaki podržani CLI ima naredbu za daljinsko postavljanje (svi poštuju aktivni kontekst ili `--remote <url> --api-key <key>`). Alat treba API ključ jer pristupni token nije za modele. Naredbe koje spremaju ključ u postavkama alata uzimaju prvu od ovih koja postoji: `--api-key`, ključ API spremljen u kontekstu, `OMNIROUTE_API_KEY`.

| CLI             | Naredba                    | Što piše                                                                                                                                                                         |
| --------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex           | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profili (po modelu)                                                                                                                                |
| Claude Code     | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (po modelu)                                                                                                                            |
| OpenCode        | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — pružatelj `omniroute` openai kompatibilan sa svakim modelom kataloga (pokrenite `opencode -m omniroute/<model>`)                            |
| Cline           | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` ( način rada CLI ) + ispisuje postavke proširenja VS koda za lijepljenje (kompatibilno s OpenAI-om, Base URL** bez** `/v1`)           |
| Šifra kilograma | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kod `kilocode.*` postavke — OpenAI-kompatibilan, Base URL** s** `/v1`                                                                 |
| Nastaviti       | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** s** `/v1`, ključ preko `${{ secrets.OMNIROUTE_API_KEY }}`                             |
| Cursor          | `omniroute setup-cursor`   | ispisuje korake unutar aplikacije (Postavke → Modeli → Nadjačavanje OpenAI Baza URL** s** `/v1` + ključ + model). Cursor konfiguracija je neprozirna samo SQLite — ploča za chat |
| Rooov kod       | `omniroute setup-roo`      | piše Roo import JSON (`~/.omniroute/roo-settings.json`) + postavlja `roo-cline.autoImportSettingsPath` + ispisuje UI korake (kompatibilan s OpenAI-om, Base URL** s** `/v1`)     |
| Crush           | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` pružatelj, `base_url`** s** `/v1`, ključ preko `$OMNIROUTE_API_KEY`                                                               |
| Zed             | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** s** `/v1`, ključ čita Zed iz `$OMNIROUTE_API_KEY` (nikada napisano)                   |
| Guska           | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** bez** `/v1` + `GOOSE_MODEL`) + env recept                                                               |
| Aider           | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** bez** `/v1` + `model: openai/<id>`) + env recept (`aider --message --yes`)                                                              |
| Qwen kod        | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` unos + `OMNIROUTE_API_KEY` u `~/.qwen/.env`                                                                                   |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode ima i bogatiji** dodatak** integracija: `omniroute setup opencode` (sada daljinski svjestan putem `--remote`) instalira `@omniroute/opencode-plugin`. `setup-opencode` je lagana openai-kompatibilna alternativa. Ključ API referenciran je putem `{env:OMNIROUTE_API_KEY}` — nikad zapisan na disk.
>
> Na OpenCode v2 umjesto toga koristite `@omniroute/opencode-plugin-v2` : isti katalog, drugi ugovor o učitavanju. Čita ključ iz OpenCode-ove vlastite pohrane vjerodajnica kada je integracija povezana, tako da udaljeni pristupnik uopće ne treba ključ u `opencode.json`.

---

## Upravljanje kontekstima (prebacivanje između poslužitelja)

A** kontekst** je spremljeni poslužitelj (baseUrl + vjerodajnica + opseg). `omniroute connect` stvara jedan i čini ga aktivnim; od tada naredbe ciljaju na njega. Upravljajte njima i prelazite između njih pomoću `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Zamijenite poslužitelje** — naredbe slijede aktivni kontekst, osim [onih koje ostaju na vašem računalu](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Odaberite poslužitelj jedne naredbe** bez prebacivanja. `--context` imenuje spremljeni poslužitelj, `--base-url` uzima bilo koju adresu, a `--api-key` je ključ za slanje. Oni rade prije i poslije naredbe:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Redoslijed je: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktivni kontekst. `launch`, `launch-codex`, `fcc-claude` i naredbe `setup-*` ne čitaju `OMNIROUTE_BASE_URL`. U naredbi koja također ima `--port`, `--base-url` i `--context` pobjeđuju.
- Vjerodajnica konteksta ide samo poslužitelju tog konteksta.
- Prazna vrijednost i kontekst koji nije spremljen su pogreške i zahtjev se ne šalje.
- Naredba koja šalje promjenu drugom poslužitelju ili traži da je potvrdite, prvo ispisuje adresu na stderr: `Server: https://staging.example.com:20128`. `--quiet` to skriva.
- Nekoliko naredbi koristi jedno od ovih imena za nešto drugo. Nakon `nodes add`, `--base-url` je adresa čvora; nakon `cost`, `--api-key` prikazuje samo ključ s tim imenom ili ID-om. Prije naredbe, oboje još uvijek biraju poslužitelj i ključ.

**Dodajte kontekst ručno** (umjesto `connect`), provjerite ili preimenujte:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Ukloni kontekst** — traži potvrdu; proslijedite `--yes` da biste ga preskočili (potrebno za skripte / neinteraktivne ljuske, koje inače sigurno odbijaju):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nije moguće ukloniti. Uklanjanje aktivnog konteksta vraća se na `default`. Savjet: uklanjanje konteksta samo ispušta** lokalni** spremljena vjerodajnica — opozovite token na poslužitelju pomoću `omniroute tokens revoke <id>` da biste zapravo ubili pristup.

**Izvoz / uvoz** kontekstima (npr. za njihovo premještanje između strojeva). Izvozi izostavljaju vjerodajnice prema zadanim postavkama, uključujući vjerodajnice pohranjene rezervnom datotekom. Koristite `--include-secrets` eksplicitno kada je potrebna prijenosna sigurnosna kopija s vjerodajnicama:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` rješava reference privjesaka ključeva prije izvoza i ne uspijeva ako se bilo koja referencirana vjerodajnica ne može pročitati. `--no-secrets` uvijek ima prednost. Datoteke za izvoz pišu se atomski s načinom `0600`. Eksplicitni izvoz koji nosi tajnu tretirajte kao tajni materijal. Na sustavima bez glave bez upotrebljivog OS privjeska za ključeve, CLI se vraća na `config.json` s načinom `0600` i ispisuje jednokratno upozorenje; zadani izvoz ostaje redigiran u ovom načinu rada.

---

## Brza sveobuhvatna provjera

Životni ciklus koji možete kopirati i zalijepiti kako biste od početka provjerili udaljeno
postavljanje — povezivanje, stvaranje tokena ograničenog opsega, usmjeravanje naredbe,
povratak i uklanjanje postavki. Zamijenite `192.168.0.15` nazivom/IP adresom svojeg
poslužitelja (Tailscale, LAN ili javni `https://…` URL).

```bash
# 1. Povezivanje (lozinka → administratorski token, spremljen kao kontekst koji postaje aktivan)
omniroute connect 192.168.0.15                 # ili: --key oma_live_xxxx  (bez lozinke)
omniroute contexts current                     # prikazuje udaljeni poslužitelj + opseg

# 2. Upotreba — naredbe za upravljanje sada se izvršavaju na udaljenom poslužitelju
omniroute tokens create --name laptop --scope read   # stvara token užeg opsega
omniroute tokens list                                 # maskirani popis s udaljenog poslužitelja

# 3. Prebacivanje između njih
omniroute contexts use default                 # → lokalno
omniroute contexts use 192-168-0-15            # → ponovno udaljeno (naziv iz `contexts list`)

# 4. Uklanjanje postavki. NAPOMENA: `contexts remove` briše samo LOKALNU vjerodajnicu —
#    NE opoziva token na poslužitelju. Ako želite doista onemogućiti pristup,
#    najprije opozovite token na poslužitelju.
omniroute tokens revoke <id|prefix>            # onemogućuje pristup na poslužitelju
omniroute contexts remove 192-168-0-15 --yes   # uklanja lokalni kontekst (čak i ako je aktivan → vraća se na default), bez upita
```

> `--yes` čini `contexts remove` neinteraktivnom naredbom (obavezno u skriptama/CI-ju;
> bez toga neinteraktivna ljuska sigurno odbija radnju umjesto da se zaglavi).
> Uklanjanjem **aktivnog** konteksta automatski se prelazi na `default`.

---

## Sigurnosne napomene

- Token u čitljivom obliku prikazuje se samo jednom; pohranjuje se samo SHA-256 sažetak (isto kao za API ključeve).
- `omniroute connect` ponovno koristi zaključavanje nakon pokušaja pogađanja prijave + zapisivanje nadzornog dnevnika.
- Za prijenos koristite HTTPS ili Tailnet; za samostalni naziv poslužitelja zadano se koristi `http://`
  radi praktičnosti na LAN-u/Tailscaleu — za TLS navedite puni `https://…` URL.
- Preporučena lokalna datoteka konteksta jest `~/.omniroute/config.json` (`chmod 600`)
  i sadržava samo `credentialRef`; sam token pohranjuje se u spremištu vjerodajnica
  operacijskog sustava (`keytar`) i nikada se ne ispisuje u zapisnike. Instalacije bez korisničkog sučelja i bez
  funkcionalnog izvornog spremišta vjerodajnica koriste istu datoteku s dopuštenjima `0600` kao izričitu pričuvnu opciju i
  jednom prikazuju upozorenje. Nakon instaliranja pozadinskog sustava spremišta vjerodajnica upotrijebite
  `omniroute contexts migrate --yes`.

---

## API krajnje točke (referenca)

| Metoda | Ruta                  | Autentikacija                 | Opseg                         |
| ------ | --------------------- | ----------------------------- | ----------------------------- |
| POST   | `/api/cli/connect`    | lozinka; 2FA ako je uključena | — (javno, zaštićeno lozinkom) |
| GET    | `/api/cli/whoami`     | pristupni token               | read                          |
| GET    | `/api/cli/tokens`     | pristupni token               | admin                         |
| POST   | `/api/cli/tokens`     | pristupni token               | admin                         |
| DELETE | `/api/cli/tokens/:id` | pristupni token               | admin                         |

Pogledajte [openapi.yaml](../openapi.yaml) za potpune sheme.
