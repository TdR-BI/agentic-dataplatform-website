# Verbeterplan website Agentic Dataplatform

Technische review van de repo `TdR-BI/agentic-dataplatform-website` (commit `97cdb3f`, 11 december 2026), inclusief een test in Chrome op desktop (1440px) en mobiel (390px).

Status per punt staat in de tabel. P1, P2 en het deel van P3 dat zonder extra input kan, zijn uitgevoerd. Wat nog open staat, vraagt een besluit, een account of eigen materiaal van de eigenaar.

## Prioriteitenoverzicht

| # | Onderwerp | Prio | Status |
|---|---|---|---|
| 1 | Echte vervolgstap en "Lees verder" naar de artikelen | P1 | Gedaan |
| 2 | Bug: dubbele interval bij "Uitrollen" | P1 | Gedaan |
| 3 | `claude:search`-metatag verwijderen | P1 | Gedaan |
| 4 | Social share-afbeelding, favicon, theme-color | P1 | Gedaan |
| 5 | Mobiel menu en menubalk op één regel | P1 | Gedaan |
| 6 | Structured data: WebSite, Organization, afbeelding | P2 | Gedaan |
| 7 | Homepage: zoekwoord in H1-zone, korte FAQ terug | P2 | Gedaan |
| 8 | Toegankelijkheid: `<main>`, skiplink, focus, contrast, aria-live | P2 | Gedaan |
| 9 | Wizard: start bij stap 1, knopvolgorde mobiel | P2 | Gedaan |
| 10 | Geloofwaardigheid van claims en cijfers | P2 | Deels: cijfers staan als doel; bewijs (video, voorbeeldrapport) en echte demo-uitkomsten volgen zodra de demo draait |
| 11 | Google Fonts zelf hosten | P2 | Gedaan |
| 12 | Artikelen verdiepen met echte beelden en cijfers | P3 | Deels: prijstabel Fabric-capaciteiten (West-Europa, met bron en datum) en rekenvoorbeeld op de kostenpagina. Open: echte schermafbeeldingen, eigen praktijkervaring, Engelstalige versies |
| 13 | Gedeelde CSS en opruimen dode code | P3 | Gedaan: gedeelde basis in `assets/basis.css`, ongebruikte CSS weg, hero-stapel als vaste SVG |
| 14 | 404-pagina, eigen domein, analytics, Search Console | P3 | Deels: `404.html` gedaan. Open: eigen domein, analytics en Search Console (vragen een keuze of account) |
| 15 | Kleinere punten (carrousel, server.js, docs) | P3 | Gedaan: voortgangsbalk onder de carrousel, strengere padcontrole en 404 in `server.js`, docs bijgewerkt |

## P1

1. **Vervolgstap.** Sectie "Lees verder" met vijf artikelkaarten vóór de afsluiting; afsluitknoppen "Lees hoe je Fabric inricht" en "Probeer de demo". Geen contactgegevens of Over-sectie.
2. **Wizardbug.** `clearInterval(dt)` aan het begin van `deploy()`, knop `#wgo` uitgeschakeld tijdens het uitrollen, guard in `tick()`.
3. **Opruimen.** `claude:search`-metatag, ontwerpcommentaar en ongebruikte `data-theme`-regels weg.
4. **Delen.** Share-afbeelding 1200×630 per pagina in `assets/og/`, `og:image*`, `twitter:card=summary_large_image`, favicon (SVG), apple-touch-icon, `theme-color`, `image` in de Article-JSON-LD.
5. **Menu.** Eén menu op alle pagina's: op desktop drie sectielinks plus een uitklapmenu "Artikelen"; op mobiel één regel met een menuknop die een paneel opent (sluit met Escape of bij klik op een link). Merknaam is overal een link.

## P2

6. **Structured data.** `WebSite`- en `Organization`-node met vaste `@id`; artikelen verwijzen via `publisher` naar die organisatie en hebben `image`. FAQ- en HowTo-markup blijft, maar levert sinds 2023 geen uitgebreide zoekresultaten meer op.
7. **Zoekwoord en FAQ.** Eyebrow boven de H1: "Microsoft Fabric inrichten met AI-agents". Compacte FAQ (5 vragen, `<details>`) met links naar alle artikelen en bijpassende `FAQPage`.
8. **Toegankelijkheid.** `<main id="main">`, skiplink, focus blijft in de wizard, beter contrast, `aria-live` alleen op het chatgesprek, grotere klikdoelen in de footer, carrouselknoppen uitgeschakeld aan begin en eind.
9. **Wizard.** Start bij stap 1; op mobiel Vorige links en Volgende rechts, naast elkaar.
10. **Claims.** Tijdscijfers op de homepage en de artikelen als doel benoemd, het kostencijfer als voorbeeld.
11. **Lettertype.** Inter (variabel, latin) zelf gehost in `assets/fonts/`, met preload; geen verzoeken meer naar Google.

## P3 (nog open)

12. Echte schermafbeeldingen (Fabric-werkruimtes, wizard, data agent in Teams) als WebP met `alt`, `width`/`height` en `loading="lazy"`; per artikel een stuk eigen praktijkervaring; eventueel Engelstalige versies met `hreflang`. De prijstabel moet je periodiek bijwerken (bron: Azure Retail Prices API).
14. Eigen domein (+ `CNAME`, alle URL's aanpassen), cookieloze analytics (bijvoorbeeld GoatCounter of Plausible), Search Console en Bing Webmaster Tools.
15. `lastmod` in `sitemap.xml` per pagina bijwerken wanneer die pagina verandert.

## Later (bewust niet in deze ronde)

- Afzender en contact: Over-sectie, contactmogelijkheid, "Contact" in menu en footer.
- Auteur bij artikelen: naam en datum, plus `Person` in de gestructureerde data (E-E-A-T).

## Controle na afloop

1. `npm start`, site op 1440 px en 390 px: geen horizontale scroll, menu werkt.
2. Console op alle zes pagina's: geen fouten, geen 404's.
3. Wizard met alleen het toetsenbord; drie keer snel op "Uitrollen" zonder fouten.
4. Lighthouse (mobiel) per pagina.
5. JSON-LD valideren via validator.schema.org.
6. `grep -rn "claude:search\|fonts.googleapis" .` geeft niets.
