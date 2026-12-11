# Agentic Dataplatform – website

Een one-page website die het Agentic Dataplatform uitlegt aan managers, domeinexperts en collega's zonder technische achtergrond.

De website bestaat uit één bestand, `index.html`, met alle opmaak, illustraties en interactie erin. Er is geen build-stap en er zijn geen afhankelijkheden nodig. Alleen het lettertype Inter wordt geladen via Google Fonts; zonder internet valt de pagina terug op het systeemlettertype.

## Lokaal starten vanuit VS Code

Je hebt alleen [Node.js](https://nodejs.org) nodig; er worden geen pakketten geïnstalleerd.

1. Clone de repository in VS Code (**Ctrl+Shift+P → Git: Clone**) en open de map.
2. Druk op **F5** (of kies *Run and Debug → Website starten*).
3. De site opent in je browser op `http://localhost:3000`. Stoppen doe je met **Shift+F5**.

Liever via de terminal:

```powershell
npm start
```

Je kunt `index.html` ook gewoon dubbelklikken om hem in een browser te openen.

## Inhoud

| Sectie | Wat staat erin |
|---|---|
| Overzicht | Hero met productbeeld (fundament + brons, zilver, goud) en kerncijfers |
| Highlights | Carrousel met vijf kaarten |
| Inrichting | Klikbare wizard van 9 stappen met "Uitrollen", architectuurplaat en tegels over netwerk, toegang, geheimen, kosten en pauzeschema |
| Bouwen | De drie rolspelers, de vier stappen en de lagen brons, zilver en goud |
| Ontsluiting | Chatdemo met de Verkenner op New Yorkse taxidata |
| Vertrouwen | Zes uitgangspunten |
| Roadmap | Fase 0 t/m 4 en een inklapbaar blok "Voor techneuten" |

## Extra pagina's (één per zoekwoord)

| Bestand | Zoekwoord |
|---|---|
| `microsoft-fabric-inrichten.html` | Microsoft Fabric inrichten |
| `fabric-data-agent.html` | Fabric data agent |
| `medallion-architectuur.html` | Medallion-architectuur |
| `microsoft-fabric-kosten-besparen.html` | Microsoft Fabric kosten besparen |
| `ai-data-engineering.html` | AI data engineering / dataplatform bouwen met AI-agents |

De gedeelde opmaak staat in `assets/artikel.css`. De keuze van de zoekwoorden staat in `SEO-ZOEKWOORDEN.md`. Voeg je een pagina toe, zet hem dan ook in `sitemap.xml`, in het menu en de footer van de andere pagina's en voeg op `index.html` een "Meer over ›"-link toe in de sectie waar het onderwerp past.

## Let op: voorbeeldinhoud

- **Wizard:** de namen van de 9 stappen en de ingevulde waarden (zoals maandbudget en pauzeschema) zijn ter illustratie. Vervang ze door de echte stappen in de array `W` onderin `index.html`.
- **Chatdemo:** de antwoorden en cijfers zijn voorbeelden, geen echte uitkomsten. Ze staan in de array `Q` onderin `index.html`.

## Online zetten met GitHub Pages

1. Push deze repository naar GitHub.
2. Ga naar **Settings → Pages**.
3. Kies bij *Source* de branch `main` en de map `/ (root)`, en klik op **Save**.
4. Na een minuut staat de site op `https://<jouw-gebruikersnaam>.github.io/<repo-naam>/`.

Met Azure Static Web Apps of een andere statische host werkt het op dezelfde manier: `index.html` is het enige bestand dat nodig is.
