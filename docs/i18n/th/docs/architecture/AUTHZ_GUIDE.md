# Authorization Guide (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **ที่มาของความจริง:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute มีไปป์ไลน์การอนุญาตแบบรู้เส้นทางที่เกตทุกคำขอ API การจำแนกประเภทคือ** กำหนดไว้** และ** ปิดไม่สำเร็จ** — สิ่งใดก็ตามที่ไม่สามารถจัดประเภทได้จะกลายเป็น `MANAGEMENT` และต้องการเซสชันหรือโทเค็นระดับการจัดการ หน้านี้อธิบายแบบจำลองสำหรับวิศวกรที่ดูแลเส้นทางหรือการออกแบบจุดสิ้นสุดใหม่

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> ที่มา: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## สองโหมดการรับรองความถูกต้อง

### 1. คีย์ API (ผู้ถือ)

ใช้สำหรับไคลเอ็นต์ OpenAI/Anthropic/Gemini-compatible APIs และเส้นทางการจัดการบางส่วนเมื่อคีย์มีขอบเขต `manage`

```
Authorization: Bearer <api-key>
```

ตรวจสอบโดย `isValidApiKey()` / `extractApiKey()` ใน `src/sse/services/auth.ts` และส่งออกอีกครั้งผ่าน `src/shared/utils/apiAuth.ts` เครื่องมือตรวจสอบยังยอมรับ `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars เป็นคีย์ส่งผ่านแบบถาวร (ปัญหา #1350)

### 2. เซสชันแดชบอร์ด (คุกกี้auth_token )

สำหรับหน้าแดชบอร์ดและการดำเนินงานของผู้ดูแลระบบ

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

คุกกี้คือเซสชันเฉพาะเมื่อ JWT ยืนยันเท่านั้น** และ** ดำเนินการ `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) ผู้ใช้คุกกี้ทุกคน (ตัวป้องกันเส้นทางแดชบอร์ด (`isDashboardSessionAuthenticated()`), การรีเฟรชไปป์ไลน์ authz, จับมือ WebSocket, เซิร์ฟเวอร์สด, `/api/settings/require-login`, `/api/auth/status`) จะต้องผ่านตัวช่วยนั้น JWTs อื่นๆ ที่ลงนามด้วย `JWT_SECRET` มีอยู่ — Cursor CLI passthrough mints โทเค็น `iss "omniroute" / aud "cursor-cli"` สำหรับผู้ถือกุญแจ — และไม่เคยมีเซสชัน (#13298)

ตรวจสอบโดย `isDashboardSessionAuthenticated()` ใน `src/shared/utils/apiAuth.ts` ไปป์ไลน์จะรีเฟรช JWT อัตโนมัติเมื่อเหลือเวลาน้อยกว่า 7 วันในช่วงอายุการใช้งาน 30 วัน

เซสชันยังสามารถสิ้นสุดก่อนครบ 30 วันได้ เนื่องจากทุก minter จะต้องผ่าน `mintDashboardSessionToken` (เวลาที่ออก `iat` และรหัส `jti`) และผู้ตรวจสอบจะตรวจสอบการตั้งค่าสองรายการ: `sessionsValidAfter` ซึ่งกำหนดโดยการเปลี่ยนรหัสผ่าน ดังนั้นทุกเซสชันที่ออกก่อนที่จะหยุดการตรวจสอบ (เบราว์เซอร์ที่เปลี่ยนรหัสผ่านจะได้รับคุกกี้ใหม่) และ `revokedDashboardSessions` ซึ่ง `POST /api/auth/logout` เพิ่ม `jti` ของเซสชันที่ลงชื่อออกแล้ว เซสชันที่สร้างโดยรุ่นเก่าไม่มีการอ้างสิทธิ์และจะยังคงใช้ได้จนกว่าจะมีการเปลี่ยนรหัสผ่านครั้งแรก หากไม่สามารถอ่านการตั้งค่าได้ แสดงว่าเซสชันไม่น่าเชื่อถือ

เส้นทางการจัดการบางเส้นทางยอมรับ** ทั้ง** โหมด: คุกกี้ OR `Bearer <key>` เมื่อคีย์ API มีขอบเขต `manage` (หรือ `admin`) นี่คือสิ่งที่เปิดใช้งานเวิร์กโฟลว์ "กำหนดค่าได้ผ่านการเรียก API " ที่เพิ่มในเวอร์ชัน 3.8

#### ประตูเข้าสู่ระบบ OIDC เสริม (#6973)

การเข้าสู่ระบบของผู้ดูแลระบบแดชบอร์ดยังรองรับ** เลือกใช้** กระแส OIDC (OpenID Connect) ควบคู่ไปกับการเข้าสู่ระบบรหัสผ่านเริ่มต้น การเข้าสู่ระบบด้วยรหัสผ่าน — จะไม่ถูกลบออก เสริมเฉพาะ:

- ปิดการใช้งานยกเว้น `settings.oidcEnabled === true`** และ** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` ได้รับการกำหนดค่าทั้งหมดแล้ว (การตั้งค่า → Auth) `GET /api/auth/oidc/login` ส่งคืน `400` เป็นอย่างอื่น
- `GET /api/auth/oidc/login` ค้นพบ `authorization_endpoint` จาก `/.well-known/openid-configuration` ของผู้ออก (ถอยกลับไปที่ `<issuer>/authorize`) สร้าง URI การเปลี่ยนเส้นทางจากคำขอที่เข้ามา (`x-forwarded-proto` -aware) และเปลี่ยนเส้นทางไปยัง IdP ด้วย `state` สุ่มที่จัดเก็บไว้ในคุกกี้ `httpOnly` `oidc_state`
- `GET /api/auth/oidc/callback` ตรวจสอบ `state` แลกเปลี่ยนรหัสอนุญาต และตรวจสอบลายเซ็นของโทเค็น ID ผ่าน JWKS ของผู้ออก (`jose`'s `createRemoteJWKSet`, แคชต่อ JWKS URI) ด้วยการตรวจสอบ `issuer`/`audience` การรับแดชบอร์ดต้องมีรายการ `oidcAllowedSubjects` ที่ไม่ว่างเปล่า นโยบาย `oidcAdmissionClaim` หรือทั้งสองอย่าง รายการหัวเรื่องจะตรงกับ `sub` หรือ `email` เฉพาะเมื่อ `email_verified === true` เท่านั้น นโยบายการอ้างสิทธิ์ทางเลือกใช้เส้นทางการอ้างสิทธิ์ ID-token ที่คั่นด้วยจุด (เช่น `realm_access.roles`) และอาร์เรย์ของค่าที่ยอมรับ การอ้างสิทธิ์ที่ได้รับการแก้ไขต้องเป็นอาร์เรย์ของสตริงที่มีค่าที่ยอมรับอย่างน้อยหนึ่งค่า หากมีการกำหนดค่านโยบายทั้งสอง นโยบายทั้งสองจะต้องผ่าน การอ้างสิทธิ์ Missing/malformed ล้มเหลวในการปิด และหากไม่มีนโยบายใด ๆ การโทรกลับจะปฏิเสธการเข้าสู่ระบบ (`not_configured`) การกำหนดค่าเฉพาะหัวเรื่องที่มีอยู่ยังคงไม่เปลี่ยนแปลง
- โดยปกติแล้ว Keycloak จะแมปบทบาทของขอบเขตเข้ากับโทเค็นการเข้าถึง โดยไม่จำเป็นต้องเป็นโทเค็น ID หากต้องการต้องการบทบาทขอบเขต `admin` ให้กำหนดค่าตัวแมปโปรโตคอลสำหรับไคลเอ็นต์นี้ที่มี `realm_access.roles` อยู่ในนั้น** โทเค็น ID** จากนั้นตั้งค่า `oidcAdmissionClaim` เป็น `{ "path": "realm_access.roles", "values": ["admin"] }` ตรวจสอบการอ้างสิทธิ์โทเค็น ID จริงสำหรับลูกค้ารายนี้ก่อนที่จะเปิดใช้งานการรับเข้าตามบทบาทเท่านั้น แอปพลิเคชันไม่อ่านบทบาทโทเค็นการเข้าถึง การปฏิเสธโทเค็นฝั่ง IdP สามารถเสริมได้ แต่ไม่ได้แทนที่การตรวจสอบฝั่งแอปพลิเคชันนี้
- เมื่อประสบความสำเร็จ จะใช้เวลา 30 วัน `auth_token` JWT ปัญหาการเข้าสู่ระบบด้วยรหัสผ่าน (`src/app/api/auth/login/route.ts`) บวกกับการอ้างสิทธิ์ `oidc: true` ที่ทำเครื่องหมายวิธีการเปิดเซสชัน ไปป์ไลน์เซสชันแดชบอร์ดที่เหลือ (รีเฟรชอัตโนมัติ แฟล็กคุกกี้) ไม่มีการเปลี่ยนแปลง — OIDC จะแทนที่วิธีการสร้างคุกกี้เท่านั้น ไม่ใช่สิ่งที่อนุญาต ตามค่าเริ่มต้น การเปลี่ยนแปลง IdP roles/groups จะไม่ทำให้เซสชัน OmniRoute ที่มีอยู่ใช้งานไม่ได้ การออกจากระบบ การหมุนเวียนรหัสผ่าน หรือการหมดอายุของเซสชันยังคงควบคุมอายุการใช้งานของพวกเขา ดู [การตรวจสอบความถูกต้องเซสชัน OIDC อีกครั้ง](#oidc-session-revalidation) เพื่อเปลี่ยนแปลงสิ่งนั้น
- ทุกการตั้งค่า `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) อยู่ใน `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` ตอบ `400 PASSWORD_REQUIRED` เว้นแต่ร่างกายจะมีรหัสผ่านการจัดการเป็น `currentPassword` (`401 PASSWORD_MISMATCH` เมื่อมันผิด) `oidcDisablePasswordLogin` ปฏิเสธรหัสผ่าน _login_ (`POST /api/auth/login`) แต่เก็บแฮชรหัสผ่านที่เก็บไว้ และการตรวจสอบสิทธิ์อีกครั้งยังคงตรวจสอบ `currentPassword` กับรหัสผ่านนั้น
- `corsOrigins` และ `bruteForceProtection` ก็อยู่ใน `SECURITY_IMPACTING_SETTINGS_KEYS` เช่นกัน: การคลายทั้งสองอย่างจะทำให้การป้องกันการเข้าสู่ระบบอ่อนลง ดังนั้นพวกเขาจึงใช้ `currentPassword` re-auth เดียวกัน (แท็บ Security จะถามหา) และการนำเข้า JSON จะทิ้งสิ่งเหล่านั้น
- คีย์นโยบายความปลอดภัยทุกรายการ — รายการ `SECURITY_IMPACTING_SETTINGS_KEYS` ทุกคีย์ `oidc*` และสถานะเซสชันแดชบอร์ด — คือ** ผู้ดำเนินการเท่านั้น** บน `PATCH /api/settings`: คีย์ API ที่มีขอบเขตการจัดการหรือโทเค็นการเข้าถึง `oma_` จะถูกปฏิเสธด้วย `403` แม้ว่าจะส่ง `currentPassword` ที่ถูกต้องก็ตาม และการปฏิเสธจะถูกตรวจสอบเป็น `settings.update_failed` ด้วย `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` ใน `src/lib/api/operatorCredential.ts`) การตั้งค่าทั่วไป (ธีม การตั้งค่าการแสดงผล) ยังคงสามารถเขียนได้สำหรับคีย์ `manage` หรือโทเค็นการเข้าถึง `admin` การกลายพันธุ์ของ `/api/settings` ทุกครั้ง (และของ `/api/settings/require-login`) ยังต้องการขอบเขตโทเค็นการเข้าถึง `admin` (`ADMIN_MUTATION_EXACT_PATHS` ใน `src/server/authz/accessScopes.ts`, การจับคู่เส้นทางที่แน่นอน); `GET` ยังคงอยู่ `read` และเส้นทางย่อย `/api/settings/*` อื่นๆ (พร็อกซี ค่าเริ่มต้นของคอมโบ นามแฝงของโมเดล การบีบอัด การล้างข้อมูล…) จะคงขอบเขต `write` ที่อนุมานวิธีการไว้ ยกเว้นพร็อกซีที่ได้รับที่อยู่ใหม่และเก็บข้อมูลรับรองที่บันทึกไว้ (`src/lib/api/savedCredentialAddress.ts`) ซึ่งต้องการ `admin`
- `POST /api/settings/import-json` ข้ามการรับรองความถูกต้องอีกครั้ง ดังนั้นมันจะปล่อยทุกคีย์ใน `IMPORT_STRIPPED_SETTINGS_KEYS` (ไฟล์เดียวกัน) ก่อนที่จะเขียน: รหัสผ่านและ `currentPassword` ทุกรายการ `SECURITY_IMPACTING_SETTINGS_KEYS` และสถานะเซสชันแดชบอร์ด (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`) การนำเข้าข้อมูลสำรองเก่าจึงไม่สามารถฟื้นฟูเซสชันที่การเปลี่ยนรหัสผ่านหรือการออกจากระบบสิ้นสุดลงแล้ว

#### การตรวจสอบความถูกต้องเซสชัน OIDC

`oidcSessionRevalidationMinutes` (ค่าเริ่มต้น `0` ปิด = มากที่สุด `1440`) ทำให้ OmniRoute ถามผู้ให้บริการข้อมูลระบุตัวตนอีกครั้งว่าเซสชันแดชบอร์ด OIDC อาจดำเนินต่อไปหรือไม่ `15` เป็นการเริ่มต้นที่สมเหตุสมผล ตั้งค่าด้วย `PATCH /api/settings` มันต้องการ `STORAGE_ENCRYPTION_KEY`; หากไม่มีคำขอใดคำขอจะล้มเหลวด้วย `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` เซสชันรหัสผ่านและรหัสผ่านและโทเค็น OIDC บน `/v1/*` จะไม่ได้รับผลกระทบ

**มันทำงานอย่างไร.** เมื่อลงชื่อเข้าใช้ โทเค็นการรีเฟรชจะถูกจัดเก็บไว้บนเซิร์ฟเวอร์โดยมีการเข้ารหัสในบันทึกของเซสชันนั้น ไม่เคยใส่ไว้ในคุกกี้ บันทึก หรือการตอบกลับ API เมื่อพ้นช่วงเวลาดังกล่าวแล้ว คำขอถัดไปจากบุคคลที่ใช้แดชบอร์ดจะทริกเกอร์การโทร `grant_type=refresh_token` มาตรฐาน (`src/lib/auth/oidcSessionRevalidation.ts`) คำขอแบบขนานแบ่งปันการโทรหนึ่งครั้ง และโทเค็นการรีเฟรชที่หมุนเวียนจะถูกบันทึกก่อนที่เซสชันจะดำเนินต่อไป

| ผู้ให้บริการตอบ                                                                                 | ผลลัพธ์                                                                                                              |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| สำเร็จด้วยโทเค็น ID สำหรับ `iss` และ `sub` เดียวกันที่ผ่านกฎการรับเข้า                                 | เซสชันดำเนินต่อไป                                                                                                     |
| ประสบความสำเร็จโดยไม่ต้องใช้โทเค็น ID                                                            | เซสชันจะดำเนินต่อไปหากรายการที่อนุญาตปัจจุบันยังคงตรงกับหัวเรื่องหรืออีเมลที่ยืนยันแล้วซึ่งบันทึกไว้เมื่อลงชื่อเข้าใช้** บทบาทจะไม่ถูกตรวจสอบอีกครั้ง** |
| โทเค็น ID ที่ไม่ถูกต้อง ผู้ใช้รายอื่น หรือผู้ใช้ที่ไม่ผ่านการรับเข้าอีกต่อไป                                       | เซสชั่นสิ้นสุดลง                                                                                                        |
| `invalid_grant`                                                                             | เซสชั่นสิ้นสุดลง                                                                                                        |
| หมดเวลา ข้อผิดพลาดของเครือข่าย 5xx หรือข้อผิดพลาดอื่น เช่น `invalid_client` (ความลับของไคลเอ็นต์ไม่ถูกต้อง) | ลองใหม่ทุกนาที เซสชั่นสิ้นสุดลงหลังจากผ่านไปอีก 10 นาที                                                                        |

เซสชันที่สิ้นสุดจะถูกปฏิเสธทุกที่ที่ยอมรับคุกกี้ และได้รับการตรวจสอบเป็น `auth.oidc.session_ended` โดยมี `reason` และ `sessionFingerprint` เมื่อการเปลี่ยนแปลงการตั้งค่าสิ้นสุดหลายเซสชันพร้อมกัน แถวหนึ่งจะมี `count` แทนลายนิ้วมือ

**ความล่าช้าในการเพิกถอน** ผู้ใช้ที่ถูกลบออกจากผู้ให้บริการจะสามารถใช้แดชบอร์ดต่อไปได้จนกว่าจะมีการตรวจสอบครั้งต่อไป ดังนั้นจึงเป็นไปตามช่วงเวลา หากไม่สามารถติดต่อผู้ให้บริการได้ หรือแท็บเป็นเพียงการสำรวจ ขีดจำกัดคือช่วงเวลาบวก 10 นาที อายุการใช้งานเซสชันปกติยังคงมีผล: โหมดนี้สามารถสิ้นสุดเซสชันได้เร็วกว่านี้เท่านั้น

**ข้อจำกัดและผลข้างเคียง:**

- **ต้องมีโทเค็นการรีเฟรช** หากผู้ให้บริการไม่ส่งคืน การลงชื่อเข้าใช้จะล้มเหลวด้วย `oidc_error=no_refresh_token` แทนที่จะเปิดเซสชันที่ไม่สามารถตรวจสอบได้ ผู้ให้บริการบางรายต้องการ `offline_access` ใน `oidcScopes` โทเค็นดังกล่าวอาจมีอายุยืนยาวกว่าเซสชัน SSO ของผู้ให้บริการ ดังนั้นการออกจากระบบอาจไม่สิ้นสุดเซสชัน OmniRoute ตั้งค่า `oidcSessionRevalidationMinutes` ให้สั้นกว่าอายุการใช้งานของโทเค็นการรีเฟรชของผู้ให้บริการ มิฉะนั้นการตรวจสอบแต่ละรายการจะตรงตามโทเค็นที่หมดอายุและสิ้นสุดเซสชัน
- **บทบาทจำเป็นต้องมีโทเค็น ID ที่รีเฟรช** OpenID Connect ช่วยให้ผู้ให้บริการละเว้นได้ จากนั้นการสิ้นสุดของสิทธิ์จะยังคงถูกตรวจสอบ และรายการอนุญาต subject/verified-email ปัจจุบันจะถูกนำไปใช้กับหัวเรื่องและอีเมลที่ยืนยันแล้วซึ่งบันทึกไว้เมื่อลงชื่อเข้าใช้ แต่จะไม่เห็นบทบาทที่ถูกลบออก โทเค็น ID ที่รีเฟรชซึ่งไม่มีการอ้างสิทธิ์หรืออีเมลที่ยืนยันแล้ว กฎการรับเข้าของคุณอ่านไม่ผ่าน และเซสชันจะสิ้นสุดลง
- **แท็บไม่ได้ใช้งาน** การรีเฟรชสามารถนับเป็นกิจกรรมของผู้ให้บริการได้ การเปิดเพจหรือการร้องขอภายในหนึ่งนาทีของพอยน์เตอร์หรือคีย์บอร์ดเท่านั้นที่จะทริกเกอร์เพจนั้น แดชบอร์ดจะส่งสัญญาณอินพุตด้วยคุกกี้ `omniroute_active` ที่มีอายุสั้น ซึ่งไม่ได้ให้อะไรเลย แท็บที่เปิดทิ้งไว้จะทำการโพล แต่จะถูกปฏิเสธหลังจากช่วงเวลาบวก 10 นาที เมื่อบุคคลนั้นกลับมา จะมีการตรวจสอบ และเซสชันจะดำเนินต่อไปหากผ่าน หลังจากการตรวจสอบล้มเหลวกำหนดเวลาดังกล่าวถือเป็นที่สิ้นสุด
- **การเปิดโหมด** สิ้นสุดเซสชัน OIDC ที่มีอยู่ เนื่องจากไม่มีโทเค็นการรีเฟรชที่เก็บไว้ เซสชันที่เปิดโดยการเปิดตัวโดยไม่มีฟีเจอร์นี้จะไม่มีเครื่องหมาย `oidc` และไม่สามารถแยกออกจากเซสชันรหัสผ่านได้ โดยเซสชันเหล่านี้จะคงอยู่จนกว่าจะออกจากระบบ การเปลี่ยนรหัสผ่าน หรือการหมดอายุ ในขณะที่ยังคงใช้งานอยู่ การต่ออายุเซสชันแบบเลื่อนจะเลื่อนการหมดอายุไปข้างหน้า เว้นแต่ว่า `DASHBOARD_SESSION_MAX_AGE_HOURS` จะกำหนดขีดจำกัดสัมบูรณ์ที่สั้นลง เปลี่ยนรหัสผ่านการจัดการเพื่อสิ้นสุดพร้อมกัน การเปิดโหมดจะถูกปฏิเสธในขณะที่ปิดใช้งานการลงชื่อเข้าใช้ด้วยรหัสผ่าน เนื่องจากเซสชัน OIDC ที่มีอยู่สิ้นสุดลงและการลงชื่อเข้าใช้ครั้งถัดไปจะขึ้นอยู่กับผู้ให้บริการที่ส่งคืนโทเค็นการรีเฟรช
- **การปิดโหมด** ลบโทเค็นการรีเฟรชที่เก็บไว้ทั้งหมด ออกจากระบบ การเปลี่ยนรหัสผ่าน และการสิ้นสุดเซสชันจะลบออกด้วย บันทึกที่หมดอายุจะถูกลบออกในการเขียนเซสชันครั้งถัดไปหรือการล้างข้อมูลตามกำหนดการ (ทุก 6 ชั่วโมง) ขึ้นอยู่กับว่ากรณีใดจะเกิดขึ้นก่อน
- **การเปลี่ยน `oidcIssuer` หรือ `oidcClientId`** สิ้นสุดเซสชันที่ได้รับผลกระทบในการตรวจสอบครั้งถัดไป โทเค็นจะไม่ถูกส่งไปยังผู้ให้บริการรายใหม่
- **การเปลี่ยนรหัสผ่านการจัดการ** จากเซสชัน OIDC จะส่งสัญญาณให้เบราว์เซอร์นั้นออกเช่นกัน จะต้องลงชื่อเข้าใช้ผ่านผู้ให้บริการอีกครั้ง
- **การออกจากระบบเป็นแบบท้องถิ่น** มันจะลบโทเค็นที่เก็บไว้แต่จะไม่เพิกถอนที่ผู้ให้บริการ
- **การสำรองข้อมูล** การสำรองฐานข้อมูลเต็มรูปแบบประกอบด้วยโทเค็นที่เข้ารหัส เช่นเดียวกับข้อมูลประจำตัวที่เก็บไว้อื่นๆ ส่วน JSON ของการส่งออกไม่มี

#### ตัวเลือกการเข้าสู่ระบบแบบสองปัจจัย TOTP (#16619)

ลงทะเบียนจากการตั้งค่า → Security; ปิดจนกว่าโอเปอเรเตอร์จะเปิด (`src/server/auth/dashboardMfa.ts`)

- **ครอบคลุมอะไรบ้าง:** รหัสผ่านเข้าสู่ระบบ (`POST /api/auth/login` ซึ่งจำเป็นต้องใช้ `POST /api/auth/mfa/verify`) และ `omniroute connect` (`POST /api/cli/connect` ซึ่งปฏิเสธการแลกเปลี่ยนรหัสผ่านเท่านั้น และรับรหัสเป็น `totp`)
- **สิ่งที่ไม่ครอบคลุมถึง:** การลงชื่อเข้า OIDC / SSO (`/api/auth/oidc/callback`) ไม่ถามถึง OmniRoute TOTP ขึ้นอยู่กับปัจจัยที่สองของผู้ให้บริการข้อมูลประจำตัว ดังนั้นบังคับใช้ MFA ใน IdP หากเปิดใช้งาน OIDC
- **การกู้คืน** (อุปกรณ์สูญหาย ไม่มีรหัสกู้คืนเหลืออยู่ หรือปัจจัยที่ไม่สามารถตรวจสอบได้อีกต่อไป เช่น หลังจากเปลี่ยน `STORAGE_ENCRYPTION_KEY` ):
  1. รีสตาร์ทเซิร์ฟเวอร์ด้วย `OMNIROUTE_DISABLE_MFA=true`
  2. บนโฮสต์เอง (เพียร์ลูปแบ็คและลูปแบ็ค `Host` เช่น `http://localhost:20128`) ลงชื่อเข้าใช้ด้วยรหัสผ่าน ปัจจัยที่สองจะถูกข้ามสำหรับต้นทางนั้นเท่านั้น ทุกต้นทางยังคงต้องการรหัส
  3. ในการตั้งค่า → Security → Disable ให้ป้อนรหัสผ่านและปล่อยให้รหัสว่างไว้ `POST /api/auth/mfa/disable` ยอมรับเนื้อหาที่ไม่มี `code` เฉพาะในขณะที่ตั้งค่าตัวแปรและการร้องขอมาจากโฮสต์เท่านั้น ยังคงต้องการเซสชันแดชบอร์ดและรหัสผ่านปัจจุบัน และได้รับการตรวจสอบเป็น `auth.mfa.disabled` ด้วย `secondFactor: "recovery_switch"`
  4. ยกเลิกการตั้งค่า `OMNIROUTE_DISABLE_MFA` รีสตาร์ท และลงทะเบียนอีกครั้งหากจำเป็น

## คลาสเส้นทาง

`src/server/authz/types.ts` กำหนดสามคลาส; เส้นทางใด ๆ ที่ไม่สามารถจำแนกได้จะกลับไปเป็น `MANAGEMENT` ตามกำหนด

| ระดับ         | คำอธิบาย                                                                                                                                    | ต้องมีการตรวจสอบสิทธิ์                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| `PUBLIC`     | เส้นทางที่ปลอดภัยอย่างชัดเจน การเข้าสู่ระบบ —, ออกจากระบบ, สถานะ, สุขภาพ, การเริ่มต้นใช้งานบูตสแตรป                                                       | ไม่มี                                                      |
| `CLIENT_API` | จุดสิ้นสุดการแสดงโมเดล — `/api/v1/*`, `/api/v1beta/*` บวกนามแฝง `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*` | รหัสผู้ถือเมื่อเปิดใช้งานแฟล็กคุณลักษณะ `REQUIRE_API_KEY` ที่มีผลใช้งาน |
| `MANAGEMENT` | หน้าแดชบอร์ด การตั้งค่า ผู้ให้บริการ คีย์ จุดสิ้นสุดของผู้ดูแลระบบและการวินิจฉัย                                                                                | เซสชันแดชบอร์ด OR Bearer พร้อมขอบเขต `manage`               |

การกระทำของ `MANAGEMENT` บางประการคือ** ผู้ดำเนินการเท่านั้น** : ปุ่ม `manage` นั้นไม่เพียงพอ การส่งออกข้อมูลรับรองที่เก็บไว้ (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`) การกู้คืนการสำรองข้อมูลบนข้อมูลสด (`POST /api/db-backups/import` รวมถึง `dryRun=true`, `POST /api/db-backups` กู้คืนโดย id, `POST /api/settings/import-json`) การทำลายจุดคืนค่า ( การล้างข้อมูล `DELETE /api/db-backups` และ `PATCH /api/db-backups` เนื่องจากการเก็บรักษาที่ยังคงอยู่ ขับเคลื่อนการตัดอัตโนมัติหลังจากการสำรองข้อมูลทุกครั้ง) จำเป็นต้องมีเซสชันแดชบอร์ด เรื่อง CLI ในเครื่อง หรือปิดใช้งานการเข้าสู่ระบบ การออกโทเค็นการซิงค์ (`POST /api/sync/tokens`) และการสร้างโทเค็นการเข้าถึง `admin` CLI (`POST /api/cli/tokens`) จำเป็นต้องมีเซสชันแดชบอร์ดหรือหัวเรื่อง CLI ในเครื่องในทุกโหมดการเข้าสู่ระบบ คีย์ API ของขอบเขตใดๆ และโทเค็นการเข้าถึง `oma_` ไม่ใช่ข้อมูลรับรองของผู้ปฏิบัติงาน โดยจะได้รับ `403` ทุกครั้งที่จำเป็น เช็คอยู่ใน `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) การเปลี่ยนการตั้งค่าการเข้าสู่ระบบเป็นเพียงผู้ดำเนินการเท่านั้น: `POST /api/settings/require-login` (ตั้งรหัสผ่านการจัดการ / สลับ `requireLogin`) ยอมรับเฉพาะข้อมูลรับรองเหล่านั้นเมื่อมีรหัสผ่านอยู่ — หน้าต่างบูตสแตรปที่ทำงานครั้งแรก (ยังไม่มีรหัสผ่าน) จะไม่เปลี่ยนแปลง — และเซสชันแดชบอร์ดจะต้องส่ง `currentPassword` เพื่อแทนที่รหัสผ่านหรือเพื่อปิดการเข้าสู่ระบบ (`403` เมื่อหายไปหรือผิด ตรวจสอบเป็น `settings.update_failed`) CLI ในเครื่องและอินสแตนซ์ที่ปิดใช้งานการเข้าสู่ระบบจะเก็บเส้นทางการกู้คืนไว้และอาจตั้งรหัสผ่านโดยไม่มีเส้นทางดังกล่าว เนื่องจากทั้งสองถูกผูกไว้กับโฮสต์ที่เป็นเจ้าของไดเร็กทอรีข้อมูล

รหัสผ่านใหม่จะสิ้นสุดเซสชันแดชบอร์ดและโทเค็นการซิงค์ที่ออกก่อนหน้านั้น การกู้คืนข้อมูลสำรองเก่าจะนำรหัสผ่าน เซสชัน และโทเค็นการซิงค์กลับมาเหมือนเดิมเมื่อถูกสร้างขึ้น

## ไปป์ไลน์

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

ส่วนหัวภายในที่เชื่อถือได้ (กำหนดใน `src/server/authz/headers.ts`) คือ** ถูกตัดออกจากคำขอที่เข้ามา** ก่อนการจำแนกประเภทไคลเอ็นต์ — ไม่สามารถเติม `x-omniroute-auth-*` ล่วงหน้าเพื่อเลียนแบบหัวเรื่องได้

### สัญญานโยบาย

แต่ละคลาสเส้นทางมีนโยบายเป็น `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — จะส่งกลับ `allow({ kind: "anonymous", id: "anonymous" })` เสมอ
- **`clientApiPolicy`** (`policies/clientApi.ts`) — แยก Bearer ตรวจสอบผ่าน `validateApiKey()` ตกสู่สถานะไม่ระบุชื่อเฉพาะเมื่อมีการปิดใช้งานแฟล็กคุณลักษณะ `REQUIRE_API_KEY` ที่มีผลใช้งาน แฟล็กที่มีประสิทธิผลได้รับการแก้ไขผ่าน `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) ดังนั้น Dashboard Feature Flags และตัวแปรสภาพแวดล้อมจะควบคุม `/api/v1/*`, `/api/v1beta/*` และนามแฝงอย่างสม่ำเสมอ ความล้มเหลวของตัวแก้ไขล้มเหลวปิด อนุญาตคำขอเซสชันแดชบอร์ดบนเส้นทาง API ของไคลเอ็นต์ (รวมถึง `/api/v1/models` ที่ใช้โดยแค็ตตาล็อกโมเดลแดชบอร์ด) เมื่อเปิดใช้งาน Entra ID SSO ผู้ถือที่มีโครงสร้างเป็นโทเค็น Entra (สามเซ็กเมนต์ base64url, `RS*` alg, `kid`) จะได้รับการจัดการโดยสาขา SSO** ก่อน** `validateApiKey()` และคำตัดสินถือเป็นที่สิ้นสุด — จะไม่ผ่านไปยังเส้นทางคีย์ API หรือสาขาที่ลดระดับลงเป็นนิรนาม ดังนั้นการหยุดทำงานของผู้ให้บริการข้อมูลประจำตัวจึงไม่กลายเป็นการเข้าถึงแบบเปิด คีย์ API แบบคงที่จะไม่ได้รับผลกระทบ ดู [ที่ ID SSO](../security/ENTRA_SSO.md)
- **`managementPolicy`** (`policies/management.ts`) — ยอมรับเซสชันแดชบอร์ด คำขอซิงค์โมเดลภายใน (จับคู่กับ `/api/providers/[name]/(sync-models|models)`) หรือข้ามทั้งหมดหาก `isAuthRequired()` ส่งคืนค่าเท็จ ส่งคืน 403 (`AUTH_001`) เมื่อมีโทเค็น Bearer อยู่แต่ไม่ถูกต้อง มิฉะนั้น 401 จะส่งคืน นอกจากนี้ยังบังคับใช้ระดับการป้องกันเส้นทาง (LOCAL_ONLY / ALWAYS_PROTECTED) ก่อนสาขาการรับรองความถูกต้องใดๆ — โปรดดูที่ [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) เส้นทาง LOCAL_ONLY ใน `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (วันนี้: `/api/mcp/`) อาจเข้าถึงได้จาก non-loopback เมื่อคีย์ Bearer มีขอบเขต `manage`/`admin` หรือขอบเขต `mcp:connect` ที่แคบ (`hasMcpConnectOrManageScope`) หรือมีเซสชันแดชบอร์ดที่ได้รับการรับรองความถูกต้อง เส้นทาง LOCAL_ONLY อื่นๆ ทั้งหมดยังคงเป็นแบบวนกลับแบบเข้มงวดโดยไม่คำนึงถึงขอบเขต

นโยบายที่ประสบความสำเร็จจะส่งคืน `AuthSubject` ด้วย `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` ตัวจัดการดาวน์สตรีมสามารถอ่านผ่าน `assertAuth(request, "CLIENT_API")` ใน `src/server/authz/assertAuth.ts` แทนที่จะรันตรรกะการตรวจสอบสิทธิ์อีกครั้ง

## รายการเส้นทางสาธารณะ

`src/shared/constants/publicApiRoutes.ts` เป็นรายการที่อนุญาตอย่างชัดเจน:

รายการจะถูกแบ่งตาม** รูปร่าง** และการแยกเป็นแบบรับน้ำหนัก (GHSA-74g9-q8f6-793h): คำนำหน้าจับคู่กับ `startsWith()` ดังนั้นจึงจับคู่ทุกเส้นทางที่อยู่ติดกันซึ่งใช้อักขระนำร่วมกัน `/api/usage/om-usage` เป็นคำนำหน้าที่มีเครื่องหมาย `/api/usage/om-usage<anything>` PUBLIC และ Next แก้ไขสิ่งนั้นเป็น `/api/usage/[connectionId]` — ตัวจัดการที่ไม่มีการรับรองความถูกต้องของตัวเอง

```ts
// Genuine subtrees. Every entry MUST end in "/" (asserted by a unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // treated as CLIENT_API in classify, not as "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Single routes, matched EXACTLY (with or without a trailing slash).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // login step 2 for opt-in TOTP; needs the MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Read-only single routes that also take the CORS origin relaxation.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Read-only single route WITHOUT the CORS relaxation.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

เส้นทางแบบอ่านอย่างเดียวเป็นแบบสาธารณะ** เท่านั้น** เพื่อวิธีการที่ปลอดภัย หมายเหตุ: `classifyRoute()` แยก `/api/v1/*` และ `/api/v1beta/*` ออกจาก PUBLIC fall-through — ซึ่งจะเป็น `CLIENT_API` เสมอ ดังนั้นนโยบาย Bearer-key ยังคงมีผลใช้อยู่

## การเพิ่มเส้นทางใหม่

### รูปแบบที่ 1 — ปลายทาง API ของไคลเอนต์สาธารณะ (การยืนยันตัวตนแบบ Bearer)

เส้นทางภายใต้ `/api/v1/` และ `/api/v1beta/` จะถูกจัดประเภทเป็น `CLIENT_API` โดยอัตโนมัติ มิดเดิลแวร์จะบังคับใช้การตรวจสอบ Bearer; ตัวจัดการเส้นทางไม่จำเป็นต้องทำซ้ำ แต่สามารถอ่าน subject ได้หากเป็นประโยชน์

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handler logic
}
```

### รูปแบบที่ 2 — ปลายทางสำหรับการจัดการ (เซสชันหรือ Bearer + จัดการ)

ใช้ `requireManagementAuth()` จาก `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handler logic
}
```

`requireManagementAuth()` จะคืนค่า `null` เมื่อสำเร็จ หรือคืนค่า `Response` ข้อผิดพลาดแบบ JSON:

- 401 `AUTH_001` "Authentication required" — ไม่มีข้อมูลรับรองเลย
- 403 — Bearer ไม่ถูกต้อง **หรือ** มี Bearer แต่คีย์ไม่มีขอบเขต `manage` / `admin`

`hasManageScope(scopes)` จะคืนค่า true สำหรับ `"manage"` หรือ `"admin"`

### รูปแบบที่ 3 — การเพิ่มลงในรายการที่อนุญาตสาธารณะ

เลือกชุดตามรูปแบบ ไม่ใช่ตามความสะดวก เส้นทางเดียวจะอยู่ใน `PUBLIC_API_ROUTES_EXACT` (หรือ `PUBLIC_READONLY_CORS_API_ROUTES` สำหรับ GET-only); เฉพาะโครงสร้างย่อยที่แท้จริงเท่านั้นที่จะอยู่ใน `PUBLIC_API_ROUTE_PREFIXES` และ **ต้องลงท้ายด้วย `/`** การใส่เส้นทางเดียวในรายการคำนำหน้ายังเป็นการเผยแพร่เส้นทางที่อยู่ติดกันทั้งหมดที่ใช้ตัวอักษรนำหน้าเดียวกัน — รวมถึงเส้นทางพี่น้องที่มีส่วนของไดนามิกที่เพิ่มเข้ามาภายหลัง (GHSA-74g9-q8f6-793h) อัปเดตการทดสอบหน่วยที่ `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` และ `tests/unit/authz/classify.test.ts`

## ขอบเขต

เนมสเปซสามอัน ตัวตรวจสอบแต่ละตัวจะอ่านเฉพาะสตริงของตัวเองเท่านั้น เคียงข้างกัน รวมถึงสาเหตุที่ `manage` ล้มเหลว `scopeMatches` สำหรับ `read:compression` และเหตุใดโทเค็นการเข้าถึง `read` ไม่สามารถ `PATCH /api/keys/{id}` ได้ จึงมี [เนมสเปซขอบเขตสามรายการ](../frameworks/MCP-SERVER.md#three-scope-namespaces)

คีย์API มีอาร์เรย์ `scopes` (จัดเก็บเป็น JSON ใน `api_keys.scopes` ดูที่ `src/lib/db/apiKeys.ts`)

### ขอบเขตการจัดการ

- `manage` / `admin` — `hasManageScope`. ผู้ถือเข้าถึงเส้นทางการจัดการ API
- `mcp:connect`, `self:usage`, `self:account-quota` และ `policy:bypass-provider-quota` เป็นขอบเขตการทำงานแบบตรงทั้งหมดแบบบวก พวกเขานั่งข้างนอก `MANAGEMENT_API_KEY_SCOPES` `mcp:connect` จะเปิดเฉพาะ `/api/mcp/` non-loopback carve-out เท่านั้น

### ขอบเขตเครื่องมือ MCP

แค็ตตาล็อกและกฎการจับคู่ (สตริงที่เหมือนกัน หรือขอบเขตที่กำหนดซึ่งลงท้ายด้วย `*`): [ขอบเขตเครื่องมือ MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) `MCP_SCOPE_LIST` ใน `src/shared/constants/mcpScopes.ts` เป็นเซ็ตย่อยที่พิมพ์ต้นฉบับ ไม่ใช่แค็ตตาล็อกแบบเต็ม การบังคับใช้ทำงานใน `open-sse/mcp-server/scopeEnforcement.ts` หลังจากที่ `resolveCallerScopeContext()` แก้ไขขอบเขตจากข้อมูลการตรวจสอบสิทธิ์ MCP, ข้อมูลเมตาของคำขอ หรือ `OMNIROUTE_MCP_SCOPES` `OMNIROUTE_MCP_ENFORCE_SCOPES=true` เปิดใช้งานทั่วโลก (ค่าเริ่มต้น `false`) แต่จะบังคับใช้เสมอสำหรับผู้โทร HTTP/SSE ซึ่งคีย์ API ขาด `manage`/`admin` (ดู `shouldForceScopeEnforcement()` ใน `open-sse/mcp-server/scopeEnforcement.ts`) โดยไม่คำนึงถึงการตั้งค่าสถานะ

### ขอบเขตโทเค็นการเข้าถึง

`read` / `write` / `admin` บนโทเค็น `oma_live_…` จัดอันดับโดย `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) อันดับนี้ใช้กับข้อมูลรับรองโทเค็นการเข้าถึงเท่านั้น ดู [การรับรองความถูกต้องของการจัดการ](../guides/MANAGEMENT-AUTH.md)

## จำเป็นต้องมีการสลับการรับรองความถูกต้อง

`isAuthRequired()` ใน `src/shared/utils/apiAuth.ts` ตัดสินใจว่า** ใดๆ** การรับรองความถูกต้องถูกบังคับใช้สำหรับคำขอ:

- `settings.requireLogin === false` → auth ถูกปิดใช้งานทั่วโลก ยกเว้นระดับที่มีการป้องกันตลอดเวลา (ดู [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) และการเรียกที่มอบข้อมูลรับรองที่ยอมรับ ซึ่งต้องใช้ข้อมูลรับรองเดียวกันกับเมื่อเปิดการเข้าสู่ระบบ: การออกโทเค็นการซิงค์ การสร้างโทเค็นการเข้าถึง CLI ที่ขอบเขตใด ๆ และสร้างคีย์ API ด้วยขอบเขต `manage`/`admin` การอนุญาตขอบเขตนั้นให้กับคีย์ หรือการสร้างใหม่ หรือเปิดเผยคีย์ดังกล่าว (`requireCredentialForManagementScopedKey()` ใน `src/lib/api/requireManagementAuth.ts`) คีย์สำหรับการอนุมานเท่านั้นยังคงเปิดอยู่ การเขียนแฟล็กคุณลักษณะที่ได้รับการป้องกัน (`REQUIRE_API_KEY` แฟล็ก Security อื่นๆ และแฟล็ก SSRF / TLS / MCP-scope / sandbox ที่แสดงอยู่ใน [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) และการบันทึกการตั้งค่าการมาสก์ PII (`PUT /api/settings/pii`) ยังจำเป็นต้องมีหนังสือรับรองอยู่
- ไม่มีการกำหนดค่ารหัสผ่าน** และ** ไม่มีโหมดบูทสแตรป `INITIAL_PASSWORD` env var → อนุญาตให้ใช้วิซาร์ดการออนบอร์ดและคำขอลูปแบ็คได้ แต่คำขอเครือข่ายที่เปิดเผยยังคงต้องการข้อมูลรับรอง ข้อยกเว้น: การเขียนแฟล็กคุณลักษณะที่ได้รับการป้องกันและการบันทึกการตั้งค่าการมาสก์ PII (`PUT /api/settings/pii`) จำเป็นต้องมีข้อมูลรับรองแม้จะมาจากลูปแบ็ค ดังนั้นการวนกลับด้วยตัวเองจึงไม่เพียงพอ
- ข้อผิดพลาด DB ใดๆ → ล้มเหลวในการปิด (ปลอดภัยโดยค่าเริ่มต้น)

การบังคับใช้คีย์ API ของไคลเอ็นต์ใช้ `isRequireApiKeyEnabled()` ใน `src/shared/utils/featureFlags.ts` ไม่ใช่การอ่าน `process.env.REQUIRE_API_KEY` โดยตรง สิ่งนี้สำคัญสำหรับอินสแตนซ์ที่ปรับใช้: การสลับ `REQUIRE_API_KEY` ในแดชบอร์ด → Feature Flags จะจัดเก็บการแทนที่ DB และส่งผลทันที `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` และการตรวจสอบการตรวจสอบสิทธิ์ไคลเอ็นต์-API อื่นๆ ที่ใช้ตัวช่วยนี้ร่วมกัน หากไม่สามารถอ่านที่เก็บค่าสถานะคุณลักษณะได้ ไคลเอ็นต์ API auth จะปิดไม่สำเร็จและต้องใช้คีย์

## การเปลี่ยนแปลงที่ส่งผลกระทบ — v3.8.0

เอนด์พอยต์ `/api/v1/agents/tasks/*` และ `/api/resilience/model-cooldowns` **ตอนนี้ต้องมีการรับรองความถูกต้องของการจัดการ** (คอมมิต `588a0333`) ไคลเอ็นต์ที่เคยส่งคีย์ API ปกติโดยไม่มีสโคป `manage` จะได้รับ `403` การย้ายข้อมูล: ออกสโคป `manage` ให้กับคีย์ในแดชบอร์ด API Keys หรือใช้เซสชันแดชบอร์ดที่เข้าสู่ระบบแล้ว

## การเปลี่ยนแปลงพฤติกรรม — v3.8.2

`/api/mcp/*` (เซิร์ฟเวอร์ MCP ระยะไกล) ยังคงเป็น LOCAL_ONLY โดยค่าเริ่มต้น แต่ตอนนี้ยอมรับคำขอที่ไม่ใช่ loopback เมื่อส่วนหัว `Authorization: Bearer <api-key>` มีสโคป `manage` ส่วนที่แยกออกมาถูกจำกัดอย่างชัดเจนต่อเส้นทางผ่าน `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` ใน `src/server/authz/routeGuard.ts`; ส่วนนำหน้า LOCAL_ONLY ที่เป็นพี่น้องกัน `/api/cli-tools/runtime/*` ไม่สามารถข้ามได้โดยเจตนาเนื่องจากสามารถสร้างกระบวนการย่อยแบบสุ่มได้ คำขอที่ไม่ระบุชื่อไปยัง `/api/mcp/*` จากที่ไม่ใช่ loopback ยังคงส่งคืน `403 LOCAL_ONLY` — ค่าเริ่มต้นสำหรับเส้นทาง LOCAL_ONLY ใหม่ใดๆ ยังคงเป็น strict-loopback ดู [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out)

## การทดสอบ

- การทดสอบหน่วย: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`
- รายการที่อนุญาตสาธารณะ: `tests/unit/public-api-routes.test.ts`
- เรียกใช้แบบเน้น: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`

## การดีบัก

ไปป์ไลน์จะประทับคำตอบด้วย:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

สำหรับคำขอที่ได้รับการตรวจสอบสิทธิ์ ส่วนหัวคำขออัปสตรีม (ฝั่งตัวจัดการ) ยังรวมถึง:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

ใช้ `assertAuth(req, expectedClass)` ภายในตัวจัดการ — มันจะส่ง `AuthzAssertionError` พร้อมรหัส `AUTHZ_NOT_INITIALIZED` หากมิดเดิลแวร์ถูกข้าม (มีประโยชน์สำหรับการตรวจจับการถดถอยของการกำหนดค่าในการทดสอบ)

## ดูเพิ่มเติม

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ตัวทำเครื่องหมายการรับรองความถูกต้องต่อปลายทาง
- [COMPLIANCE.md](../security/COMPLIANCE.md) — บันทึกการตรวจสอบสำหรับเหตุการณ์การรับรองความถูกต้อง
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — สามเนมสเปซขอบเขตและแคตตาล็อกขอบเขตเครื่องมือ MCP
- แหล่งที่มา: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
