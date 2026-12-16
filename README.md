# Senaste GitHub-repot

En liten TypeScript-applikation som hämtar repositories från GitHub och visar vilket repository som senast uppdaterades.

Projektet är byggt med Vite, TypeScript och Netlify Functions. Det är också ett praktiskt exempel på hur man kan strukturera en applikation med **Ports and Adapters (Hexagonal Architecture)**.

## Funktioner

- Hämta publika repositories från ett GitHub-konto.
- Ange valfritt GitHub-användarnamn.
- Visa repositoryt med det senaste uppdateringsdatumet.
- Visa en laddningsindikator medan data hämtas.
- Hantera fel vid misslyckade API-anrop.
- Använda en serverfunktion för kommunikation med GitHub API.

## Tekniker

- TypeScript
- JavaScript
- HTML och CSS
- Vite
- GitHub REST API
- Netlify Functions
- Node.js

## Projektstruktur

```text
senaste-repot/
│
├── netlify/
│   ├── functions/
│   │   └── repos.ts
│   └── tsconfig.json
│
├── src/
│   ├── domain/
│   │   ├── repo.ts
│   │   └── ports.ts
│   │
│   ├── data/
│   │   ├── repos-fake.ts
│   │   ├── repos-github.ts
│   │   └── validate-repos.ts
│   │
│   ├── ui/
│   │   └── render.ts
│   │
│   ├── main.ts
│   └── style.css
│
├── netlify.toml
├── index.html
├── package.json
└── tsconfig.json
```

## Arkitektur

Projektet använder en uppdelning enligt Ports and Adapters.

### Domain

Innehåller applikationens centrala logik och typer.

- `repo.ts` – definierar ett repository och innehåller funktionen `latest()` som hittar det senast uppdaterade repositoryt.
- `ports.ts` – definierar interfacet `RepoSource`, som beskriver hur applikationen hämtar repositories.

### Data

Innehåller adaptrarna som hämtar och hanterar data.

- `repos-fake.ts` – en fake-adapter med testdata.
- `repos-github.ts` – hämtar repositories via Netlify-funktionen.
- `validate-repos.ts` – kontrollerar att data från API:et har rätt format.

### UI

- `render.ts` – ansvarar för att visa repositoryt i gränssnittet.

### Main

- `main.ts` – kopplar ihop applikationens olika delar och hanterar formuläret och användarinteraktioner.

### Netlify Functions

- `repos.ts` – fungerar som en serverfunktion som hämtar repositories från GitHub API och skickar tillbaka resultatet till frontend.

## Komma igång

### 1. Klona projektet

```bash
git clone https://github.com/CodeByJK/senaste-repot.git
```

### 2. Gå till projektmappen

```bash
cd senaste-repot
```

### 3. Installera beroenden

```bash
npm install
```

### 4. Starta utvecklingsservern

```bash
npx netlify dev
```

Applikationen öppnas lokalt på:

```text
http://localhost:8888
```

**Observera:** Använd `npx netlify dev` i stället för enbart `npm run dev`, eftersom projektet använder Netlify Functions.

## Hur data hämtas

Applikationen använder följande flöde:

```text
Användaren anger GitHub-användarnamn
              ↓
           Frontend
              ↓
       repos-github.ts
              ↓
       Netlify Function
              ↓
        GitHub REST API
              ↓
       Netlify Function
              ↓
        repos-github.ts
              ↓
         Domain logic
              ↓
       UI / render.ts
              ↓
       Resultatet visas
```

Frontend anropar Netlify-funktionen via:

```text
/.netlify/functions/repos?login=CodeByJK
```

Netlify-funktionen hämtar sedan användarens publika repositories från GitHub.

## Bygga projektet

För att bygga projektet kör du:

```bash
npm run build
```

Den färdiga applikationen skapas i mappen `dist`.

## Säkerhet

GitHub API-anropet går via en Netlify Function i stället för direkt från webbläsaren.

Projektet använder för närvarande GitHubs publika API utan autentisering. En framtida förbättring är att lägga till en GitHub-token som en skyddad miljövariabel på serversidan.

Hemliga API-nycklar och tokens ska aldrig exponeras i frontendkod eller laddas upp till GitHub.

## Syfte med projektet

Projektet är ett utbildningsprojekt inom Fullstackutveckling JavaScript på Chas Academy.

Syftet är att praktiskt förstå:

- TypeScript och typning.
- API-anrop och datahantering.
- Async/await och felhantering.
- Separation of concerns.
- Ports and Adapters.
- Domain, ports och adapters.
- Frontend- och backendkommunikation.
- Serverless functions.
- Säker hantering av API-nycklar.