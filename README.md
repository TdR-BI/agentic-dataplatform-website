# Agentic Dataplatform – website

Een website die het Agentic Dataplatform uitlegt aan managers, domeinexperts en collega's zonder technische achtergrond: een hoofdpagina (one-pager) plus vijf artikelpagina's.

Alles is statische HTML, CSS en JavaScript, zonder build-stap en zonder afhankelijkheden. Het lettertype Inter staat in de repo zelf (`assets/fonts/`), dus er gaan geen verzoeken naar Google.

| Bestand of map | Wat |
|---|---|
| `index.html` | Hoofdpagina, met eigen opmaak en interactie (kostenkeuze, chatdemo) erin |
| `*.html` (vijf) | Artikelpagina's, één per zoekwoord |
| `assets/basis.css`, `assets/menu.js` | Gedeeld door alle pagina's: kleurenpalet (CSS-variabelen), lettertype, menu (met mobiel menu en uitklapmenu Artikelen), skiplink |
| `assets/artikel.css` | Opmaak van de artikelpagina's |
| `assets/og/` | Share-afbeeldingen (1200×630) per pagina |
| `assets/favicon.svg`, `assets/apple-touch-icon.png` | Pictogrammen |
| `404.html` | Foutpagina; GitHub Pages en `server.js` tonen hem bij elk onbekend adres |
| `VERBETERPLAN-WEBSITE.md` | Verbeterplan met status per punt |

## Lokaal starten vanuit VS Code

Je hebt alleen [Node.js](https://nodejs.org) nodig; er worden geen pakketten geïnstalleerd.

1. Clone de repository in VS Code (**Ctrl+Shift+P → Git: Clone**) en open de map.
2. Druk op **F5** (of kies *Run and Debug → Website starten*).
3. De site opent in je browser op `http://localhost:3000`. Stoppen doe je met **Shift+F5**.

Liever via de terminal:

```powershell
npm start
```

Je kunt `index.html` ook dubbelklikken, maar dan kan het lettertype in sommige browsers ontbreken. Gebruik bij voorkeur `npm start`.

## Inhoud

| Sectie | Wat staat erin |
|---|---|
| Overzicht | Hero met productbeeld (fundament + brons, zilver, goud) en vier kerncijfers |
| Wat het je oplevert | Drie blokken |
| Wat je daarvoor krijgt | Voor wie, hoe snel, welke bronnen, en de tabel "Nu" tegenover "Na de overstap" |
| Demo | Chatdemo met de Verkenner op New Yorkse taxidata |
| Zo werken we samen | Procesbalk met zes stappen |
| Rolspelers | De mens, de Bouwer en de Verkenner, plus vier stappen |
| Vertrouwen | Zes uitgangspunten |
| Wat kost het? | Keuzeknop Klein, Middelgroot of Groot met kosten per post |
| Van jou | Eigendom, zelf verder bouwen, hulp |
| Highlights | Carrousel met vijf kaarten, elk naar een artikel |
| Vragen | Vijf inklapbare vragen, één per zoekwoord |
| Lees verder | Vijf kaarten naar de artikelen |
| Waarom nu? | Afsluiting |

De details (inrichting, kosten, medallion-lagen) staan op de artikelpagina's.

## Extra pagina's (één per zoekwoord)

| Bestand | Zoekwoord |
|---|---|
| `microsoft-fabric-inrichten.html` | Microsoft Fabric inrichten |
| `fabric-data-agent.html` | Fabric data agent |
| `medallion-architectuur.html` | Medallion-architectuur |
| `microsoft-fabric-kosten-besparen.html` | Microsoft Fabric kosten besparen |
| `ai-data-engineering.html` | AI data engineering / dataplatform bouwen met AI-agents |

De gedeelde opmaak staat in `assets/artikel.css`. De keuze van de zoekwoorden staat in `SEO-ZOEKWOORDEN.md`. Pas je een pagina aan, zet dan de datum bij die pagina in `sitemap.xml` (`lastmod`) op de dag van de wijziging. De prijzen op de kostenpagina zijn een momentopname; werk ze af en toe bij. Voeg je een pagina toe, zet hem dan ook in `sitemap.xml`, in het uitklapmenu Artikelen en de footer van alle pagina's, in het blok "Lees verder" op `index.html`, en maak een share-afbeelding in `assets/og/`.

## Let op: voorbeeldinhoud

- **Kosten:** de bedragen staan in het object `KOSTEN` onderin `index.html`. Pas je een bedrag aan, werk dan ook de totalen per maand en per jaar in dat object bij, en de datum in de kleine lettertjes.
- **Chatdemo:** de antwoorden en cijfers zijn voorbeelden, geen echte uitkomsten. Ze staan in de array `Q` onderin `index.html`.

## Online zetten met GitHub Pages

1. Push deze repository naar GitHub.
2. Ga naar **Settings → Pages**.
3. Kies bij *Source* de branch `main` en de map `/ (root)`, en klik op **Save**.
4. Na een minuut staat de site op `https://<jouw-gebruikersnaam>.github.io/<repo-naam>/`.

Met Azure Static Web Apps of een andere statische host werkt het op dezelfde manier: zet de hele map online.
