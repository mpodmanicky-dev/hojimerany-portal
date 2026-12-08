# SEO, AEO (Agentic Search) & Long-Tail Blueprint — Hojímerany.sk

Interný pracovný dokument pre tím a budúcich odborných garantov (lekár / farmaceut).
**Žiadny z nižšie uvedených článkov nie je publikovaný na webe** — slúži ako štruktúrované zadanie, aby odborník napísal/recenzoval texty priamo do pripravenej infraštruktúry (`AeoAnswerCard`, `lib/seo.ts`, `JsonLd`, Storybook).

---

## 1. Čo je už technicky nasadené v kóde

- **Entity Graph & Schema.org (`lib/seo.ts`):**
  - `MedicalOrganization` + `WebSite` globálne v `app/layout.tsx` (napojenie na distribútora `LERAM Pharmaceuticals SK s. r. o.`, farmakovigilanciu a `sk-SK` jazyk).
  - `MedicalWebPage` opravený o `datePublished`, `dateModified`, `lastReviewed`, `reviewedBy`, `mentions` (`MedicalDevice`) a `speakable`.
  - `BreadcrumbList` pridaný na `/produkty`, `/hojenie`, `/sprievodca`.
  - `Product` + `MedicalDevice` multi-type schema pre všetky produkty.
  - `generateItemListSchema()` pripravené pre budúci článkový hub.
- **Agentic Search / AI Crawlers:**
  - `app/robots.ts`: explicitné `Allow: /` a `/llms.txt` pre `Google-Extended`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`.
  - `public/llms.txt`: štruktúrovaná mapa verejných stránok a schválených ŠÚKL/ADC/CE entít.
- **Metadata & Social:** `metadataBase`, `openGraph`, `twitter`, `googleBot` max-snippet/max-image-preview v `app/layout.tsx`.
- **Pripravený AEO UI komponent (v Storybooku):** `components/seo/AeoAnswerCard.tsx` — Answer-First (BLUF) box (`data-speakable="true"`) + sémantická porovnávacia HTML tabuľka.

---

## 2. Kľúčové zistenia Google AI Search / Agentic Search štúdií (2025–2026)

1. **Query Fan-Out (AI Mode / AI Overviews):** Jeden dopyt pacienta AI rozbije na 4–8 pod-dopytov (postup, kontraindikácie, porovnanie prípravkov, bezpečnosť u detí/diabetikov, cena/dostupnosť). Stránky musia odpovedať na celý klaster na dedikovanej URL.
2. **Citácie > pozícia #1:** Pri AI Overviews klesá CTR top organického odkazu o 34–58 %, ale citované zdroje získavajú vysoko konverzný traffic. AI prednostne cituje:
   - **45–65 slovný Answer-First blok** priamo pod `H1`,
   - **štruktúrované HTML `<table>` porovnania**,
   - **tvrdé regulované entity** (ŠÚKL kód, ADC kód, CE certifikácia, ISO/EN normy, kontraindikácie z SPC/PIL),
   - **YMYL E-E-A-T signály** (meno a špecializácia recenzujúceho lekára, `dateModified` / `lastReviewed`, viditeľné Red Flags).
3. **Žiadne nepodpísané AI medicínske články:** V segmente YMYL (zdravie/lieky) publikovať až po odbornej revízii lekárom/farmaceutom a s jeho menom v `reviewedBy` (`Person` schema + viditeľný podpis na stránke).

---

## 3. Navrhované Long-Tail klastry pre odbornú redakciu (budúce `/hojenie/[slug]`)

Každý klaster = 1 samostatná URL (nahradí doterajšie `#` kotvy), 1 hlavný search intent, 0 kanibalizácie:

