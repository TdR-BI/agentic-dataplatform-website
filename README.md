# Done Smart – website

Een website die het dataplatform van Done Smart uitlegt aan managers, domeinexperts en collega's zonder technische achtergrond: een hoofdpagina (one-pager) plus vier oplossingspagina's, acht artikelpagina's, een pagina over de proefmaand, een pagina over Done Smart en een privacyverklaring.

Alles is statische HTML, CSS en JavaScript, zonder build-stap en zonder afhankelijkheden. Het lettertype Inter staat in de repo zelf (`assets/fonts/`), dus er gaan geen verzoeken naar Google.

| Bestand of map | Wat |
|---|---|
| `index.html` | Hoofdpagina, met eigen opmaak en interactie (film in de hero, demo van de Verkenner, lagen, kostenkeuze) erin |
| `*.html` (acht) | Artikelpagina's, één per onderwerp |
| `marge-verhogen.html`, `productiviteit-verhogen.html`, `orderpicken-efficienter.html`, `datateam-zonder-personeel.html` | Oplossingspagina's, bereikbaar via het menu Oplossingen; de eerste drie tonen één voorbeeld uit de demo |
| `proefmaand.html` | Informatie over de proefmaand en het aanvraagformulier. Het formulier stuurt de aanvraag naar het script `aanvraag.php` op de eigen webhosting (`FORM_ENDPOINT`, onderaan de pagina). Dat script mailt de aanvraag door, accepteert alleen aanvragen vanaf `donesmart.nl` en het GitHub Pages-adres en staat niet in deze repository |
| JSON-LD in `index.html` | Gegevens over Done Smart voor zoekmachines. Zet de URL van de LinkedIn-bedrijfspagina in `sameAs` zodra die er is |
| `over-done-smart.html` | Wat Done Smart doet, voor wie en met welke uitgangspunten; bereikbaar via de footer en de werkwijze op de hoofdpagina |
| `privacy.html` | Privacyverklaring; bereikbaar via de footer en het aanvraagformulier. Pas deze pagina aan als het formulier of de verwerking verandert |
| `assets/basis.css`, `assets/menu.js` | Gedeeld door alle pagina's: kleurenpalet (CSS-variabelen), lettertype, menu (met mobiel menu en uitklapmenu Artikelen), skiplink |
| `assets/verkenner.js`, `assets/verkenner.css` | De demo met de Verkenner: voorbeelden, vragen en antwoorden. `<div class="vk-demo"></div>` toont alle voorbeelden; met `data-scenario="dagelijkse-sturing"`, `"productiviteit"` of `"order-picken"` alleen dat ene voorbeeld |
| `assets/artikel.css` | Opmaak van de artikelpagina's |
| `assets/og/` | Share-afbeeldingen (1200×630) per pagina |
| `assets/favicon.svg`, `assets/apple-touch-icon.png` | Pictogrammen |
| `404.html` | Foutpagina; GitHub Pages en `server.js` tonen hem bij elk onbekend adres |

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
| Overzicht | Hero met een doorlopend gesprek met de Verkenner (film met vijf vragen) en vijf kerncijfers |
| Wat het oplevert | Vier blokken, de tabel "Huidige situatie" tegenover "Met het platform" en een link naar het artikel over het verschil |
| Wat je krijgt | Korte inleiding en een carrousel met zes kaarten |
| Zo wordt je data opgebouwd | De lagen goud, zilver, brons en fundament; de uitleg opent tijdens het scrollen |
| Onze werkwijze | Procesbalk met zeven stappen; Proefmaand en Beheer zijn optioneel |
| Eigendom en beheer | Eigendom, zelfstandig uitbreiden, ondersteuning |
| De Verkenner in de praktijk | Demo met drie voorbeelden als tabbladen, met eronder het blok over de proefmaand |
| Veiligheid en zeggenschap | Zes uitgangspunten |
| Kosten | Keuzeknop Klein, Middelgroot of Groot, het totaal en een uitklapblok met de opbouw |
| Vragen | Acht inklapbare vragen: de proefmaand, bronnen en één per zoekwoord |
| Verdiepende artikelen | Acht kaarten naar de artikelen |
| Waarom nu | Afsluiting |

De details (inrichting, kosten, medallion-lagen) staan op de artikelpagina's.

## Extra pagina's (één per zoekwoord)

| Bestand | Zoekwoord |
|---|---|
| `microsoft-fabric-inrichten.html` | Microsoft Fabric inrichten |
| `fabric-data-agent.html` | Fabric data agent |
| `medallion-architectuur.html` | Medallion-architectuur |
| `microsoft-fabric-kosten-besparen.html` | Microsoft Fabric kosten besparen |
| `ai-data-engineering.html` | AI data engineering / dataplatform bouwen met AI-agents |
| `verschil-standaard-implementatie.html` | Fabric-implementatie: standaard of met AI-agents |
| `van-wens-tot-antwoord.html` | Van wens tot antwoord: nieuwe data in zes stappen |

De gedeelde opmaak staat in `assets/artikel.css`. De keuze van de zoekwoorden en het verbeterplan staan in een aparte privé-repo. Pas je een pagina aan, zet dan de datum bij die pagina in `sitemap.xml` (`lastmod`) op de dag van de wijziging. De prijzen op de kostenpagina zijn een momentopname; werk ze af en toe bij. Voeg je een pagina toe, zet hem dan ook in `sitemap.xml`, in het uitklapmenu Artikelen en de footer van alle pagina's, in het blok "Lees verder" op `index.html`, en maak een share-afbeelding in `assets/og/`.

## Schrijfstijl

Zakelijk en feitelijk, met "je". Koppen zijn beschrijvend en hebben geen punt aan het eind. Zinnen tellen maximaal circa 25 woorden, zonder spreektaal of beeldspraak. Introduceer bij het eerste gebruik op een pagina de Bouwer ("de AI-agent die je data klaarzet") en de Verkenner ("de AI-agent die je vragen beantwoordt").

## Let op: voorbeeldinhoud

- **Kosten:** de bedragen staan in het object `KOSTEN` onderin `index.html`. Pas je een bedrag aan, werk dan ook de totalen per maand en per jaar in dat object bij, en de datum in de kleine lettertjes.
- **Demo van de Verkenner:** het bedrijf, de antwoorden en de cijfers zijn fictief. Ze staan in de lijst `S` in het laatste script van `index.html`.

## Online zetten op donesmart.nl

De hoofdversie van de site staat op `https://donesmart.nl/`, op eigen webhosting. Alle canonieke adressen, de sitemap en de deelafbeeldingen verwijzen daarnaar. De versie op GitHub Pages blijft als kopie bestaan.

Een aanpassing op GitHub komt niet vanzelf op `donesmart.nl`. Upload daarvoor de gewijzigde `.html`-bestanden, `robots.txt`, `sitemap.xml` en de map `assets` naar de map `www` van de webhosting. `README.md`, `package.json`, `server.js` en `.vscode` horen daar niet bij.

## Online zetten met GitHub Pages

1. Push deze repository naar GitHub.
2. Ga naar **Settings → Pages**.
3. Kies bij *Source* de branch `main` en de map `/ (root)`, en klik op **Save**.
4. Na een minuut staat de site op `https://<jouw-gebruikersnaam>.github.io/<repo-naam>/`.

Met Azure Static Web Apps of een andere statische host werkt het op dezelfde manier: zet de hele map online.
