# Developer environment notes (Română)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Această pagină explică comportamentul local al fișierului `.env` din proiect și modul de gestionare a fișierelor de mediu și a secretelor în timpul dezvoltării OmniRoute.

## Configurare checkout

Rulați aceste comenzi într-o casă cu propriul arbore de dependență.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Scriptul de instalare pregătește profilul `root-dev`, verifică dependențele instalate, sincronizează `.env` cu `.env.example` și instalează Husky. Rulați `npm run env:sync` din nou după ce ați adus modificări la șablon. Valorile existente sunt păstrate.

CI se instalează cu `npm ci --ignore-scripts` și utilizează [politica revizuită](../config/quality/npm-install-scripts.json) pentru joburile care necesită Bun sau OpenCode. Rulează verificările native de rulare și sincronizează `.env` atât pentru instalări noi, cât și pentru cache-urile de dependență restaurate. Pentru a vedea ce cârlig selectează un profil, rulați `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Puncte cheie:

- `.gitignore` din depozit ignoră deja fișierele `.env*` (vezi intrarea `.gitignore` ). Nu eliminați sau modificați acea regulă decât dacă intenționați în mod deliberat să efectuați un anumit fișier exemplu și să aveți un proces documentat pentru acesta.
- Dacă un secret real este trimis accidental în depozit, rotate/revoke acreditările imediat și eliminați-l din istoricul depozitului (de exemplu, folosind `git filter-repo` sau un flux de lucru de remediere echivalent). Contactați proprietarul security/contact dacă aveți nevoie de ajutor.
- Pentru CI și producție, utilizați secretele CI sau un manager de secrete (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault etc.) în loc să trimiteți secrete în fișiere.

## Flux de lucru local recomandat

- Păstrați `.env` numai în spațiul de lucru local. Utilizați `.env.example` (deja urmărit) pentru a documenta variabilele obligatorii și valorile exemplu acceptabile.
- Când rulați local teste care necesită valori asemănătoare secretelor, preferați substituenți sintetici sau chei efemere generate în timpul execuției, în locul acreditărilor reale.
- Adăugați un scurt comentariu în testele care utilizează substituenți, astfel încât evaluatorii să înțeleagă că datele de test sunt sintetice.

## Note privind scanerele

- Unele resurse compilate sau binare (de exemplu, bloburi WASM încorporate în base64) pot conține subșiruri ASCII care seamănă cu acreditări și pot declanșa scanerele de secrete bazate pe text. Dacă aceste resurse sunt legitime, fie marcați-le în lista de permisiuni a scanerului, fie excludeți directoarele din configurația scanerului.

## Dacă descoperiți o scurgere

1. Rotiți/revocați imediat cheia.
2. Eliminați secretul din istoric și efectuați un push forțat al unei ramuri curățate, dacă este necesar.
3. Notificați responsabilii de mentenanță și urmați lista de verificare pentru răspunsul la incidente a organizației dumneavoastră.