| Navrhovaný slug | Primárny long-tail zámer | Query Fan-Out pod-otázky (pre lekára/redakciu) | Odporúčaná HTML tabuľka |
|---|---|---|---|
| `/hojenie/popaleniny-domaca-liecba` | ako ošetriť popáleninu doma bez jaziev | chladenie 15–20 °C vs. ľad; pľuzgier prepichnúť alebo nie; maslo/olej mýtus; L-Mesitran u detí | Porovnanie: klinický protokol vs. maslo vs. ľad vs. suchá gáza |
| `/hojenie/odreniny-cestne-popaleniny` | ako vyčistiť odreninu bez pálenia a chrasty | štrk v rane; praskajúca chrasta na kolene; mokvajúca odrenina; odlepenie prischutej gázy | Vlhké hojenie odreniny vs. sušenie na vzduchu + lieh |
| `/hojenie/pooperacne-rany-jazvy` | starostlivosť o pooperačnú jazvu po stehoch | kedy natierať jazvu po operácii / cisárskom reze; prevencia keloidov; tlaková masáž; SPF 50+ | Časová os hojenia: so stehmi -> po stehoch -> remodelácia -> UV |
| `/hojenie/chronicke-rany-dekubity` | liečba dekubitov a bércových vredov biofilm | žltý fibrín vs. hnis; eliminácia zápachu; 15-min obklad HClO; Soft vs. Ointment; polohovanie | Výber krytia podľa spodiny rany (fibrín / infekcia / granulácia) |
| `/hojenie/diabeticka-noha-starostlivost` | ošetrenie rany u diabetika doma | vplyv lokálneho medu na glykémiu; bezpečná dezinfekcia; kedy urgentne do podiatrickej ambulancie | Bezpečná vs. riziková starostlivosť pri syndróme diabetickej nohy |
| `/hojenie/hnisajuca-infikovana-rana` | čo na hnisajúcu zapálenú ranu | lokálna infekcia vs. sepsa; PVP jód (Aqvidine) kontraindikácie (štítna žľaza, striebro); kedy ATB | Lokálna záťaž vs. systémová infekcia (kedy okamžite lekár) |
| `/hojenie/dezinfekcia-rany-u-deti-bez-palenia` | dezinfekcia rán pre deti ktorá nepáli | prečo nie peroxid vodíka a alkohol; kyselina chlórna HClO (ISO 10993-5); domáca lekárnička | HClO (Aqvitox-D) vs. peroxid 3 % vs. lieh vs. jódová tinktúra |
| `/hojenie/vlhke-vs-suche-hojenie-ran` | vlhké hojenie rán výhody oproti suchému | má rana dýchať na vzduchu; Winterov efekt; domáci vs. gama-sterilizovaný med; kedy NEPOUŽIŤ (suchá nekróza) | Vlhké hojenie vs. suchá chrasta (rýchlosť, bolesť, jazva, výnimky) |

---

## 4. Checklist pred publikáciou prvého odborného článku

- [ ] Text napísaný alebo schválený odborníkom (MUDr. / PharmDr. / sestra špecialistka na chronické rany).
- [ ] Overený súlad tvrdení s aktuálnym SPC / PIL a Zákonom č. 362/2011 Z. z. + č. 147/2001 Z. z.
- [ ] Pridané meno a kvalifikácia recenzenta do viditeľnej hlavičky aj do `MedicalWebPage.reviewedBy` (`@type: "Person"`).
- [ ] Použitý `AeoAnswerCard` (45–65 slovný priamy záver + porovnávacia tabuľka) + `FAQPage` + `HowTo` + `BreadcrumbList`.
- [ ] Pridaná URL do `app/sitemap.ts` a `public/llms.txt`.

---

## 5. Technický backlog z auditu (mimo rozsah tejto úpravy)

- **GDPR Consent Mode v `app/layout.tsx`:** GA4 (`G-7ED1ZSJ51X`) a Microsoft Clarity (`zc35unbsyv`) sa momentálne načítavajú hneď po načítaní stránky ešte pred kliknutím v `CookieBanner.tsx` -> odporúčané pridať `gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied' })` a načítať Clarity až po súhlase.
- **Pre-existujúce ESLint chyby (3):** `components/ui/CookieBanner.tsx` (lines 18, 20) a `components/ui/Header.tsx` (line 38) — React 19 `react-hooks/set-state-in-effect` a deklarácia `updateGtagConsent` pred `useEffect`.
