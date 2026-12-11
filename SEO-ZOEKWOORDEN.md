# Zoekwoorden en concurrentie

Onderzoek van 11 december 2026, voor de Nederlandse markt.

## Werkwijze

- **Zoekinteresse:** Google Trends, Nederland, afgelopen 12 maanden. Scores zijn relatief, omgerekend naar Power BI = 100. Trends geeft geen absolute aantallen; termen met weinig zoekverkeer staan op 0.
- **Concurrentie:** de top 10 van Bing (markt NL) per zoekwoord. Hoe meer plekken bezet zijn door Microsoft, grote leveranciers en grote consultancies, hoe moeilijker. Google kan iets anders rangschikken, maar de grote spelers zijn meestal dezelfde.

## Belangrijkste les

Nederlandse bedrijven zoeken op Engelse termen. "Dataplatform", "data strategie", "dashboard maken" en "power bi consultant" hebben in Trends vrijwel geen volume.

## Zoekinteresse (Power BI = 100)

| Zoekterm | Score |
|---|---|
| ai agent | ~140 |
| power bi | 100 |
| databricks | ~63 |
| data platform | ~57 (veel ruis) |
| data engineer | ~40 (vooral werkzoekenden) |
| data governance | ~31 |
| business intelligence | ~29 |
| microsoft fabric | ~14 |
| data warehouse | ~14 |
| data analist | ~12 |
| data analyse | ~9 |
| datagedreven | ~2 |

Sterkst stijgend: power bi mcp (+850% tot +1.100%), data governance frameworks (+450%), data warehouse design (+200%), microsoft fabric pricing (+150%), fabric iq (+120%), microsoft fabric capacity (+80%).

## Concurrentie per zoekwoord

| Zoekwoord | Wie staat er nu in de top 10 | Kans |
|---|---|---|
| microsoft fabric | 9 van 10 Microsoft | Zeer klein |
| microsoft fabric capacity | 7 van 10 Microsoft | Klein |
| microsoft fabric pricing | 6 Microsoft, daarna kleine NL-partijen | Klein, onderste plekken haalbaar |
| ai agent data platform | Oracle, Domo, Dataiku, Airbyte | Klein |
| power bi mcp server | Microsoft, GitHub, kleine blogs | Gemiddeld |
| microsoft fabric inrichten | Microsoft, dba.nl, kimura.nl, officebox.nl, advantive.nl | Gemiddeld tot goed |
| microsoft fabric implementatie | Maar 7 resultaten: Microsoft en NL-consultancies | Gemiddeld tot goed |
| data governance framework | Weinig resultaten: dataversity.net, implementator.nl | Gemiddeld |
| medallion architectuur | Databricks, Microsoft, daarna veel kleine NL-sites | Goed |
| fabric data agent (teams, copilot) | Microsoft, daarna kleine blogs | Goed |
| microsoft fabric kosten besparen / pauzeren | Vooral kleine NL-blogs | Goed |
| dataplatform bouwen met ai agents | Maar 2 resultaten | Zeer goed, weinig volume |
| ai data engineering agent | Maar 3 resultaten | Zeer goed, weinig volume |

## Gekozen zoekwoorden

**Hoofdzoekwoorden (in titel, beschrijving en koppen):**
1. Microsoft Fabric inrichten
2. Fabric data agent
3. Medallion-architectuur (brons, zilver, goud)
4. AI-agents / AI data engineering

**Ondersteunend (in tekst en veelgestelde vragen):**
- Microsoft Fabric kosten besparen / automatisch pauzeren
- Dataplatform bouwen met AI-agents
- Data governance, veiligheid

**Niet als hoofddoel:** microsoft fabric, power bi, ai agent, databricks, fabric pricing, fabric capacity. Daar staan Microsoft en grote leveranciers bovenaan.

## Wat er in de site is aangepast

- Titel: "Microsoft Fabric inrichten met AI-agents | Agentic Dataplatform"
- Meta description, canonical-URL, Open Graph-tags
- Hoofdzoekwoord "Microsoft Fabric inrichten met AI-agents" boven de H1 van de homepage
- Gestructureerde data (JSON-LD): WebSite, Organization, WebPage en FAQPage op de homepage; Article, FAQPage en BreadcrumbList op de artikelen (inrichten ook HowTo). Let op: Google toont FAQ- en HowTo-rich results sinds 2023 niet meer voor gewone bedrijfssites; de waarde zit in de zichtbare tekst.
- Zoekwoorden in de koppen van inrichting, bouwen en ontsluiting
- Compacte sectie Veelgestelde vragen op de homepage (inklapbaar), één vraag per zoekwoord met link naar het artikel
- Blok "Lees verder" en menu-item "Artikelen" op elke pagina, zodat alle artikelen in één klik bereikbaar zijn
- Share-afbeelding per pagina (`og:image`), favicon
- De vertrouwenspunten staan nu direct in de HTML in plaats van via JavaScript
- `sitemap.xml` en `robots.txt`

## Volgende stappen

1. Meld de site aan bij Google Search Console en Bing Webmaster Tools en dien `sitemap.xml` in.
2. Controleer na 4 tot 8 weken in Search Console op welke zoektermen de site echt verschijnt.
3. ~~Schrijf per hoofdzoekwoord een eigen, uitgebreide pagina.~~ Gedaan: vijf pagina's (zie README), elk met eigen titel, beschrijving, FAQ en gestructureerde data. Breid ze uit met eigen ervaringen en echte cijfers zodra de demo draait.
4. Check absolute zoekvolumes in Google Keyword Planner (gratis met een Google Ads-account, zonder advertenties te kopen).
5. Bij een eigen domein: pas de URL aan in alle HTML-pagina's (canonical, og:url, og:image, JSON-LD), `sitemap.xml` en `robots.txt`, en voeg een `CNAME`-bestand toe.
6. Zie `VERBETERPLAN-WEBSITE.md` voor de openstaande punten (P3).
