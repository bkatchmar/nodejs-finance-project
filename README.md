# EarthBased Solutions Correlator

**Version:** 0.5.0 (last developer-reported npm output; current package version unverified) | **Status:** Chapter 9.1–9.4.8 implementation supplied; integration and mathematical verification pending | **Last updated:** December 8, 2026

A mobile-first, database-driven web application that translates the EarthBased/CAVenture Excel Correlator into a deterministic calculation engine, public dashboard, administrative workflow and constrained AI interface.

This README is also the canonical development handoff for subsequent developers and LLM sessions. The historical project snapshot in the appendix preserves client decisions and unresolved technical questions. Do not treat provisional data or proposed equations as independently validated facts.

## Current development status

Repository: https://github.com/bkatchmar/earthbased-correlator (private). Local development uses Windows, VS Code, Git and npm. Work proceeds in testable steps; explain new architecture and dependencies, then reuse established patterns in larger batches when the developer requests it. The developer is experienced with VS Code; skip elementary IDE instructions.

- [x] Git installed (2.56.1.windows.2 reported).
- [x] Empty private GitHub repository created and cloned on branch `main`.
- [x] Node.js project initialized; dependencies installed; npm reported zero vulnerabilities at installation time.
- [x] `.gitignore` created.
- [x] Express health endpoint tested successfully.
- [x] Vite, React and Bootstrap frontend tested successfully.
- [x] Frontend-to-backend integration implemented and verified in hosted preview.
- [x] Express configured to serve `dist/`; hosted production build verified. Local production-mode routing subsequently verified.
- [x] README added; Git identity configured; initial commit pushed to `main`.
- [x] GitHub connected to GoDaddy; application `earthbased-correlator` deployed successfully in preview (user verified both green frontend/backend alerts).
- [x] Managed MySQL attached; GoDaddy automatically injects database credentials.
- [x] Step 22: created `database/connection.js` using `mysql2/promise`.
- [x] Step 23: implemented `GET /api/health/database`, committed and deployed; user confirmed healthy response from hosted preview.
- [x] Steps 24–26: installed local MySQL Community Server 8.4.13 LTS and MySQL Workbench on Windows; root connection verified.
- [x] Steps 27–28: created local `earthbased_correlator` database (creation completed during troubleshooting) and restricted `earthbased_app` account; grants verified.
- [x] Steps 29–30: configured ignored local `.env`, native Node.js environment loading and shared connection module; resolved authentication and missing-database errors; local database endpoint returned healthy.
- [x] Step 31: hosted database health reverified after local/hosted connection changes (developer confirmed healthy).
- [ ] Standalone outbound HTTPS test deliberately deferred by developer decision; verify when integrating AI.
- [x] Chapter 1: singleton settings table and default record created locally and on GoDaddy; local `GET /api/settings` verified.
- [x] Chapter 1.5: settings migration and read-only API deployed; hosted `GET /api/settings` verified by developer.
- [x] Chapters 2.1–2.3: React Router installed, home preserved, `/settings` route and Express SPA fallback implemented; local routing verified.
- [x] Chapter 2.4: shared responsive Bootstrap navbar implemented and positively reviewed by developer.
- [x] Chapter 2.5: settings service, context provider and custom hook; initial network request verified.
- [x] Chapter 2.6: editable form, PUT route, frontend/backend validation and error propagation implemented in walkthrough; initial PUT tested via REST Client; provider scope bug corrected by developer.
- [x] Developer reported the deployed settings interface working well on December 3; individual final regression results were not separately recorded.
- [ ] Chapter 2.6.7: temporary write feature flag deliberately skipped; preview API access protection still requires verification.
- [x] Chapter 2.7: editable settings interface deployed and reported working; developer outlined next steps to Tara on December 3. Actual preview access protection and sharing details remain unverified.
- [x] December 4: preview failed to wake; renamed `dev` to `dev:client`, pulled changes in GoDaddy and successfully restarted preview.
- [ ] Recheck hosted homepage, settings, database health and subsequent wake from inactivity after startup fix.

- [x] Chapter 3.1: created mission schema and demo seed migration `002_create_missions.sql`; internal numeric primary key and editable unique mission code selected by developer.
- [x] Chapter 3.2: mission collection API, service, context, hook and `/missions` listing implemented; developer reports working locally.
- [x] Chapter 3.3: individual GET API and responsive mission profile with breadcrumb and Bootstrap cards implemented; developer reports liking the result.
- [ ] Finish field mapping and review detail organization with Tara; address stale cached records and effect dependencies.
- [x] Developer reports Chapter 3 pushed to GitHub and GoDaddy deployment attempted December 5.
- [ ] Import migration 002 alone on GoDaddy, verify existing settings remain intact, and test hosted list/detail routes; migration result not reported.
- [x] Chapter 3.4: mission PUT, edit page, draft/dirty tracking, frontend and backend validation, and context synchronization implemented incrementally; developer reports saving works.
- [x] Expanded the edit UI to 17 fields across General Information, Geography, Physical Scope, Population, Contamination and General Notes; developer reports latest implementation works great.
- [ ] Finish remaining editable fields and confirm complete backend UPDATE/validation coverage, asynchronous save feedback, nullable value handling and failure paths.
- [x] Chapter 3.5: Add Mission POST, service, context and matching form implemented; developer reports it works beautifully.
- [x] Chapter 3.6: DELETE route, service, context removal and shared Bootstrap confirmation modal supplied; developer accepted Missions as complete and requested baseline freeze on December 5. Individual deletion regression results not separately reported.
- [ ] Resolve December 5 production build failure (`@popperjs/core` missing), verify local build, push dependency correction and redeploy. Production authorization, audit, approval workflow and archival policy remain pending.

- [x] Chapter 4: solution schema and ten demo records created locally using `003_create_solutions.sql`.
- [x] Chapter 4: all five CRUD endpoints, backend validator, service, context, hook, routing and navbar implemented.
- [x] Chapter 4: listing/deletion modal, view, edit, add and frontend validator implemented; developer reports all working locally on December 5.
- [ ] Chapter 4: targeted regression tests, production build, commit/push, hosted migration 003 and redeployment; individual test outcomes and hosted results not yet reported.

- [x] Chapter 5: relational synergy schema and seven demo pairings created locally.
- [x] Chapter 5: backend CRUD with double JOIN, validators, service/context/hook, routes, Navbar and four pages supplied; developer confirmed App/Navbar changes.
- [x] Chapter 5: local GET returned empty despite Workbench data; COMMIT in original seed session resolved issue, confirmed by developer.
- [ ] Chapter 5: remaining targeted CRUD regression and production build not individually confirmed; README updated, developer intends local commit without deployment.
- [x] Chapter 6: outcomes schema and dummy seed migration `005_create_outcomes.sql` prepared; developer chose a foreign key to the synergy pairing instead of a text/JSON solution mix.
- [x] Chapter 6: backend CRUD with four JOINs, validators, service, context, hook, routing, Navbar addition and four responsive pages supplied.
- [x] Chapter 6: developer confirmed local testing done on December 5; individual regression results were not enumerated.
- [ ] Chapter 6: production build result, commit and push not separately confirmed. Deployment remains deliberately deferred.
- [ ] Hosted deployment deliberately deferred by developer; prior hosted migration and dependency verification still pending.

- [x] Chapter 7: Dimension Scores schema, 13 demo profiles, backend/frontend CRUD, validation, routing and navigation implemented; developer reported testing done on December 5.
- [x] Chapter 7: removed legacy Solutions JSON vector storage from initialization scripts and application code; added profile navigation on Mission and Solution detail pages.
- [ ] Review local schema, run production build, commit/push and rebuild GoDaddy demo database using updated superscript; hosted result not yet reported.

- [x] Chapter 8: mathematical specification and 12 implementation rules agreed December 6.
- [x] Chapter 8: pure calculation engine, consolidated Dashboard API with separate Mission/Solution detail endpoints, service, three React pages and native SVG circle drafted and integrated locally; developer reports satisfactory result December 6.
- [ ] Chapter 8: Tara review, numerical Excel parity, targeted regressions, production build, commit/push and hosted deployment not separately confirmed.

- [x] Chapter 8.10.1: installed Recharts 3.11.3 and react-is 19.3.1; developer supplied npm dependency-tree confirmation.
- [x] Chapters 8.10.2–8.10.4: reusable ChartCard, twelve chart components and responsive DashboardChartsPage supplied in the walkthrough.
- [x] Chapter 8.10.5: route registration and Dashboard Visual Analytics button instructions supplied.
- [ ] Chapter 8.10.6: developer proceeded to README update after requesting local trial; no specific runtime results, console output, screenshots or completed acceptance checklist supplied.
- [ ] Chapter 8.10.7: README updated; production build, Git commit/push, hosted deployment and Tara review remain to be confirmed.

- [x] December 7: developer reported hosted preview recovery using `"dev": "npm start"` and a direct GitHub mobile commit; Chapter 8 demo reported working.
- [x] December 8: Tara supplied favorable feedback and requested mathematical verification, sensitivity testing, parameter versioning and provisional-data transparency.
- [x] Chapter 9.1–9.3: running-product audit implementation supplied; Mission page accepted by developer; revised Solution source reviewed. Verify actual engine replacement and runtime behavior.
- [x] Chapter 9.4.1–9.4.8: migration, transactional Settings API, Dashboard metadata, service/context/page and version indicators supplied; updated consolidated SQL available. Final local integration not verified.
- [ ] Chapter 9.4.9: integration tests and production build.
- [ ] Chapters 9.5–9.9: provisional-data labels, automated tests, independent numerical verification, report, final release checks.

Chapters 1–7 are accepted locally by the developer; Chapter 8 demonstration reported working and Tara provided favorable feedback. Chapter 9 is in development, not mathematically certified. The Chapter 9 section below supersedes earlier implementation/status examples. No public launch, authentication, dual approval, full audit or AI integration is implemented. Preserve meaningful Settings history through non-destructive migrations.

## Stack and project layout

- React + Vite 7 + Bootstrap (CSS imported globally; original JS bundle import is superseded by the recommended single-module import described in the December 5 deployment incident below, implementation pending confirmation).
- Node.js 22 target, Express REST API, ES modules (`type: module`).
- `mysql2` installed and used for verified local and hosted database access.
- GitHub for version control and GoDaddy deployment; single deployable application, not microservices.
- Installed dependencies: `react`, `react-dom`, `express`, `bootstrap`, `mysql2`, `vite@7`, `@vitejs/plugin-react@5`, `react-router-dom@7`. Visual Analytics adds `recharts@3.11.3` and `react-is@19.3.1` (developer-confirmed dependency tree); React and React DOM 19.3.1 and React Router DOM 7.18.7 were reported. Exact resolved versions are in `package-lock.json`. Explicit runtime dependency `@popperjs/core` is now required by the direct Bootstrap module import; installation and lockfile update recommended, not yet confirmed.
- All build/runtime packages are regular `dependencies` to satisfy GoDaddy requirements.
- Local Node.js v24.17.0 and npm 11.13.0 were reported. The `engines.node` setting is `22.x`, so npm emitted an expected EBADENGINE warning. **Resolve/test runtime parity before production:** Vite 7 requires Node.js 22.12+ within the targeted major version. GoDaddy's exact minor version remains unconfirmed; the hosted build has succeeded.

```text
earthbased-correlator/
├── client/
│   ├── index.html
│   └── src/
│       ├── components/Navbar.jsx
│       ├── components/dashboard/CorrelationCircle.jsx
│       ├── components/dashboard/ChartCard.jsx
│       ├── components/dashboard/charts/SolutionDistributionChart.jsx
│       ├── components/dashboard/charts/SolutionSuccessRateChart.jsx
│       ├── components/dashboard/charts/SolutionCostChart.jsx
│       ├── components/dashboard/charts/SolutionCostSuccessChart.jsx
│       ├── components/dashboard/charts/DimensionProfileChart.jsx
│       ├── components/dashboard/charts/SolutionRelevanceChart.jsx
│       ├── components/dashboard/charts/ImplementationMixChart.jsx
│       ├── components/dashboard/charts/MissionSuccessChart.jsx
│       ├── components/dashboard/charts/MissionCostChart.jsx
│       ├── components/dashboard/charts/MissionDurationChart.jsx
│       ├── components/dashboard/charts/MissionEfficiencyChart.jsx
│       ├── components/dashboard/charts/SynergyMatrixChart.jsx
│       ├── contexts/SettingsContext.jsx
│       ├── contexts/MissionsContext.jsx
│       ├── contexts/SolutionsContext.jsx
│       ├── contexts/SynergiesContext.jsx
│       ├── contexts/OutcomesContext.jsx
│       ├── contexts/DimensionScoresContext.jsx
│       ├── hooks/useSettings.js
│       ├── hooks/useMissions.js
│       ├── hooks/useSolutions.js
│       ├── hooks/useSynergies.js
│       ├── hooks/useOutcomes.js
│       ├── hooks/useDimensionScores.js
│       ├── pages/HomePage.jsx
│       ├── pages/DashboardPage.jsx
│       ├── pages/dashboard/DashboardChartsPage.jsx
│       ├── pages/dashboard/ViewMissionCalculation.jsx
│       ├── pages/dashboard/ViewSolutionCalculation.jsx
│       ├── pages/SettingsPage.jsx
│       ├── pages/missions/AllMissions.jsx
│       ├── pages/missions/ViewMission.jsx
│       ├── pages/missions/EditMission.jsx
│       ├── pages/missions/AddMission.jsx
│       ├── pages/solutions/AllSolutions.jsx
│       ├── pages/solutions/ViewSolution.jsx
│       ├── pages/solutions/EditSolution.jsx
│       ├── pages/solutions/AddSolution.jsx
│       ├── pages/synergies/AllSynergies.jsx
│       ├── pages/synergies/ViewSynergy.jsx
│       ├── pages/synergies/EditSynergy.jsx
│       ├── pages/synergies/AddSynergy.jsx
│       ├── pages/outcomes/AllOutcomes.jsx
│       ├── pages/outcomes/ViewOutcome.jsx
│       ├── pages/outcomes/EditOutcome.jsx
│       ├── pages/outcomes/AddOutcome.jsx
│       ├── pages/dimensionScores/AllDimensionScores.jsx
│       ├── pages/dimensionScores/ViewDimensionScore.jsx
│       ├── pages/dimensionScores/EditDimensionScore.jsx
│       ├── pages/dimensionScores/AddDimensionScore.jsx
│       ├── services/dashboardService.js
│       ├── services/settingsService.js
│       ├── services/missionsService.js
│       ├── services/solutionsService.js
│       ├── services/synergiesService.js
│       ├── services/outcomesService.js
│       ├── services/dimensionScoresService.js
│       ├── utils/validateSettings.js
│       ├── utils/validateMission.js
│       ├── utils/validateSolution.js
│       ├── utils/validateSynergy.js
│       ├── utils/validateOutcome.js
│       ├── utils/validateDimensionScore.js
│       ├── App.jsx
│       └── main.jsx
├── database/
│   ├── migrations/
│   │   ├── 001_create_settings.sql
│   │   ├── 002_create_missions.sql
│   │   ├── 003_create_solutions.sql
│   │   ├── 004_create_synergies.sql
│   │   ├── 005_create_outcomes.sql
│   │   └── 007_create_dimension_scores.sql
│   └── connection.js
├── routes/
│   ├── settings.js
│   ├── missions.js
│   ├── solutions.js
│   ├── synergies.js
│   ├── outcomes.js
│   ├── dimensionScores.js
│   └── dashboard.js
├── utils/validateDimensionScore.js
├── utils/correlatorMath.js
├── utils/validateSettings.js
├── utils/validateMission.js
├── utils/validateSolution.js
├── utils/validateSynergy.js
├── utils/validateOutcome.js
├── index.js
├── vite.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

`node_modules/` and `dist/` are generated locally, not committed. Future `server/` and test directories will be introduced as needed rather than created prematurely.

### Local development

After cloning, install locked dependencies with `npm ci` using a compatible Node.js runtime. Configure the local MySQL database and ignored `.env` as documented below before starting the backend. In two terminals:

```powershell
npm run dev:server
```

```powershell
npm run dev:client
```

Frontend: http://localhost:5173. Express: http://localhost:3000. Vite proxies `/api` to `http://localhost:3000`; React uses relative `fetch('/api/health')` so the same code works in production without hardcoded hostnames.

### Production-mode test

Stop the development processes, then:

```powershell
npm run build
npm start
```

Open http://localhost:3000. Note: `npm start` does not load the local `.env`; to test database connectivity in local production mode, use `node --env-file=.env index.js` instead of `npm start`. Vite builds from `client/` into root `dist/`; Express serves the compiled files using `express.static`. Express listens on `process.env.PORT || 3000`, bound to `0.0.0.0`. The existing `GET /api/health` returns `{"application":"EarthBased Solutions Correlator","status":"healthy"}`. The initial React screen reports frontend initialization and the API connection status. The database health endpoint is implemented (see below); a version endpoint remains optional and unimplemented. Client-side route fallback is now implemented (see Chapter 2).

Package scripts (see December 7 update in Chapter 9 for the added `dev` alias): `dev:client` = `vite` (renamed from `dev` on December 4); `dev:server` = `node --env-file=.env --watch index.js`; `build` = `vite build`; `start` = `node index.js`; `test` = `node --test` (no substantive tests yet).

## Hosting decision (December 3 update)

Selected direction: **GoDaddy standard Web Hosting Deluxe with managed Node.js Hosting, as a new separate subscription**. Do not convert or migrate existing Managed WordPress websites. Hosting setup required a GitHub repository with deployable code or ZIP upload; GitHub was chosen and hosted preview deployment is verified. Exact subscription payment, term and renewal price are not recorded. Existing WordPress hosting is to remain untouched.

- Product links: https://www.godaddy.com/hosting/nodejs and https://www.godaddy.com/hosting/web-hosting
- Support reported 1/10/25 published apps for Economy/Deluxe/Ultimate, plus up to two preview apps. Deluxe provides room for production, staging and a sandbox; confirm ownership/permission before using client-funded resources for unrelated work.
- VPS was quoted at $359.76/year for 1 vCPU/2 GB RAM with root and WHM/cPanel; not selected because the current application does not require OS-level control. Keep as fallback if managed platform limits prove material.
- Support requirements: root `package.json` with name/version/main, build/start scripts, valid entry file, assigned port from environment, build/runtime packages in dependencies, no uploaded `node_modules`, one app per upload.
- Support restrictions: outbound HTTP/HTTPS and managed MySQL only; no external SMTP, arbitrary external database connectivity, root access or custom Docker containers. Use HTTPS AI/email APIs if required. Persistent files reportedly must be written under `/public/assets/`; do not store secrets or private documents there without verifying access controls.
- Support reported preview expiry after 30 days and a 30-day freeze after cancellation before permanent deletion. Earlier product documentation conflicts on preview expiry. Export backups independently before cancellation.
- Confirm before production: exact price and renewal, CPU/RAM/storage allocation, MySQL version/limits, external SQL access, automated backup/restore, database isolation between separate apps, branch-specific deployment, request timeouts and outbound HTTPS behavior. SQL import/export and table browsing are available in the project UI. GoDaddy explicitly states preview and published environments of the same app share a database; use separate applications for staging and production if isolation is confirmed.

## Managed MySQL — verified December 3

GoDaddy project management exposes a database guide, table browser, SQL import and SQL export. The guide states that these environment variables are automatically injected when a database is attached, and are listed in Secrets. Do not manually override them or commit actual credentials:

```dotenv
DB_HOST=<from-hosting>
DB_PORT=<from-hosting>
DB_NAME=<from-hosting>
DB_USER=<from-hosting>
DB_PASSWORD=<from-hosting>
```

The shared connection module adapts GoDaddy's Node.js guide (not its Next.js examples) for both local and hosted use:

```javascript
// database/connection.js
import mysql from 'mysql2/promise';

export async function getConnection() {
    return mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || '3306'),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: process.env.DB_SSL === 'false'
            ? undefined
            : { rejectUnauthorized: false }
    });
}
```

GoDaddy recommends short-lived connections per request, closed in a `finally` block. No connection pool has been introduced. TLS is requested but `rejectUnauthorized: false` disables certificate verification; investigate a verified TLS configuration before production rather than silently treating this as secure.

`index.js` imports `getConnection` and defines the database endpoint before static middleware:

```javascript
app.get('/api/health/database', async (req, res) => {
    let connection;

    try {
        connection = await getConnection();
        await connection.query('SELECT 1 AS connected');
        res.json({ database: 'MySQL', status: 'healthy' });
    } catch (error) {
        console.error('Database connection failed:', error.code);
        res.status(503).json({ database: 'MySQL', status: 'unavailable' });
    } finally {
        if (connection) {
            await connection.end();
        }
    }
});
```

This endpoint returned `{"database":"MySQL","status":"healthy"}` in the hosted preview according to the developer. The health test did not create or modify tables. Local MySQL is configured and the same endpoint returned healthy locally. The developer subsequently confirmed hosted database health after the shared connection changes. The hosted preview and its sharing token are intentionally omitted from this README. The connection code above documents the walkthrough implementation, not an independently inspected GitHub checkout. Before production, review connection cleanup error handling, connection timeouts and public health endpoint exposure.

## Local MySQL — verified December 3

MySQL Community Server 8.4.13 LTS and MySQL Workbench are installed on Windows. The setup used the recommended development-computer configuration, classic TCP port 3306, X Protocol port 33060, and Windows service settings. External firewall access was not needed. Root credentials are stored in Aura; do not include actual passwords in documentation, Git or LLM prompts. MySQL Workbench connects locally as `root` for schema administration.

### Database and restricted application account

The following SQL records the setup (password placeholder only; do not rerun the user creation against an existing account):

```sql
CREATE DATABASE IF NOT EXISTS earthbased_correlator
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;

CREATE USER 'earthbased_app'@'localhost'
    IDENTIFIED BY 'YOUR_SECURE_PASSWORD';

GRANT SELECT, INSERT, UPDATE, DELETE
ON earthbased_correlator.* TO 'earthbased_app'@'localhost';

SHOW GRANTS FOR 'earthbased_app'@'localhost';
```

The developer confirmed `GRANT USAGE ON *.*` and the database-specific SELECT, INSERT, UPDATE, DELETE grant. The application account has no schema administration privileges; perform migrations separately as an authorized administrator. Review tighter permissions and append-only audit requirements before production. The settings table is now present; other Correlator domain tables have not been created. GoDaddy's exact MySQL version remains unknown; verify compatibility before using version-specific SQL or collations in migrations.

### Local environment configuration

Create `.env` at the repository root (ignored by Git):

```dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=earthbased_correlator
DB_USER=earthbased_app
DB_PASSWORD="YOUR_APPLICATION_PASSWORD"
DB_SSL=true
```

Use the application password, not root credentials. `npm run dev:server` loads this file via Node's native `--env-file=.env` option. No dotenv dependency is needed. Hosted `npm start` remains `node index.js`, relying on GoDaddy's injected environment variables. The shared connection module defaults to TLS when `DB_SSL` is absent. Both environments currently use TLS without certificate verification; resolve proper certificate validation before production.

### Troubleshooting history

- `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED` occurred with `DB_SSL=false`; setting `DB_SSL=true` resolved that authentication-stage error without changing the user or grants.
- `ER_BAD_DB_ERROR` followed because the database creation step had been skipped. `SHOW DATABASES;` confirmed the missing schema. Executing `CREATE DATABASE IF NOT EXISTS` above resolved it. Grants can exist before the named database is created.
- Final local test: `GET http://localhost:3000/api/health/database` returned `{"database":"MySQL","status":"healthy"}`. No domain tables were created or modified by the health test.
- Do not disable TLS or weaken authentication to work around these resolved errors. The hosted health endpoint was healthy both before and after the shared configuration change.

### Step 31 — connectivity milestone complete

The developer confirmed the hosted database endpoint remained healthy after the shared local/hosted connectivity changes. Keep `.env` ignored and do not publish the preview yet.

## Chapter 1 — Settings

The first application table is a singleton containing four global mathematical settings. The internal primary key `id` is restricted to 1 and is not exposed in the API. All four defaults are provisional project parameters, not measured data or final approved coefficients.

### Schema and default record

`database/migrations/001_create_settings.sql` is the intended consolidated migration (remove the separate `002_seed_settings.sql` if still present locally):

```sql
CREATE TABLE IF NOT EXISTS settings (
    id TINYINT UNSIGNED NOT NULL DEFAULT 1,
    relevance_cutoff DECIMAL(5,4) NOT NULL DEFAULT 0.15,
    cooperativity_exponent DECIMAL(6,4) NOT NULL DEFAULT 1.00,
    shared_cost_fraction DECIMAL(5,4) NOT NULL DEFAULT 0.00,
    dependency_delay INT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT chk_settings_singleton CHECK (id = 1),
    CONSTRAINT chk_relevance_cutoff CHECK (relevance_cutoff BETWEEN 0 AND 1),
    CONSTRAINT chk_cooperativity_exponent CHECK (cooperativity_exponent > 0),
    CONSTRAINT chk_shared_cost_fraction CHECK (shared_cost_fraction BETWEEN 0 AND 1)
);

INSERT INTO settings (
    id, relevance_cutoff, cooperativity_exponent,
    shared_cost_fraction, dependency_delay
)
VALUES (1, 0.15, 1.00, 0.00, 0)
ON DUPLICATE KEY UPDATE id = id;
```

`DECIMAL` preserves stored decimal coefficients; `dependency_delay` is a nonnegative whole number. The shared-cost fraction uses 0–1, so 0.5 represents 50%. The seed is non-destructive on rerun. The singleton constraint prevents a second record, but does not prevent deletion of the existing record. Approval and version history remain to be implemented.

Local deployment: select `earthbased_correlator` in Workbench as root, execute the migration, and verify `SELECT * FROM settings;`. Hosted deployment: use GoDaddy Database → Import SQL and Browse Tables. The developer reported that importing the creation and seed scripts individually failed, but combining both into one SQL file succeeded; the exact cause is unknown. Both databases now contain the default settings record according to the developer. Do not embed `USE earthbased_correlator` in portable migrations because the hosted schema name may differ.

Migration convention: one numbered SQL file per logical database change, including default seeds where applicable; safe reruns where practical, no hardcoded schema names, local verification before hosted import. `CREATE TABLE IF NOT EXISTS` does not migrate an existing table definition; later schema changes require explicit migrations.

### Initial read-only settings API (Chapter 1 baseline)

`routes/settings.js`:

```javascript
import { Router } from 'express';
import { getConnection } from '../database/connection.js';

const router = Router();

router.get('/', async (req, res) => {
    let connection;
    try {
        connection = await getConnection();
        const [rows] = await connection.query(`
            SELECT relevance_cutoff, cooperativity_exponent,
                   shared_cost_fraction, dependency_delay
            FROM settings
            WHERE id = 1
        `);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Settings record not found' });
        }
        const settings = rows[0];
        res.json({
            relevance_cutoff: Number(settings.relevance_cutoff),
            cooperativity_exponent: Number(settings.cooperativity_exponent),
            shared_cost_fraction: Number(settings.shared_cost_fraction),
            dependency_delay: Number(settings.dependency_delay)
        });
    } catch (error) {
        console.error('Failed to retrieve settings:', error.code);
        res.status(500).json({ error: 'Failed to retrieve settings' });
    } finally {
        if (connection) await connection.end();
    }
});

export default router;
```

Register in root `index.js` before static middleware:

```javascript
import settingsRouter from './routes/settings.js';
// After initializing app, before express.static():
app.use('/api/settings', settingsRouter);
```

`GET /api/settings` returns a single JSON object, not an array. Convert mysql2 DECIMAL strings to numbers explicitly. JSON serialization does not retain insignificant trailing zeros.

```json
{
    "relevance_cutoff": 0.15,
    "cooperativity_exponent": 1,
    "shared_cost_fraction": 0,
    "dependency_delay": 0
}
```

Local and hosted GET endpoints verified by the developer. Chapter 1 is complete. The GET implementation above is retained as the baseline; Chapter 2 adds a PUT handler and validator import to the same router. The developer understands REST and CRUD conventions; skip introductory explanations.

## Chapter 2 — Settings management interface

**Historical baseline:** Chapter 9.4 supersedes the service, context, form and PUT examples below with version-aware implementations.

### Routing and shared layout (2.1–2.4)

Installed `npm install react-router-dom@7` from repository root. Existing App content moved to `client/src/pages/HomePage.jsx` without functional changes. `SettingsPage.jsx` is mapped to `/settings` and HomePage to `/`. Express 5 SPA fallback is placed after registered API routes and static middleware, before `app.listen()`:

```javascript
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
});
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});
```

Developer verified local routing. Originally Bootstrap JS bundle imported immediately after CSS in `main.jsx` (see December 5 deployment incident for recommended replacement): `import 'bootstrap/dist/js/bootstrap.bundle.min.js';`. Shared `components/Navbar.jsx` uses `Link` for placeholder EarthBased branding, `NavLink` for Home (with `end`) and Settings, `navbar navbar-expand-md bg-dark`, `data-bs-theme="dark"`, `container`, and `navbar-nav ms-auto`. Collapse button targets `#mainNavigation` via Bootstrap data attributes; hamburger below 768px. Menu does not yet auto-close on navigation. Developer approved the visual result. Preserve the existing homepage.

### Settings state and service (2.5–2.6.3)

`client/src/App.jsx`:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import Navbar from './components/Navbar.jsx';
import { SettingsProvider } from './contexts/SettingsContext.jsx';

export default function App() {
    return (
        <SettingsProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                </Routes>
            </BrowserRouter>
        </SettingsProvider>
    );
}
```

`client/src/services/settingsService.js`:

```javascript
const SETTINGS_ENDPOINT = '/api/settings';
export async function getSettings() {
    const response = await fetch(SETTINGS_ENDPOINT);
    if (!response.ok) throw new Error('Failed to retrieve settings');
    return response.json();
}
export async function updateSettings(settings) {
    const response = await fetch(SETTINGS_ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
    });
    const data = await response.json();
    if (!response.ok) {
        const error = new Error(data.error || 'Failed to update settings');
        error.validationErrors = data.errors || {};
        throw error;
    }
    return data;
}
```

`client/src/contexts/SettingsContext.jsx` (corrected scope):

```jsx
import { createContext, useEffect, useState } from 'react';
import { getSettings, updateSettings } from '../services/settingsService.js';
export const SettingsContext = createContext(null);
export function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);
    async function refreshSettings() {
        setLoading(true);
        setError(null);
        try {
            setSettings(await getSettings());
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }
    async function saveSettings(updatedSettings) {
        setSaving(true);
        try {
            const data = await updateSettings(updatedSettings);
            setSettings(data);
            return data;
        } finally {
            setSaving(false);
        }
    }
    useEffect(() => { refreshSettings(); }, []);
    return (
        <SettingsContext.Provider value={{
            settings, loading, loaded: settings !== null, saving,
            error, refreshSettings, saveSettings
        }}>
            {children}
        </SettingsContext.Provider>
    );
}
```

Both functions must be inside the provider to access state setters. Developer corrected a lexical scope bug where `saveSettings` was outside the provider. `loaded` is derived, not independently managed; it is currently unused and does not control fetching. Provider remains mounted across routes, so navigation does not refetch. Refresh/remount fetches again; StrictMode may issue two initial development requests. A successful PUT updates context from the returned record without another GET. Save errors propagate to the page; retrieval errors remain in context.

`client/src/hooks/useSettings.js`:

```javascript
import { useContext } from 'react';
import { SettingsContext } from '../contexts/SettingsContext.jsx';
export default function useSettings() {
    const context = useContext(SettingsContext);
    if (context === null) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}
```

### Editable form (2.6.4)

`client/src/pages/SettingsPage.jsx` consumes `useSettings()` and maintains independent `draft`, `errors`, and `notification` states. `createDraft(settings)` formats cutoff/exponent with `toFixed(4)`, shared cost as `(fraction * 100).toFixed(2)`, and delay with `String()`. An effect depending on `[settings]` synchronizes the draft with persisted settings. Input change uses a computed key (`[name]: value`) and clears the relevant error and notification. Cancel restores the saved draft and clears errors. Dirty tracking is derived:

```javascript
const dirty = settings && draft && Object.keys(draft).some(
    key => draft[key] !== createDraft(settings)[key]
);
```

A configuration array defines name, label, description, min, max, step and optional suffix; `fields.map` renders controlled number inputs with accessible labels/help/errors. Bootstrap card, `row g-4`, `col-12 col-md-6`, `input-group has-validation`, `is-invalid`, `invalid-feedback`, and `d-grid d-sm-flex` give responsive layout. Form uses `noValidate` to rely on explicit validation. Fieldset disabled while saving; Save/Cancel disabled when not dirty or saving. Save validates draft, converts to numeric API payload (percentage divided by 100), awaits `saveSettings`, and shows success or error alert. Unsaved values never modify shared state. Potential refinements: string-format-only changes can mark dirty; refreshing context while editing overwrites draft; navigation can discard unsaved changes. Do not overengineer until needed.

### PUT endpoint and validation (2.6.1, 2.6.5–2.6.6)

One PUT for the complete singleton settings resource, no POST or DELETE needed. Initial local PUT tested successfully using REST Client. `routes/settings.js` imports `validateSettings` from `../utils/validateSettings.js` (backend utility, distinct from client utility). Complete handler:

```javascript
router.put('/', async (req, res) => {
    const { relevance_cutoff, cooperativity_exponent,
        shared_cost_fraction, dependency_delay } = req.body ?? {};
    const errors = validateSettings(req.body);
    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ error: 'Settings validation failed', errors });
    }
    let connection;
    try {
        connection = await getConnection();
        await connection.execute(`
            UPDATE settings SET relevance_cutoff = ?,
                cooperativity_exponent = ?, shared_cost_fraction = ?,
                dependency_delay = ? WHERE id = 1
        `, [relevance_cutoff, cooperativity_exponent,
            shared_cost_fraction, dependency_delay]);
        const [rows] = await connection.query(`
            SELECT relevance_cutoff, cooperativity_exponent,
                shared_cost_fraction, dependency_delay FROM settings WHERE id = 1
        `);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Settings record not found' });
        }
        const settings = rows[0];
        res.json({
            relevance_cutoff: Number(settings.relevance_cutoff),
            cooperativity_exponent: Number(settings.cooperativity_exponent),
            shared_cost_fraction: Number(settings.shared_cost_fraction),
            dependency_delay: Number(settings.dependency_delay)
        });
    } catch (error) {
        console.error('Failed to update settings:', error.code);
        res.status(500).json({ error: 'Failed to update settings' });
    } finally {
        if (connection) await connection.end();
    }
});
```

Backend validation requires finite JSON numbers, inclusive range and up to four decimal places for the three decimal fields; unsigned integer delay. Precision check uses `Math.abs(value * 10 ** precision - Math.round(value * 10 ** precision)) < 0.00000001` to tolerate floating-point noise. All field errors returned together; invalid requests must not modify DB. Frontend utility `client/src/utils/validateSettings.js` checks string inputs via decimal regex `^\d+(\.\d{1,4})?$`, percentage regex with 1–2 decimals, and integer regex `^\d+$`, plus ranges below.

| Field | API range | UI range / precision |
|---|---|---|
| relevance_cutoff | 0–1 | 0–1, 4 decimal places |
| cooperativity_exponent | 0.0001–99.9999 | same, 4 decimal places |
| shared_cost_fraction | 0–1 | 0–100%, 2 decimal places (`shared_cost_percentage`) |
| dependency_delay | 0–4294967295 | same, integer |

The service attaches `data.errors` to thrown Error as `validationErrors`. Form catch copies this dictionary, maps `shared_cost_fraction` to `shared_cost_percentage` (currently retains backend wording), calls `setErrors` and shows danger notification. Provider propagates errors without replacing saved state. Frontend and backend both validate. Current UPDATE is atomic as a single statement, but separate SELECT is not isolated against concurrent writers; add concurrency/version checks and transaction/audit design before production. No authentication or approval checks are implemented yet.

Local REST Client `settings.http` includes GET and PUT with defaults (0.15, 1, 0, 0). Add `*.http` to `.gitignore` per developer decision; do not commit test secrets. Invalid test: cutoff `0.12345` and delay `-5` should return 400 with both errors. Developer reported the deployed interface working well; individual regression results remain to be recorded.

### Chapter 2.6.7 — Deferred write safeguard

Developer explicitly elected to skip proposed `ALLOW_SETTINGS_WRITE` feature flag and `middleware/requireSettingsWrite.js`. Do not assume either exists. Feature flag is not authentication. The PUT endpoint currently has no application-level access controls; anyone able to reach it can write. Before deploying writable code, verify GoDaddy preview protection covers API endpoints as well as HTML, including unauthenticated direct requests without share token/cookies. If not protected, keep PUT local or implement authentication before deploying. Only dummy/provisional data for demonstration; do not publish publicly. Dual approval, audit/version history and authorization are mandatory before controlled production changes.

### Chapter 2.7 — Deployment completed December 3

No new SQL migration needed. Verify local build and settings workflow: save, cancel, dirty state, invalid values, API 400 errors, persistence after refresh, context update without extra GET, responsive navigation. Verify preview API access restrictions before pushing. Review changes and ensure `.env` and `.http` files ignored:

```powershell
git status
git check-ignore .env settings.http
npm run build
```

Stage intended source and documentation (review `git diff --cached` before committing):

```powershell
git add README.md .gitignore package.json package-lock.json index.js routes/settings.js utils/validateSettings.js client/src
git diff --cached
git commit -m "Add responsive navigation and editable settings management"
git push
```

Deployment was reported working by the developer on December 3. For subsequent deployments verify `/`, `/settings` (including direct navigation/refresh), `/api/settings`, mobile navbar, valid save and persistence, cancel and invalid submission; restore provisional defaults if changed. Developer reported outlining next steps to Tara on December 3. Individual regression checks and actual preview API access protection have not been separately confirmed. Do not commit preview share tokens. No live repository checkout was inspected for this update; implementation descriptions reflect walkthrough and developer reports.

## December 4 — GoDaddy preview wake/startup incident

The preview was working on December 3, but was asleep and failed to wake the following morning. Repeated logs showed:

```text
> earthbased-correlator@0.1.0 dev
> vite
Warning: Ignoring extra certs from `/usr/local/share/golden-containers/private-roots.pem`, load failed: error:8000000D:system library::Permission denied
error when starting dev server:
Error: listen EACCES: permission denied 127.0.0.1:5173
```

GoDaddy also suggested changing the server listen call to use `process.env.PORT`. Express already complied (`const PORT = process.env.PORT || 3000`, binding to `0.0.0.0`). The logs establish that the failing preview was invoking the Vite development script instead of Express; the reason for GoDaddy's script selection is unconfirmed. The certificate warning is a separate unresolved platform warning, not the immediate port-binding failure.

**Successful workaround:** rename the root `package.json` script from `"dev": "vite"` to `"dev:client": "vite"`. Do not change the Vite development port, Express listener or database configuration to address this incident.

Current scripts:

```json
"scripts": {
    "dev:client": "vite",
    "dev:server": "node --env-file=.env --watch index.js",
    "build": "vite build",
    "start": "node index.js",
    "test": "node --test"
}
```

The developer reported that pulling the change in GoDaddy and restarting the preview succeeded. This verifies immediate recovery, not the behavior of a subsequent automatic wake or the platform's internal startup rules. Use `npm run dev:client` for local frontend development from now on; keep `npm start` for hosted Express. No VPS migration or schema changes were needed. Recheck `/`, `/settings`, `/api/health/database`, and future preview restarts; if the failure recurs, collect logs and contact GoDaddy about preview startup selection. Do not delete/recreate the app or database as a troubleshooting first step.

## Chapter 3 — Missions management (December 4–5)

### Development ownership and source data

The developer wants to retain independent maintainability, with targeted review and hands-on SQL assistance. Generate repetitive CRUD pages when requested using the established Edit/Add Mission pattern; avoid unsolicited architectural rewrites. Tara will review the organization of the mission profile before finalizing the view and corresponding add/edit layouts.

The current workbook is `Earth_Based_Solutions_Correlator_Report_Tables_2026113001.xlsx`, replacing the historical workbook as the immediate mission migration source. The migration identifies `mission_problem_record`, rows 2–4, as its source. The original document specification had 23 fields; the migration preserves those plus notes, relevant_solutions, approval_status and version, and adds the internal id (28 columns total). The migration file itself was reopened for this README update; the workbook was not independently re-audited in this update. Its data is provisional, not approved evidence. In particular, the Utah description says no CAVenture technology is linked yet, while the seed lists S_W01 and S_W02; preserve that discrepancy as a demo-data issue, not a verified technology link.

### Schema and seed migration

`database/migrations/002_create_missions.sql` contains CREATE TABLE and three INSERT statements in the same file. It does not contain a hardcoded database name or modify settings. The developer explicitly requested an immutable internal auto-increment numeric ID, and an editable client-facing mission code. The actual migration schema is:

```sql
CREATE TABLE IF NOT EXISTS missions (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    mission_id VARCHAR(64) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    country VARCHAR(100),
    region VARCHAR(150),
    admin_boundary TEXT,
    geographic_footprint TEXT,
    span_area_km2 DECIMAL(18,4) UNSIGNED,
    span_linear_km DECIMAL(18,4) UNSIGNED,
    span_volume_m3 DECIMAL(20,4) UNSIGNED,
    population_exposed_absolute BIGINT UNSIGNED,
    population_density_per_km2 DECIMAL(18,4) UNSIGNED,
    population_vulnerable_subgroups TEXT,
    contaminant_or_stressor_type TEXT,
    contaminant_concentration_or_load TEXT,
    contaminant_toxicity_persistence_score DECIMAL(5,4),
    baseline_health_burden TEXT,
    baseline_ecological_indicators TEXT,
    existing_infrastructure_capacity_score DECIMAL(5,4),
    data_sources TEXT,
    data_confidence_score DECIMAL(5,4),
    date_assessed DATE,
    status ENUM('proposed', 'active', 'completed') NOT NULL DEFAULT 'proposed',
    notes TEXT,
    relevant_solutions TEXT,
    approval_status VARCHAR(32) NOT NULL DEFAULT 'PLACEHOLDER',
    version VARCHAR(32),

    PRIMARY KEY (id),
    UNIQUE KEY uq_missions_mission_id (mission_id),
    CONSTRAINT chk_missions_toxicity CHECK (contaminant_toxicity_persistence_score BETWEEN 0 AND 1),
    CONSTRAINT chk_missions_infrastructure CHECK (existing_infrastructure_capacity_score BETWEEN 0 AND 1),
    CONSTRAINT chk_missions_confidence CHECK (data_confidence_score BETWEEN 0 AND 1)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

The seed omits id; fresh tables normally generate IDs 1–3, but never assume these IDs in application logic. Mission codes are M_UTAH, M_BATT, M_WATER; all are proposed, PLACEHOLDER, version 0.1-dummy. Demo area/population values respectively 1200/8500, 15/2200, 450/12500. Missing numeric values are NULL, not zero; explicit N/A text is preserved where applicable. The migration uses `ON DUPLICATE KEY UPDATE id = missions.id` to avoid overwriting matching codes. Once a code is edited, reimport could recreate the old seed record; do not treat the migration as recurring synchronization. CREATE TABLE IF NOT EXISTS does not alter an older incompatible schema. Future relationships should reference numeric id; relevant_solutions TEXT is temporary until a junction table is introduced. Approval status/version are stored metadata only, not an implemented approval workflow.

### Read API and React integration

`routes/missions.js` uses Express Router and the shared getConnection helper. Register at `/api/missions` in index.js before static/API fallback middleware. Collection GET selects `id, mission_id, name, country, region, status, approval_status, date_assessed` ordered by name and returns rows directly. Individual GET `/:id` uses numeric internal id, validates positive integer in INT UNSIGNED range, parameterized `SELECT * FROM missions WHERE id = ?`, returns rows[0], 400 invalid ID, 404 missing, 500 generic database error; connection closed in finally. These are the walkthrough contracts; final route code and individual error-path tests have not been independently verified. mysql2 DECIMAL values may be strings, dates require consistent serialization, and BIGINT population precision should be reviewed before calculation use.

Frontend files: `services/missionsService.js` (getAllMissions/getMissionById), `contexts/MissionsContext.jsx`, `hooks/useMissions.js`, `pages/missions/AllMissions.jsx`, `pages/missions/ViewMission.jsx`. The context loads the collection on mount and caches one individual mission. The latest page consumes `individualMission, missionLoading, missionError, getMission`; these names supersede earlier proposed getMissionById context method (service still named getMissionById). A later context implementation was supplied during editing; see Chapter 3.4 for its current contract and review items. Keep collection/detail request states separate, normalize URL IDs, return data consistently and invalidate/update cache after writes. Avoid stale or out-of-order responses and effect retry loops; memoize functions appropriately if used as effect dependencies.

App uses MissionsProvider outside SettingsProvider outside BrowserRouter, shared Navbar, routes `/`, `/settings`, `/missions`, and individual detail `/missions/:missionid` (latest page uses `useParams().missionid`; confirm actual App route matches this name). Listing selects a compact subset of fields, uses internal id as React key and links to individual record using numeric id. View action uses Bootstrap eye icon (`bi bi-eye`), accessible label, React Router Link recommended. Bootstrap Icons dependency and CSS import were recommended (`npm install bootstrap-icons`, `import 'bootstrap-icons/font/bootstrap-icons.css'` in main.jsx); developer uses icon classes, but installation/import and exact package version were not explicitly confirmed. Bootstrap JS bundle already supplies offcanvas and modal. App.jsx supplied December 5 confirms EditMission.jsx and AddMission.jsx imports and routes `/missions/:missionid/edit` and `/missions/add`. The static add route outranks the dynamic detail route. Create and delete are covered in Chapters 3.5–3.6 below.

### Current mission profile and review items

Latest supplied ViewMission.jsx uses a main Bootstrap container, Missions breadcrumb, mission title and client code, responsive rows (`row g-3 mb-3`, `col-12 col-lg-6`), cards with icons and semantic dl/dt/dd fields. General Information uses a nested `dl.row` with status and approval status side by side at md+ and full-width description. Geographic Information/Physical Scope and Population/Contamination are paired on desktop, stacked on mobile. General Notes is full width and currently includes contaminant/stressor type, concentration/load, baseline health burden and notes. NULL display fallback is “Not recorded”. Tara's feedback on grouping is pending; avoid prematurely refactoring into reusable components.

Review before deployment (developer acknowledged contamination naming issue; correction not independently confirmed):

- Use `contaminant_or_stressor_type` and `contaminant_toxicity_persistence_score`, not `contaminant_type` or `toxicity_persistence`, unless API mapping is explicitly introduced.
- Replace breadcrumb `class` with `className`, remove unused useState import, optionally combine router imports.
- Latest effect has empty dependencies; handle changes in missionid and stable fetch function. Guard title, breadcrumb and profile against stale cached records (matching numeric id, no loading/error). Avoid duplicated caching logic and concurrent request races.
- Remaining fields not yet displayed: population_density_per_km2, baseline_ecological_indicators, existing_infrastructure_capacity_score, data_sources, data_confidence_score, date_assessed, relevant_solutions, version. Add physical measurement units and explicit demo/provisional notice; do not mistake placeholder scores for verified measurements. The latest view does not display all fields yet.
- Mission PUT, POST and DELETE are now implemented in the development baseline (see Chapters 3.4–3.6). Settings and mission writes lack confirmed application-level authorization; hosted API protection still unverified. Do not expose real data or publish publicly.

### Chapter 3.4 — Mission editing (December 4, end-of-session handoff)

The developer implemented the edit workflow independently with targeted assistance. Initial name edits and collection synchronization were tested successfully by the developer; subsequent physical, population and contamination fields were added and the developer reported that the latest implementation works great. No live repository or database execution was independently inspected in this documentation update. The latest supplied edit component is `Pasted text(2).txt` (623 lines); the December 5 full route subsequently confirmed all 17 editable columns in UPDATE. Treat reported working behavior as a local milestone, not a full regression test or hosted deployment confirmation.

**Backend write contract:** `PUT /api/missions/:id` uses the numeric internal ID from the URL, validates its positive INT UNSIGNED range, receives the JSON body through existing express.json middleware, calls the default-exported `utils/validateMission.js`, returns HTTP 400 with `{error, errors}` for invalid input, performs an explicit parameterized UPDATE and returns the complete persisted record via SELECT by id. Missing record returns 404; unexpected exceptions return generic 500; connection closes in finally. The December 5 full route explicitly updates all 17 fields in the table below, with 18 bound parameters including id. Full validator coverage and edge cases remain to be verified. Keep `id`, `approval_status` and `version` out of writable mappings; approval and version changes require future controlled workflow. Validate before opening DB connections if possible; guard malformed bodies. Map ER_DUP_ENTRY for unique mission_id to 409 with a field-specific error (recommended, not confirmed implemented). Review concurrent UPDATE/SELECT consistency, authorization and audit before production. Log full exceptions during local debugging rather than only error.code (ReferenceError may lack code). POST and DELETE were subsequently added on December 5 (see below).

**Frontend state and services:** `missionsService.js` now includes `updateMission(updatedMission)` alongside getAllMissions/getMissionById. Latest supplied MissionsProvider exposes missions, loading, loaded, error, individualMission, missionLoading, missionError, saving, refreshMissions, getMission, saveMission. saveMission sets saving true, awaits updateMission, stores returned record in individualMission, synchronizes the matching collection entry by numeric id via functional setMissions/map, returns persisted data and clears saving in finally. Developer confirmed collection synchronization works. Prefer projecting the eight collection summary properties instead of merging the entire detail record; exact chosen implementation not reposted. Re-sort by name if needed to retain collection ordering. Handle a null collection safely. The previously posted getMission returned stale individualMission after setIndividualMission(data) and omitted setting missionLoading true and clearing missionError before the uncached fetch; fixes recommended, not confirmed. Cached getMission returns individualMission; fresh fetch should return data. Review overlapping requests and cache invalidation.

**Edit page:** uses useMissions and useParams().missionid; one effect requests mission on ID change, another initializes draft only when the context record matches the requested numeric ID. createDraft uses structuredClone. Generic handleChange immutably updates `[name]: value`, clears that field's error and notification. Dirty check compares primitive draft fields directly against individualMission using Object.keys(draft).some; Cancel restores clone and clears errors/notification. Form rendering is guarded by individualMission and draft; strengthen to match route ID and avoid displaying stale records. The December 5 App.jsx confirms `/missions/:missionid/edit`. The edit form uses cards, breadcrumbs, controlled text inputs and textareas, dynamic is-invalid classes and sibling invalid-feedback, and Save/Cancel buttons disabled when !dirty || saving. Developer confirmed apparent disabled-button issue was styling, not dirty checking; Save now btn-primary, Cancel btn-outline-secondary.

**Latest visible editable fields (17):**

| Section | Fields |
|---|---|
| General Information | name, mission_id, description |
| Geographic Information | country, region, admin_boundary, geographic_footprint |
| Physical Scope | span_area_km2, span_linear_km, span_volume_m3 |
| Population | population_exposed_absolute, population_density_per_km2, population_vulnerable_subgroups |
| Contamination | contaminant_or_stressor_type, contaminant_concentration_or_load, contaminant_toxicity_persistence_score |
| General Notes | notes |

Status and approval status are displayed read-only in latest edit component. Other fields not yet editable in that component: baseline_health_burden, baseline_ecological_indicators, existing_infrastructure_capacity_score, data_sources, data_confidence_score, date_assessed, relevant_solutions, version. Keep approval/version protected and defer relational solution assignment until design is settled. Tara's layout feedback remains pending; avoid premature reusable form abstraction until organization is agreed.

**Validation conventions:** separate frontend `client/src/utils/validateMission.js` and backend `utils/validateMission.js`, each returning errors keyed by field. Required text helper `typeof value === "string" && value.trim().length > 0` (or inverse frontend helper); currently developer requires mission_id, name, description, country, region, admin_boundary, geographic_footprint, even though several database columns are nullable. Confirm these business requirements with Tara. Enforce string length caps (mission_id 64, name 255, country 100, region 150). Earlier copy/paste errors fixed during development: backend must reference mission, not draft; physical measurements are not constrained to 0–1.

| Field group | Recommended validation pattern / range |
|---|---|
| Area, linear span, population density | `^\d{1,14}(\.\d{1,4})?$` — DECIMAL(18,4) UNSIGNED |
| Volume | `^\d{1,16}(\.\d{1,4})?$` — DECIMAL(20,4) UNSIGNED |
| Exposed population | `^\d+$` plus BigInt upper bound 18446744073709551615n; reject unsafe JS numeric inputs or use strings throughout |
| Toxicity, infrastructure, confidence scores | `^(0(\.\d{1,4})?\|1(\.0{1,4})?)$` (the backslash before pipe here is Markdown table escaping only; actual regex uses alternation `|`), 0–1 inclusive |

Use explicit NULL allowance for nullable numeric fields; normalize blank inputs to null before sending. mysql2 returns DECIMAL strings; preserve precision, avoid coercing large decimals/BIGINT to Number. API currently returns population as number for small values and DATE as ISO timestamp (example date_assessed 2026-11-28T05:00:00.000Z); review mysql2 dateStrings and big-number options for consistent transport before adding date or calculation features. Do not silently compute population density until Tara confirms footprint/exposure semantics.

**Outstanding targeted review before next milestone:**

- Latest posted handleSave is synchronous and calls saveMission(draft) without await, immediately showing success. Recommended `async function handleSave()` and `await saveMission(draft)` so catch handles rejection and success follows persistence. Existing `onClick={handleSave}` needs no change; developer asked about this immediately before ending session, final edit not confirmed. Optional saving spinner/text recommended, not confirmed.
- Disable editable controls during saving as well as buttons, to avoid an in-flight response resetting new edits. Map backend field errors to UI when appropriate; verify failed saves retain draft and clear saving.
- All controlled inputs/textareas should use `?? ""` for nullable data. Latest contamination text inputs use `?? "Not recorded"` and toxicity uses `?? "0"`; change these to empty string or an explanatory placeholder, not actual fallback data. Unknown is distinct from a measured zero. Remove type attribute from notes textarea. Add inputMode decimal/numeric for mobile where useful.
- Dirty check currently compares raw types/formatting: reverting an integer field to the original digits may still be dirty if original is a number and draft is a string; nullable blank and decimal formatting likewise. Normalize a comparable draft baseline and submission payload deliberately. External refresh or concurrent requests must not overwrite unsaved changes.
- Review grid nesting (some row directly inside row rather than column), spacing, accessibility (aria-invalid/aria-describedby), stale breadcrumb/header, effect dependencies and navigation during unsaved edits. Keep changes incremental.
- Verify complete SQL/validator/UI field mapping, successful persisted reload, invalid input, null/zero, duplicate mission_id, missing ID, failed save, collection synchronization and mobile layout. No final automated regression suite or hosted edit test reported.

### Chapter 3.5 — Add Mission (December 5)

Developer confirmed the Add Mission implementation works beautifully and explicitly endorsed the familiar Edit Mission architecture for future CRUD entities. The goal is development velocity without dependence on an LLM for maintenance. Keep explicit JSX, familiar naming, and straightforward service/context/route boundaries; do not introduce a form library, ORM, alternative state manager or premature abstractions merely for style.

**POST contract:** `POST /api/missions` validates the body with the existing backend validateMission, inserts exactly the same 17 editable fields as PUT using an explicit 17-placeholder parameterized INSERT, omits internal id and protected/non-editable fields, then selects by `result.insertId` and returns the complete persisted record with HTTP 201. Validation errors are 400 `{error, errors}`; duplicate mission code is 409 with `errors.mission_id`; unexpected failures are 500. Connection closed in finally. New records inherit `status='proposed'`, `approval_status='PLACEHOLDER'`; other omitted nullable columns default NULL. All mapped properties must be supplied or deliberately normalized (mysql2 rejects undefined bind values). This is the supplied implementation; final local code and individual error cases were not independently inspected.

**Service/context:** `createMission(mission)` POSTs JSON to MISSIONS_ENDPOINT, parses JSON, throws Error with validationErrors from response.errors on failure and returns persisted data on success. `addMission(newMission)` sets saving, awaits createMission, sets individualMission to returned record, appends to loaded collection with functional setter (`previous === null ? null : [...previous, data]`), returns data, and clears saving in finally. Collection is not automatically sorted; review summary projection and pending GET races later. Existing getMission stale-return correction (`return data`) and separate request state fixes still require confirmation.

**Frontend:** `client/src/pages/missions/AddMission.jsx`, `/missions/add`, linked from listing with btn-primary and bi-plus-circle. No existing-record fetch or route parameter. `createDraft()` returns 17 explicit properties (text defaults empty string, six numeric fields null); `useState(createDraft)` initializes immediately. Uses same six cards, labels, icons, textareas, responsive rows/columns, field names and validation UI as Edit. Status and approval status displayed read-only as initial database defaults. Generic handleChange updates draft immutably and clears field error/notification. Dirty comparison against fresh initial draft; Cancel restores defaults and clears errors/notification. Async handleSave normalizes empty numeric strings to null before validation, awaits addMission, resets draft and reports success; failure preserves draft and displays backend field errors and danger alert. Form fieldset disabled while saving; Save/Cancel disabled on !dirty || saving; optional spinner included. Decimal/numeric inputMode used for mobile, decimal strings preserved. Successful creation stays on Add page for consecutive entry rather than redirecting (design decision accepted with overall implementation). Nullable versus required-field validator behavior must remain consistent across create and edit; no unknown measurement should become zero.

### Chapter 3.6 — Delete Mission and CRUD baseline freeze (December 5)

**DELETE contract:** `DELETE /api/missions/:id` validates numeric positive INT UNSIGNED id, uses `DELETE FROM missions WHERE id = ?` with bound id, checks `result.affectedRows`, returns 404 if zero, otherwise HTTP 200 `{id, message: "Mission deleted successfully."}`. Invalid ID 400, dependency conflict `ER_ROW_IS_REFERENCED_2` 409, other errors 500, closes connection in finally. Hard deletion is permanent; foreign-key restriction is anticipated, not an implemented audit or archival policy. Do not expose publicly without authorization and an approved retention policy.

**Service/context:** `deleteMission(id)` calls fetch with method DELETE, no body or Content-Type, parses JSON, throws Error on non-OK. Context exposes separate `deleting` flag and `removeMission(id)`; normalize id with Number, await service, remove record via `setMissions(previous => previous?.filter(mission => mission.id !== missionId) ?? null)`, invalidate individualMission only when its id matches, return response and reset deleting in finally. Create/appending, update/mapping and delete/filtering are the standard immutable mutation patterns. Use server-confirmed responses rather than submitted drafts.

**Listing and confirmation:** AllMissions.jsx retains existing summary table, view/edit Links, Add Mission button and Bootstrap alerts. Action controls grouped with `d-flex gap-1`, delete button btn-sm btn-outline-danger and bi-trash with accessible label. One shared Bootstrap modal outside the table, selectedMission and notification state, useRef for DOM element and Modal instance, useEffect initialization/dispose. `confirmDelete(mission)` selects record, clears notice and shows modal; Cancel/Close hides it and clears selection without API call. Dialog displays mission name and code, asks Are you sure?, warns action cannot be undone; Yes, Delete awaits removeMission, closes modal and reports success or failure. Static backdrop, keyboard false, disabled dismissal controls during deletion and spinner. The modal code imports `{ Modal } from "bootstrap"`; this introduced a hosted build dependency on `@popperjs/core`. See December 5 deployment incident below for the recommended dependency and import correction. Review focus restoration and modal cleanup if navigating while open before production. No independent runtime test or exact deletion result was captured; user said “beautiful, we're done with missions, commit and lock it down!” and accepted this as the completed module baseline.

**CRUD baseline contract:**

| HTTP | Route | Service | Context |
|---|---|---|---|
| GET | /api/missions | getAllMissions | refreshMissions |
| GET | /api/missions/:id | getMissionById | getMission |
| POST | /api/missions | createMission | addMission |
| PUT | /api/missions/:id | updateMission | saveMission |
| DELETE | /api/missions/:id | deleteMission | removeMission |

Frontend routes: `/missions`, `/missions/add`, `/missions/:missionid`, `/missions/:missionid/edit`. Internal numeric id is immutable; editable mission_id is a unique client code. Six card sections and 17 writable fields are the accepted scope, not every column in the schema. Remaining metadata, provenance, solution associations, approval/versioning and client-driven refinements are deferred, not forgotten. No more feature expansion or stylistic refactoring of Missions without a specific need. Treat this module as the reference for subsequent entities.

**Commit checkpoint:** user requests commit and freeze. Suggested commit message `Complete missions CRUD and establish reusable development patterns`. No live Git checkout is accessible in the documentation environment (the mounted files are not a repository); no commit, push, tag or deployment has actually been performed here. Copy this README into the local repo, review git status/diff, stage intended files, commit and push main. Do not stage secrets or live data. Verify hosted migration independently; a Git commit is not a production lock or security control.

### December 5 deployment incident — Bootstrap ES module / Popper

Developer reports pushing the accepted Missions baseline to GitHub and attempting GoDaddy deployment. The modal had worked locally, but the hosted Vite/Rollup production build failed with:

```text
[vite]: Rollup failed to resolve import "@popperjs/core" from "/app/node_modules/bootstrap/dist/js/bootstrap.esm.js".
```

The direct `import { Modal } from "bootstrap"` in AllMissions.jsx resolves Bootstrap's ES module, which imports Popper. The previous global `bootstrap.bundle.min.js` includes Popper internally. Local success does not prove a clean hosted dependency installation will resolve the same packages; the exact reason Popper was unavailable on GoDaddy has not been independently established.

Recommended correction (not yet confirmed applied):

```powershell
npm install @popperjs/core
npm run build
```

Keep Popper in regular `dependencies`, commit both `package.json` and `package-lock.json`, and replace the original global `import "bootstrap/dist/js/bootstrap.bundle.min.js";` in `client/src/main.jsx` with `import "bootstrap";` to avoid loading two Bootstrap JS implementations. Keep Bootstrap CSS and icon CSS imports and the named Modal import in AllMissions.jsx. Do not externalize Popper in Rollup configuration. No SQL, API, Vite config or mission feature changes are required for this dependency correction.

Run `npm run build` before each deployment commit; when checking dependency reproducibility, use `npm ci` in a suitable clean local environment before the build. Verify navbar collapse and delete modal open/cancel/confirm behavior after the import change. Push the correction (suggested commit: `Resolve Bootstrap Popper dependency for production build`), pull/redeploy on GoDaddy, and verify hosted database health, settings and mission CRUD with disposable records. The earlier private-roots.pem permission warning recurred but is distinct from the explicit unresolved-module build error; certificate warning remains unresolved. No successful corrective build or redeployment has yet been reported. Chapter 3 remains accepted as the local development baseline.

### GoDaddy incremental migration test — pending

Keep one numbered SQL file per logical schema change. Earlier settings import worked when its CREATE and INSERT were combined; separate imports had failed for an unconfirmed reason. That does not establish that all tables must be in one cumulative file. Test `002_create_missions.sql` alone (already contains its CREATE and INSERTs), not concatenated with 001. Export/backup the existing hosted database first, verify correct target and existing settings row, import 002 before activating the new app revision if possible, then check:

```sql
SHOW TABLES;
SHOW CREATE TABLE missions;
SELECT id, mission_id, name, status, approval_status, version FROM missions ORDER BY id;
SELECT * FROM settings;
```

Expect both tables, three dummy missions on a fresh mission table, unchanged settings. If import fails, capture exact error and inspect table/row state before retrying; MySQL DDL can persist despite a later insert error. Do not drop/recreate the database or replay all migrations blindly. Push/pull application changes and test preview `/api/health/database`, `/api/settings`, `/api/missions`, `/api/missions/<actual id>`, `/missions`, detail navigation/direct refresh, mobile cards and existing settings behavior. No hosted mission migration or deployment result has been reported yet. Git push alone does not execute these SQL files in our current setup; no automatic migration runner exists.

## Chapter 4 — Solutions management (December 5)

**Baseline accepted locally:** developer reports all working after implementing Add Solution. The following documents the migration inspected directly and the application code supplied in the walkthrough; no live repository inspection or independent runtime verification was performed. Preserve the explicit Missions-derived implementation rather than introducing a generic CRUD framework. No new package dependencies are needed for Solutions itself.

### Schema and demo records

**Historical Chapter 4 baseline:** the JSON vector column, vector validation and vector UI described in this chapter were retired in Chapter 7. See the current schema and deployment instructions there.

Source: `Earth_Based_Solutions_Correlator_Report_Tables_2026113001(1).xlsx`, worksheet `solutions`, A1:R11, as recorded in the generated `database/migrations/003_create_solutions.sql`. The migration is a combined CREATE plus ten seed INSERTs with no hardcoded database name. The developer confirmed the table was created locally. The workbook has 18 fields; the internal auto-increment id makes 19 database columns. The migration retains original descriptions, notes, categories and provisional values; blank/TBD fields become NULL. All ten vectors initially NULL. Seed dates are 2026-11-28. Seed statements use `ON DUPLICATE KEY UPDATE id = id`; renamed seed codes can be recreated on replay, so apply as an initial migration, not as a recurring sync.

| Column | MySQL type / constraints |
|---|---|
| id | INT UNSIGNED AUTO_INCREMENT PRIMARY KEY |
| solution_id | VARCHAR(64) NOT NULL UNIQUE; editable business identifier |
| name | VARCHAR(255) NOT NULL |
| center | VARCHAR(150) |
| micro_implementation_details | TEXT |
| vector_components | JSON; NULL or array length 8 |
| baseline_success_rate_s_i | DECIMAL(5,4), CHECK 0–1 |
| cost_curve | TEXT |
| time_to_effect_days_min | INT UNSIGNED |
| time_to_effect_days_typical | INT UNSIGNED |
| time_to_effect_days_max | INT UNSIGNED |
| capacity_limits | TEXT |
| prerequisites_or_dependencies | TEXT |
| implementation_status | VARCHAR(100) |
| source_organization | VARCHAR(255) |
| date_added | DATE |
| last_updated | DATE |
| notes | TEXT |
| dummy_cost_usd | DECIMAL(18,2) UNSIGNED |

All columns except id, solution_id and name are nullable in SQL. Three pairwise CHECK constraints enforce min <= typical <= max for recorded values, even when one value is missing. JSON shape constraint does not enforce element types/ranges or dimensional ordering; application validation handles types/ranges. InnoDB, utf8mb4.

Seed identifiers: S_W01 AMK Ceratech, S_W02 ZERO Toilet, S_E01 MOCURATEC, S_E02 SWEMEKA, S_E03 oneSAVUS, S_E04 MetaPyro / MetaOptics, S_E05 KFPT, S_C01 GreenLoop, S_T01 ORGANOPlus, S_T02 Anyeats. These are shorthand labels, not necessarily exact stored names. Preserve workbook classification (including MetaPyro / MetaOptics under Energy) until client approves changes. Cost, success, time and capacity values are provisional demo inputs, not verified performance. Text `cost_curve` is descriptive, separate from `dummy_cost_usd`. Relational dependencies and multiple divisions deferred.

### API and validation

Mount `solutionsRouter` from `./routes/solutions.js` using `app.use("/api/solutions", solutionsRouter)` before API fallback. Uses shared `getConnection`, explicit parameterized SQL, finally closes connection. GET collection selects id, solution_id, name, center, implementation_status, source_organization ORDER BY name; GET detail SELECT * by internal id. Positive integer id <= 4294967295 required. POST and PUT validate full records using default export `utils/validateSolution.js`, write all 17 editable fields explicitly (exclude id and last_updated); optional omitted values become NULL. Serialize vector arrays with JSON.stringify or pass SQL NULL. POST defaults date_added with COALESCE(?, CURRENT_DATE), PUT permits clearing to NULL, both set last_updated = CURRENT_DATE. POST selects by insertId and returns persisted row (201); PUT selects by id and returns persisted row (200), missing row 404. Duplicate business identifier ER_DUP_ENTRY gives 409 with errors.solution_id. DELETE by id checks affectedRows, returns 200 `{id, message: "Solution deleted successfully."}`, missing 404, FK conflict ER_ROW_IS_REFERENCED_2 409. Bad IDs/validation 400; unexpected failures 500. Hard deletion; no application authorization or audit yet. Text dependencies are not FK-enforced.

Both validators return field-keyed error objects. Required by application: solution_id, name, center, micro_implementation_details, implementation_status, source_organization; max lengths 64, 255, 150, unrestricted TEXT at app level, 100, 255 respectively. These are provisional UI business rules, not all SQL NOT NULL requirements. Score regex `^(0(\.\d{1,4})?|1(\.0{1,4})?)$`; integer regex `^\d+$` with unsigned INT max; cost regex `^\d{1,16}(\.\d{1,2})?$`; verify pairwise time ordering. Dates validate calendar day and YYYY-MM-DD, year >=1000. Backend checks optional text types and body object. Frontend accepts blank optional numeric/date inputs; normalize to null before request. Backend vector is NULL or eight finite JS numbers 0–1; frontend allows numeric strings and four decimal places, converts each to Number before submission. Backend permits greater vector precision than frontend; align if necessary. No invented defaults or scores. Regex coercion of non-scalar request values and TEXT byte limits are remaining robustness review items.

| HTTP | Endpoint | Service | Context |
|---|---|---|---|
| GET | /api/solutions | getAllSolutions | refreshSolutions |
| GET | /api/solutions/:id | getSolutionById | getSolution |
| POST | /api/solutions | createSolution | addSolution |
| PUT | /api/solutions/:id | updateSolution | saveSolution |
| DELETE | /api/solutions/:id | deleteSolution | removeSolution |

### Service, context and navigation

`client/src/services/solutionsService.js` uses relative SOLUTIONS_ENDPOINT, fetch and JSON. PUT/POST pass validation errors through Error.validationErrors; DELETE has no body. `contexts/SolutionsContext.jsx` exports SolutionsContext and SolutionsProvider; state solutions=null, loading=true, error=null, individualSolution=null, solutionLoading=false, solutionError=null, saving=false, deleting=false; loaded derived from solutions !== null. Refresh on mount. getSolution converts id to Number, returns matching cached record or awaits API, returns data and resets loading in finally; error returns null. Save uses server response, sets individualSolution and merges matching summary via map. Add appends response via spread if collection loaded. Remove filters id and clears matching individual cache. Mutations propagate errors and clear flags in finally. Known inherited limitations: collection order not re-sorted after writes, mixed summary/full records, stale/concurrent requests and cache invalidation need review later.

`hooks/useSolutions.js` default export uses useContext, throws outside provider. App nesting SolutionsProvider > MissionsProvider > SettingsProvider > BrowserRouter. Routes `/solutions`, `/solutions/add`, `/solutions/:solutionid`, `/solutions/:solutionid/edit` use internal numeric id. Developer independently added Solutions NavLink between Missions and Settings in Navbar, with `end` consistent with Missions. No routing libraries added.

### Pages and forms

AllSolutions.jsx: six displayed columns ( solution_id, name, center, implementation_status, source_organization and Actions; internal id hidden). Responsive horizontal overflow, empty-list row, view/edit Links and Add button. Shared Bootstrap Modal using named Modal import, refs/effect initialization and disposal, static backdrop, disabled keyboard dismissal, selectedSolution, Cancel/Close without deletion, Yes Delete awaits removeSolution, alerts, spinner and disabled controls. Prior Popper dependency issue applies equally to this page.

ViewSolution.jsx: breadcrumb, heading/name/code, Edit link, URL id guard, loading/error alerts; seven responsive cards: General Information; Implementation Details; Cost and Performance; Time to Effect; Vector Components; Record Information; General Notes. Full-width general/record/notes, paired half-width cards on large screens. Null fallback Not recorded. Dummy cost display formatted USD with warning; Number conversion display-only can lose precision for very large decimals. Date substring(0,10); confirm calendar-day preservation across server time zones (prefer MySQL DATE strings if needed). Generic Component 1–8 labels pending approved dimensional ordering.

EditSolution.jsx and AddSolution.jsx use explicit JSX and matching seven sections, field-specific Bootstrap invalid-feedback, local draft and errors, generic handleChange, Cancel/Save, noValidate, disabled fieldset during save, responsive buttons and spinner. Edit uses structuredClone, normalizes date_added to YYYY-MM-DD, matches URL id and initializes draft from individualSolution; Cancel restores original. Add initializes empty text and null numeric/vector/date fields, resets after success, remains on Add page. Both use JSON.stringify comparison rather than shallow equality because vectors are arrays; string-vs-number representation may count as a change. Normalize empty numeric/date values to null and vector entries to numbers after validation. Preserve decimal strings for submission. Vector UI has eight inputs; all blank becomes NULL, any partial vector invalid, explicit eight zeros are distinct from missing data; Clear Vector Components button resets NULL. last_updated read-only. Center/status/dependencies free text pending client decisions. Edit success uses persisted response; remove notification clearing from record initialization effect to prevent erasing success alert (recommended in walkthrough; exact applied revision unverified). Clear route-specific notifications when navigating to another record if needed.

### Acceptance, deployment and outstanding safeguards

Developer confirmed all working locally and highlighted improved speed and independent maintainability. Individual test cases were not separately reported. Before pushing, run `npm run build` and check clean dependency reproducibility if needed. Verify view/edit/add/delete on disposable records, duplicate IDs, missing required fields, invalid score/time ordering, partial vectors, full vector round-trip, clearing to SQL NULL, date default/update, cancel behavior, mobile layouts, navbar collapse and modal behavior. No claim that each case has already passed.

Suggested commit: `Complete solutions CRUD and preserve established application patterns`. Include migration 003, routes, validators, service/context/hook, pages, App/Navbar changes, README, and package/lockfile changes if Popper correction is still pending. Review git diff/status first. No secrets or live data.

GoDaddy: export/backup hosted database, confirm target, inspect existing tables. Apply missing migration 002 first if not present, then import 003 alone; do not replay 001 or drop existing data. Git push does not run migrations. Verify `SHOW CREATE TABLE solutions;`, `SELECT COUNT(*) FROM solutions;` (10 on fresh seed), `SELECT id, solution_id, name, center FROM solutions ORDER BY id;`, and existing missions/settings unchanged. Pull/redeploy after successful build; test hosted health, settings, missions, solutions GETs, SPA routes/direct refresh and disposable CRUD, within access-controlled preview only. Hosted import/build/redeployment not yet confirmed. Do not assume Popper fix was applied merely because local development works.

Remaining production work: authentication/authorization, dual approval, audit/version history, archival policy, formal vector dimension ordering and scoring rules, relational solution dependencies/divisions and mission associations, verified cost/performance inputs and deterministic calculation engine. Standalone outbound HTTPS test deferred until AI integration. No live client data or public publishing yet.

## Chapter 5 — Synergies management (December 5)

**Implementation supplied; local database and GET collection issue resolved.** Developer intends to commit this milestone without deploying and continue to the next table. Full individual CRUD acceptance and production build have not been explicitly reported. Preserve the same explicit service/context/hook/page pattern used for Missions and Solutions; no new dependencies.

### Schema and seed migration

`database/migrations/004_create_synergies.sql` was inspected directly for this handoff. It identifies the source as `Earth_Based_Solutions_Correlator_Report_Tables_2026113001(2).xlsx`, worksheet `synergies`, A2:I8. Execute after migration 003 in the intended database. Developer confirmed creating the local table, then copied the seven INSERT statements separately.

| Column | MySQL type / constraints |
|---|---|
| id | INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY |
| pair_id | VARCHAR(64) NOT NULL, unique editable business identifier |
| solution_i | INT UNSIGNED NOT NULL, FK to solutions(id) |
| solution_j | INT UNSIGNED NOT NULL, FK to solutions(id) |
| gamma_ij | DECIMAL(10,4), signed, nullable |
| evidence_type | VARCHAR(255), nullable |
| evidence_strength | DECIMAL(5,4), nullable, CHECK 0–1 |
| conditions_under_which_valid | TEXT, nullable |
| last_updated | DATE, nullable, API-managed |
| notes | TEXT, nullable; preserves source reasoning and dummy-data warnings |
| pair_low | INT UNSIGNED generated STORED as LEAST(solution_i, solution_j) |
| pair_high | INT UNSIGNED generated STORED as GREATEST(solution_i, solution_j) |

InnoDB / utf8mb4. Constraints/indexes: `uq_synergies_pair_id` UNIQUE(pair_id), `uq_synergies_solution_pair` UNIQUE(pair_low,pair_high), `ix_synergies_solution_i`, `ix_synergies_solution_j`, `fk_synergies_solution_i`, `fk_synergies_solution_j`, `chk_synergies_distinct` CHECK(solution_i <> solution_j), `chk_synergies_evidence` CHECK(evidence_strength BETWEEN 0 AND 1). Generated columns are internal only; do not expose in API or forms. Treat pairings as symmetric and unique regardless of order, a provisional design assumption rather than a formally approved scientific rule. Preserve original orientation. No cascading deletes: deleting a referenced solution is blocked; deleting a synergy leaves both solutions intact. Stable numeric FK values survive business code/name edits.

| Pair ID | Solution I code | Solution J code | Dummy gamma |
|---|---|---|---:|
| P_AI01 | S_E01 | S_E05 | 0.3000 |
| P_AI02 | S_E01 | S_E02 | 0.1500 |
| P_AI03 | S_W01 | S_W02 | 0.2500 |
| P_AI04 | S_E03 | S_E01 | 0.1000 |
| P_AI05 | S_E04 | S_E01 | 0.0500 |
| P_AI06 | S_T02 | S_C01 | 0.0000 |
| P_AI07 | S_T01 | S_W01 | -0.0500 |

Seed values are AI-inferred provisional relationships for dashboard testing, not verified scientific evidence. All evidence_type values are `AI inference from descriptions`; evidence_strength and conditions are NULL; last_updated 2026-11-28. Original reasoning and warnings retained in notes. Scalar subqueries resolve solution codes to actual internal IDs rather than assuming insertion order. WHERE NOT EXISTS skips existing pair codes; missing solution codes fail NOT NULL validation, and duplicate unordered pairs with different codes fail unique constraint. Do not routinely replay seed migration after business identifiers are edited.

### Local seed transaction incident — resolved

The copyable INSERT block began with `START TRANSACTION;` and intentionally left `COMMIT;` as a separate step after verification. Workbench returned records for both raw SELECT and the double INNER JOIN, but Express GET `/api/synergies` returned an empty array. The developer executed `COMMIT;` in the inserting Workbench session and confirmed this resolved the issue. Workbench could see its own uncommitted changes, whereas the API's separate MySQL connection could not under normal transaction isolation. Explicit transactions temporarily override normal autocommit behavior. The complete migration file already includes COMMIT. No application code change was needed. On seed failure, ROLLBACK in the same session before committing partial changes; CREATE TABLE is separate DDL with implicit commit semantics. For future migrations, verify from another connection and commit successful seed transactions explicitly. Do not disable FK checks.

### API and validation

`routes/synergies.js` uses Router, getConnection and default `utils/validateSynergy.js`; mount `app.use("/api/synergies", synergiesRouter)` in index.js before API fallback. All routes close connection in finally. Numeric internal route IDs must be positive integers <= 4294967295. Collection GET joins solutions twice (aliases si and sj), selecting synergy id, pair_id, solution_i, solution_j, gamma_ij, evidence_strength, evidence_type plus `solution_i_code`, `solution_i_name`, `solution_j_code`, `solution_j_name`, ORDER BY sy.pair_id. Shared `SELECT_SYNERGY_BY_ID` query used for GET detail and POST/PUT persisted response includes all writable synergy fields, last_updated and the joined aliases above plus `solution_i_center` and `solution_j_center`; no generated pair_low/high fields. INNER JOIN both parents on numeric IDs. Joined responses are required to keep collection display coherent after mutations.

POST and PUT write eight editable fields explicitly: pair_id, solution_i, solution_j, gamma_ij, evidence_type, evidence_strength, conditions_under_which_valid, notes. Convert validated FK IDs with Number; preserve decimal strings; absent optional fields become NULL. Set last_updated = CURRENT_DATE on both. POST uses insertId, returns joined row HTTP 201; PUT returns joined row HTTP 200 or 404. DELETE checks affectedRows, returns HTTP 200 `{id, message: "Synergy deleted successfully."}` or 404. Invalid requests 400, unexpected failures 500. ER_DUP_ENTRY yields 409 with errors.solution_j for `uq_synergies_solution_pair` (including reverse pair) or errors.pair_id for business ID. ER_NO_REFERENCED_ROW_2 yields 400 with errors.solution_i/j based on FK constraint name, generic 400 fallback. DELETE ER_ROW_IS_REFERENCED_2 yields 409. Existing Solutions DELETE already handles referenced-row conflicts. Constraint names must remain consistent with migration. No check-then-insert duplicate race: database uniqueness is authoritative. Mutation plus retrieval is not transactional; concurrency review deferred.

Both backend and `client/src/utils/validateSynergy.js` return field-keyed errors. Required pair_id max64, both valid distinct numeric solution IDs (number or digit string), gamma_ij and evidence_type max255. Gamma regex `^-?\d{1,6}(\.\d{1,4})?$` corresponds to DECIMAL(10,4), not a scientifically approved range; accepts negative, zero and positive values (explicit positive sign not accepted). Evidence strength optional, regex `^(0(\.\d{1,4})?|1(\.0{1,4})?)$`; unknown is NULL, not zero. Optional conditions and notes must be strings or null; empty strings permitted. Backend guards invalid request body; frontend accommodates blank optional inputs and converts blank evidence_strength to NULL on save. Required gamma and evidence type are provisional application requirements; SQL permits NULL. No invented scores.

| HTTP | Endpoint | Service | Context |
|---|---|---|---|
| GET | /api/synergies | getAllSynergies | refreshSynergies |
| GET | /api/synergies/:id | getSynergyById | getSynergy |
| POST | /api/synergies | createSynergy | addSynergy |
| PUT | /api/synergies/:id | updateSynergy | saveSynergy |
| DELETE | /api/synergies/:id | deleteSynergy | removeSynergy |

### Service, context and navigation

`client/src/services/synergiesService.js` uses relative SYNERGIES_ENDPOINT and fetch; POST/PUT forward Error.validationErrors, DELETE no body. `contexts/SynergiesContext.jsx` exports context/provider with synergies=null, loading=true, error=null, individualSynergy=null, synergyLoading=false, synergyError=null, saving=false, deleting=false and loaded derived from non-null collection. Refresh on mount. `getSynergy(id, forceRefresh = false)` is the revised function supplied with View Synergy: matching cache returned only if !forceRefresh; otherwise fetch detail, update state, return data or null on error, clear loading in finally. Ensure this revision is applied. Save sets individual and merges matching collection row via map; add appends joined response via spread if loaded; remove filters collection and clears matching individual. Mutations propagate errors and clear flags. Collection order/mixed summary and full rows/racing requests remain inherited limitations.

`hooks/useSynergies.js` default export consumes context and throws outside provider. App nesting SolutionsProvider > SynergiesProvider > MissionsProvider > SettingsProvider > BrowserRouter. Routes `/synergies`, `/synergies/add`, `/synergies/:synergyid`, `/synergies/:synergyid/edit`, all internal numeric IDs. Developer confirmed App and Navbar edits; NavLink to /synergies. Provider ordering allows future context synchronization, but SynergiesProvider currently does not consume SolutionsContext directly.

### Pages and forms

`AllSynergies.jsx`: responsive table Pair ID, Solution I, Solution J, Gamma, Evidence Strength, Actions. Solution names link to `/solutions/${id}` and show business codes. Gamma formatted four decimals, positive explicit + and green, negative red, zero neutral, NULL Not recorded. Sign colors indicate direction, not evidence quality. Evidence score four decimals or Not recorded. Refresh collection on page mount to pick up solution renames; duplicate initial GET possible because provider also refreshes. Standard single Bootstrap Modal, static backdrop, refs and disposal, Cancel/Close, async Yes Delete, notifications and spinner; confirmation shows both solution names and clarifies parents are not deleted. Empty row and Add button. Named Bootstrap Modal import requires prior Popper dependency correction.

`ViewSynergy.jsx`: force fresh joined detail via getSynergy(synergyid,true), guard cached ID against route, breadcrumb, title pair ID and names, edit link. Four responsive cards: General Information & Solution Pairing (bi-link-45deg); Synergy Coefficient (bi-graph-up); Supporting Evidence (bi-shield-check); Record Information & Notes (bi-file-text). Pairing card has two linked solution panels with code and center, horizontal arrow desktop/vertical mobile. Middle two cards side-by-side lg+, stack on mobile. Gamma sign display, evidence-strength Bootstrap progress bar width score*100% with 0–1 labels and numerical value, no bar for unknown. Warning to interpret alongside evidence/conditions. Date substring(0,10), notes preserve line breaks. Date serialization/time zone caveat inherited from Solutions.

`EditSynergy.jsx` and `AddSynergy.jsx`: explicit matching four-card JSX, consume useSynergies and useSolutions with aliased solution loading/error states. Dropdowns use `solutions` collection, internal id as value, name and business code as label; disable option already selected in opposite dropdown; show selected code/center and View Solution links opening new tab to preserve unsaved form state. No extra dropdown endpoint or client join required. Edit fetches forced fresh detail and structuredClone draft, normalizes FK values to strings for comparison, Cancel restores original, shallow dirty comparison (flat record; supplied code recreates normalized original per key, can hoist once if desired). Add starts empty text/selection and null gamma/evidence, Cancel resets; requires at least two available solutions, otherwise shows warning and Add Solution link. Both use handleChange, field errors, clear both pairing errors on FK change, live gamma sign display and evidence bar only for valid inputs, text keyboard for signed gamma, decimal keyboard for evidence, noValidate and disabled fieldset while saving, responsive Save/Cancel buttons, async server errors and notifications. Explicit writable payload excludes joined fields and generated columns, includes id only for PUT; FK values converted to numbers, blank evidence to NULL. Last updated read-only. Edit resets from persisted response without erasing success notification in initialization effect; Add clears form on success and stays on page. No automatic scientific defaults. Dropdown options depend on cached SolutionsContext; cross-tab changes and stale requests remain future review items.

### Acceptance and commit-only decision

Developer reported seed transaction fix worked, then requested README and a commit without deployment. Do not claim comprehensive CRUD regression or build success beyond explicit reports. Check disposable create/update/delete, duplicate/reversed pairs, self-pair rejection through API, missing FK, signed gamma and zero vs NULL evidence, automatic date, rename solution and refresh joined display, attempt to delete referenced solution (409), delete synergy without deleting parents, mobile layout, modal and production build. Review `git status`/diff, run `npm run build`, then commit locally with suggested message `Complete synergies CRUD management`. Push only if desired; no GoDaddy import or redeploy in this milestone. When deployment is later authorized, backup and inspect hosted schema, apply only missing migrations in order (002, 003, 004 as applicable), verify commit and FK joins from a separate connection, confirm existing records unchanged and test access-controlled preview. Prior hosted migration/build and Popper fix status remain unconfirmed. No live data or public release.

## Chapter 6 — Outcomes management (December 5)

Developer explicitly replaced the original `solution_mix_used` TEXT/JSON field with a foreign key to a synergy pairing. All CRUD components were supplied using the existing architecture. Developer reported local testing complete and requested this README update. The migration file was inspected directly; application code details below reflect the supplied implementations, not a fresh inspection of the private repository. Individual regression results, production build, Git commit/push and hosted deployment are not independently verified.

### Schema and seed migration

`database/migrations/005_create_outcomes.sql` runs after migrations 002–004. Its schema is:

| Column | SQL type and constraints |
|---|---|
| `id` | INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY |
| `outcome_id` | VARCHAR(64) NOT NULL, unique business identifier |
| `mission_id` | INT UNSIGNED NOT NULL, FK to `missions.id` |
| `pair_id` | INT UNSIGNED NOT NULL, FK to `synergies.id` |
| `actual_cost` | DECIMAL(18,2) UNSIGNED, nullable |
| `actual_time_days` | INT UNSIGNED, nullable |
| `measured_success_metrics` | TEXT, nullable in SQL but required by both API and UI validators |
| `observed_synergies_or_interferences` | TEXT, nullable |
| `residual_gap` | TEXT, nullable; mathematical definition still unresolved |
| `date_completed` | DATE, nullable; user-entered, not automatically assigned |
| `notes_for_coefficient_update` | TEXT, nullable |
| `notes` | TEXT, nullable |

InnoDB, utf8mb4. Unique key `uq_outcomes_outcome_id`; indexes `ix_outcomes_mission_id`, `ix_outcomes_pair_id`; FK constraints `fk_outcomes_mission`, `fk_outcomes_pair`, both ON DELETE RESTRICT ON UPDATE RESTRICT. No unique constraint on mission/pair combination: multiple observed outcomes can refer to the same mission and pairing. No direct FK to solutions: both solution IDs are reached via synergies.

The inspected migration seeds `O_DUMMY1` for mission `M_UTAH` and the unordered solution pair `S_W01`/`S_W02` (sample pairing `P_AI03`). It resolves IDs by business codes and actual pairing members rather than hardcoded internal IDs. Sample cost 320000.00, elapsed time 140 days, measured success text `dummy 40% contaminant reduction`; observed synergies, residual gap, completion date and coefficient update notes NULL. General notes explicitly identify the dummy outcome and preserve the old 60%/40% fractions as historical text only. These values are verified against the migration, not independently against the original workbook in this documentation pass. Seed uses WHERE NOT EXISTS on outcome_id; renamed seed IDs may allow reinsertion if rerun. Missing parent references cause an error rather than silently skipping an insert. Use autocommit or explicitly COMMIT if executing in a manual transaction (see Chapter 5 incident).

**Important domain change:** a pairing represents exactly two solutions and does not preserve structured actual implementation fractions. Arbitrary multi-solution mixes, single-solution outcomes and quantitative historical mix comparisons are no longer represented by this schema. If required for the correlation engine or calibration, explicitly revisit the model (e.g., an outcome-solutions junction with actual fractions), rather than silently assuming equal shares. Current joined solution membership, gamma and evidence strength are not historical snapshots. Editing an existing synergy's members can change the meaning of historical outcomes despite FK protection against deletion; restrict such edits or introduce versioned relationships before real data. No automatic coefficient updates or mission status transitions occur when saving an outcome.

### API and validation

`routes/outcomes.js` imports Router, getConnection and default backend `utils/validateOutcome.js`. Register `import outcomesRouter from "./routes/outcomes.js";` and `app.use("/api/outcomes", outcomesRouter);` in index.js before API fallback. Connections closed in finally; parameterized detail and write operations. Route IDs converted to Number and checked as positive integers <= 4294967295.

| Endpoint | Behavior |
|---|---|
| GET `/api/outcomes` | List joined summaries ordered by o.outcome_id |
| GET `/api/outcomes/:id` | Full joined record, 404 if missing |
| POST `/api/outcomes` | Validate, insert 11 writable fields, retrieve full joined record by insertId, HTTP 201 |
| PUT `/api/outcomes/:id` | Validate, update 11 writable fields by internal ID, retrieve full joined record, 404 if missing |
| DELETE `/api/outcomes/:id` | Delete only outcome, 404 if affectedRows=0, return `{id,message}` |

Four INNER JOINs: `outcomes o` to `missions m` by o.mission_id, `synergies sy` by o.pair_id, `solutions si` by sy.solution_i, `solutions sj` by sy.solution_j. List fields: id, outcome_id, mission_id, mission_code (m.mission_id), mission_name, pair_id, pair_code (sy.pair_id), solution_i, solution_j, solution_i_name, solution_j_name, actual_cost, actual_time_days, date_completed. Shared `SELECT_OUTCOME_BY_ID` includes all persisted outcome columns and the joined aliases plus mission_country, mission_region, gamma_ij, evidence_strength, solution_i_code/center and solution_j_code/center. POST/PUT use the shared query so the context receives current relational information. Both SELECTs use `DATE_FORMAT(o.date_completed, '%Y-%m-%d') AS date_completed` to preserve date-only strings (NULL remains NULL), avoiding mysql2 timezone conversion. This improvement applies to Outcomes only; earlier date handling is unchanged.

Both validators require outcome_id nonblank max 64, mission_id/pair_id positive uint32 (numeric string or number), and nonblank measured_success_metrics. Optional cost accepts nonnegative decimal with up to 16 whole digits and 2 decimal places; actual_time_days nonnegative uint32 whole days; date must be real YYYY-MM-DD with year >=1000; optional narrative fields must be strings when present. Backend rejects empty strings for numeric/date fields; frontend treats them as absent and normalizes before submission. Backend guards invalid request body. No maximum TEXT byte-length validation yet. Cost is preserved as decimal string when submitted; no invented zeros. Required measured metrics is an application-level decision. Date is validated for calendar validity, not restricted to the past.

Validation failures HTTP 400 `{error,errors}`. Duplicate outcome ID ER_DUP_ENTRY -> 409 errors.outcome_id. ER_NO_REFERENCED_ROW_2 maps named mission/pair FK constraints to 400 field errors mission_id/pair_id, generic 400 fallback. DELETE handles ER_ROW_IS_REFERENCED_2 as 409. Other failures logged server-side and generic 500. No application auth, audit, optimistic concurrency or transactional mutation/readback yet. Confirm Missions and Synergies DELETE return appropriate 409 for newly referenced parents; MySQL itself enforces referential restrictions.

### Service, context and navigation

`client/src/services/outcomesService.js`: relative `/api/outcomes`, named getAllOutcomes/getOutcomeById/updateOutcome/createOutcome/deleteOutcome exports, POST/PUT JSON and Error.validationErrors from server errors, DELETE parses JSON; no extra association endpoints.

`client/src/contexts/OutcomesContext.jsx`: named OutcomesContext/OutcomesProvider. States outcomes=null, loading=true, error=null, individualOutcome=null, outcomeLoading=false, outcomeError=null, saving=false, deleting=false; loaded derived from non-null collection. refreshOutcomes on mount. getOutcome(id, forceRefresh=false) uses matching cached detail only when not forced, otherwise fetches and returns detail or null on error. saveOutcome sets individual and merges collection by id using map; addOutcome appends full joined response if collection loaded; removeOutcome filters and clears matching individual. Mutation errors propagate, flags reset in finally. Mixed summary/detail rows, collection ordering after mutations, duplicate initial fetches, stale overlapping requests and cross-provider invalidation remain deferred.

`client/src/hooks/useOutcomes.js` default export consumes OutcomesContext and throws outside provider. Latest App provider nesting: SolutionsProvider > SynergiesProvider > MissionsProvider > OutcomesProvider > SettingsProvider > BrowserRouter. No direct provider coupling. Four routes: `/outcomes`, `/outcomes/add`, `/outcomes/:outcomeid`, `/outcomes/:outcomeid/edit`. Use internal numeric IDs. Navbar NavLink to `/outcomes` with end, following existing navigation conventions. No new dependencies.

### Pages and forms

`AllOutcomes.jsx`: refresh on page mount to retrieve current joined names. Scrollable Bootstrap table with Outcome ID, Mission (linked name/code), Synergy Pairing (linked pair code and both solution names), Actual Cost, Actual Time, Date Completed, Actions. Null values display Not recorded, zero remains valid, USD formatting and day/days labels, date shown directly from API. Eye/pencil/trash buttons, Add Outcome link, empty-state row. Standard Bootstrap Modal with static backdrop, refs, dispose, Cancel/Close, async delete and spinner; confirmation displays mission and pairing and clarifies no parent records are deleted. Named Modal import inherits the Popper dependency requirement.

`ViewOutcome.jsx`: force refresh via getOutcome(outcomeid,true), guard cached record against route ID, breadcrumb and edit link. Four responsive cards, retained across View/Edit/Add: General Information & Associations (bi-link-45deg), Actual Performance (bi-graph-up), Measured Results (bi-clipboard-check), Coefficient Updates & Notes (bi-file-text). First/last full width, middle two side by side at lg and above, stacked on mobile. Mission and synergy panels with links, current gamma signed four decimals and sign colors, evidence score four decimals or unknown; linked solution panels with code/center and responsive relationship arrows. Current linked details explicitly distinguished from historical measurements. Prominent cost/time, date-only string, text preserved with pre-wrap and text-break. USD formatting via Number may lose precision for exceptionally large amounts; persisted decimal string unaffected. Coefficient notes are informational only.

`EditOutcome.jsx` and `AddOutcome.jsx` consume useOutcomes, useMissions and useSynergies; alias loading/error flags and refresh both association collections on entry. No extra client joins: dropdown options use existing collections, internal IDs as values, mission name/code and pair code/solution names as labels. Selected mission shows country/region/code; selected synergy shows current gamma/evidence plus live associated solutions preview. Related record links open new tabs to preserve draft. Edit forces detail refresh, structuredClone draft with both FK values normalized to strings, JSON.stringify dirty comparison, route ID guard, Cancel restores persisted state. Add initializes empty text/selection and null optional cost/time/date; warns and links to Add Mission/Add Synergy when prerequisite collection empty. Both use explicit JSX, handleChange, per-field error clearing, noValidate, disabled fieldset during saving, responsive action buttons and success/error notifications. Validate selected IDs against loaded collections in addition to validator; API is authoritative. Explicit payload includes only writable fields (plus internal id for PUT), Number FKs and actual_time_days, cost retained as string, blank cost/time/date -> null, optional text preserved. Edit resets draft from persisted response without clearing success alert; Add resets form and stays on page, with View Outcome link in success notification. No automatic changes to associated records. Null vs empty input can trigger dirty comparison even when semantically equivalent; stale requests and unsaved navigation protection remain inherited limitations.

### Acceptance and next commit

Developer explicitly stated testing is done on December 5. Record local acceptance without claiming each individual test or production build was independently observed. Prior regression checklist covered list/detail/links, edit/save/cancel, dropdown changes, create full/minimal record, duplicate ID, invalid numeric inputs, zero vs null, date stability, referenced parent deletion restriction, outcome-only deletion, responsive layout and npm run build. Review any unverified checks as needed. Suggested local commit: `Complete outcomes CRUD management`. Review diff/status and run production build if not already done. No deployment authorized; do not import 005 on GoDaddy yet. When authorized, backup and inspect hosted schema, apply missing migrations in dependency order 002–005 as applicable, confirm committed seed visibility from separate connection, verify parents and joined results and check access controls. Earlier deployment and dependency verification still outstanding.

## Chapter 7 — Dimension Scores and Solutions normalization (December 5, 2026)

**Accepted locally:** developer reported the final spot-check/testing done and requested README, commit and GoDaddy deployment preparation. No independent runtime, Git or hosted verification was performed. The existing README and supplied SQL files were inspected for this update; the local JS repository was not available. Earlier chapter descriptions remain historical where superseded.

### Relational schema and source of truth

`007_create_dimension_scores.sql` introduces a shared profile table. Migration number 007 was selected by the developer because another step already exists; the content of 006 is not documented here. Each profile has an internal unsigned integer auto-increment primary key, exactly one nullable unsigned integer owner FK (`mission_id` to `missions.id` or `solution_id` to `solutions.id`), UNIQUE on each owner column and an exclusive-owner CHECK. Foreign keys restrict deletion of referenced entities by default. One current profile per entity, no automatic profile creation or version history. Owner is immutable in the PUT API. All eight scores are mandatory `DECIMAL(5,4)` with individual CHECKs 0–1:

| Vector order | Column |
|---:|---|
| 1 | spatial_extent_score |
| 2 | population_exposed_score |
| 3 | contaminant_severity_score |
| 4 | health_burden_score |
| 5 | infrastructure_capacity_score |
| 6 | cost_intensity_score |
| 7 | time_to_effect_score |
| 8 | synergy_potential_score |

Additional fields: `data_status VARCHAR(64) NOT NULL`, nullable `last_updated DATE`, nullable `notes TEXT`. Provenance is free text, not approval. All-zero profiles are permitted by storage but cosine similarity is undefined for zero-norm vectors; Dashboard policy is pending. No derivation from descriptive fields, automatic normalization, coefficient changes or invented values. Mission-specific toxicity, infrastructure and confidence assessment fields remain independent; baseline solution success rate remains a separate performance coefficient.

### Seed profiles

The supplied superscript contains 10 SAMPLE solution profiles and 3 DUMMY (client) mission profiles. The following are the seed values in the inspected SQL, in vector order above (not a new independent workbook validation). Last updated and notes are NULL for these profiles.

| Entity | Eight scores |
|---|---|
| S_W01 | .45, .40, .80, .35, .55, .50, .40, .55 |
| S_W02 | .25, .45, .40, .50, .40, .35, .30, .40 |
| S_E01 | .20, .25, .05, .05, .60, .60, .40, .50 |
| S_E02 | .15, .15, .05, .05, .50, .75, .80, .30 |
| S_E03 | .20, .25, .05, .05, .70, .40, .30, .35 |
| S_E04 | .35, .20, .45, .15, .65, .80, .75, .30 |
| S_E05 | .10, .15, .10, .10, .30, .45, .35, .25 |
| S_C01 | .25, .30, .10, .10, .35, .35, .40, .30 |
| S_T01 | .05, .10, .20, .40, .20, .50, .60, .20 |
| S_T02 | .15, .30, .02, .05, .30, .40, .35, .20 |
| M_UTAH | .65, .40, .80, .70, .30, .55, .50, .60 |
| M_BATT | .25, .20, .45, .30, .65, .40, .70, .50 |
| M_WATER | .70, .55, .75, .60, .35, .50, .45, .65 |

Seed resolves business codes to numeric IDs, inserts all profiles atomically and leaves existing owner profiles unchanged on duplicates. Missing owners fail the exclusive-owner CHECK. No Dashboard formula rows imported. Expected clean-seed counts: 13 total, 3 mission, 10 solution.

### API, state and UI

Mount `routes/dimensionScores.js` at `/api/dimension-scores` before API fallback. GET collection/detail, POST, PUT, DELETE follow standard patterns. Shared SELECT uses LEFT JOINs to missions and solutions, returns all scores and provenance, owner IDs, mission_code/name/country/region, solution_code/name/center and entity_type/code/name aliases; DATE_FORMAT last_updated to YYYY-MM-DD. Collection ordered by entity_type/entity_name. POST/PUT return joined persisted rows; update changes eight scores/status/notes and CURRENT_DATE only, checks submitted owner matches existing owner. Duplicate owner 409 field-specific, missing FK 400, invalid input 400, missing record 404; delete removes profile only. Backend and frontend default-export `validateDimensionScore.js` require exactly one valid positive uint32 ID, eight decimal scores 0–1 up to four places, nonblank data_status <=64, optional text notes. Frontend accepts empty association dropdown, submits unused FK NULL and preserves decimal strings.

`dimensionScoresService.js`: getAllDimensionScores, getDimensionScoreById, updateDimensionScore, createDimensionScore, deleteDimensionScore. `DimensionScoresContext.jsx` and `useDimensionScores.js`: standard collection/detail/loading/error/saving/deleting state; refreshDimensionScores, getDimensionScore(id,forceRefresh=false), saveDimensionScore(record), addDimensionScore(record), removeDimensionScore(id). Use persisted response for mutations. Provider nesting now SolutionsProvider > SynergiesProvider > MissionsProvider > OutcomesProvider > DimensionScoresProvider > SettingsProvider > BrowserRouter. Routes `/dimension-scores`, `/dimension-scores/add`, `/dimension-scores/:dimensionscoreid`, `/dimension-scores/:dimensionscoreid/edit`; Navbar includes Dimension Scores.

- AllDimensionScores: total/mission/solution counts, client-side type filter, linked owner name/code, provenance/date, eye/edit/delete, standard Bootstrap Modal. No aggregate score invented.
- ViewDimensionScore: owner link, eight four-decimal magnitude bars, provenance and notes. Blue mission, green solution; no desirability thresholds or ranking.
- EditDimensionScore: structuredClone draft, JSON comparison, read-only association, exact decimal text input with live bars, Save/Cancel, backend-managed date.
- AddDimensionScore: refresh owners and profiles, separate Sets exclude already-scored entities, mutually exclusive owner selection, preserve entered scores when switching type, empty initial scores, creation success link, reset. If all entities scored, display helpful navigation instead of empty form. Backend uniqueness remains definitive.
- ViewMission and ViewSolution now link to the profile's internal ID, independently of owner ID, or to generic Add page if missing. Add does not preselect owner. Profile retrieval failures do not hide unrelated entity details.

### Solutions JSON cleanup (supersedes Chapter 4 baseline)

Developer explicitly authorized removing `solutions.vector_components` and discarding its prior contents without migration. Updated `003_create_solutions.sql` and `superscript.sql` define 18 columns including id (17 non-ID columns), with no vector JSON field or `chk_solutions_vector_shape`. All ten seeds retain their other values. `dimension_scores` is the sole authoritative vector store. For an existing database only, if column and constraint still exist, use `ALTER TABLE solutions DROP CHECK chk_solutions_vector_shape, DROP COLUMN vector_components;` after checking SHOW CREATE TABLE. If no constraint, drop only column. A proposed 008 migration is not confirmed as a committed file; do not run unconditional DROP on a fresh schema. Developer uses full demo rebuild on GoDaddy, so no separate 008 there. The standalone 007 file may still contain a historical comment about keeping the old column; update that comment in the repository if present.

Replaced `routes/solutions.js`, backend and frontend `validateSolution.js`, ViewSolution, EditSolution and AddSolution. PUT now 16 writable fields plus id parameter; POST 16 parameters, 17 non-id columns including automatic last_updated. No JSON serialization or validation remains. Date defaults, success rate, cost, timelines and other descriptive fields remain. Edit/Add have six cards; View has seven including the new Dimension Scores card. Empty optional numeric/date values normalized to NULL by forms; direct API callers should send NULL (validator accepts empty strings but SQL may reject/coerce them). Existing app-required implementation_status can be NULL in seed data; fill in an appropriate known/provisional value when editing rather than inventing status. Solution delete restricts referenced records. ViewMission retains all original mission-specific fields and adds matching profile card. No new dependencies. Existing precision, duplicate fetch, stale cache/concurrency, date timezone, hard-delete and access-control limitations remain.

### GoDaddy demo deployment — current procedure

Developer states GoDaddy is currently reset and fully recreated for each release. This supersedes earlier incremental import instructions **for disposable demo data only**. Do not reset any database containing irreplaceable or live records. The inspected updated `superscript.sql` contains all six CREATE statements in dependency order, seven synergy seeds with explicit COMMIT, and no legacy vector references; it has no DROP statements. Its repository location is not verified. Expected clean counts settings 1, missions 3, solutions 10, synergies 7, outcomes 1, dimension_scores 13 (35 total). SQL execution not independently tested. Compare with local checked-in file before importing.

1. Review `git status`, `git diff`, and search active application code for legacy vector references. Ensure `@popperjs/core` is installed as a normal dependency and package-lock committed; prior GoDaddy Rollup failure fix remains unverified. Run `npm ci` if checking reproducibility and `npm run build` (Node 22.12+ target). Confirm local health and all CRUD. Check local SHOW CREATE TABLE solutions.
2. Commit `Complete Chapter 7 dimension scores and normalize solution vectors`; push main. Review secrets exclusion and intended SQL files. No git actions performed by documentation update.
3. Export/backup GoDaddy demo database, confirm target app/database and restrict preview access. Stop or avoid serving writes during reset. Drop only demo tables in reverse dependency order: dimension_scores, outcomes, synergies, solutions, missions, settings. Import updated superscript using autocommit, ensuring transaction commits and no errors. Verify six tables, row counts, absence of vector_components, profile owner counts, joined outcome and synergy data. Check visibility from a separate connection. Do not separately apply 008 on clean schema.
4. Pull latest main and rebuild/redeploy the GoDaddy preview. Confirm build/start logs, Node runtime, health and database health, all six collection endpoints, direct SPA routes, navbar/mobile, modals, profile navigation and disposable CRUD. Check preview wake after idle. If deployment fails preserve logs and restore backup if needed; do not publish publicly.

```sql
SELECT 'settings' AS table_name, COUNT(*) AS row_count FROM settings
UNION ALL SELECT 'missions', COUNT(*) FROM missions
UNION ALL SELECT 'solutions', COUNT(*) FROM solutions
UNION ALL SELECT 'synergies', COUNT(*) FROM synergies
UNION ALL SELECT 'outcomes', COUNT(*) FROM outcomes
UNION ALL SELECT 'dimension_scores', COUNT(*) FROM dimension_scores;
SHOW COLUMNS FROM solutions LIKE 'vector_components';
SELECT COUNT(*) AS total_profiles, COUNT(mission_id) AS mission_profiles,
       COUNT(solution_id) AS solution_profiles FROM dimension_scores;
```

## Chapter 8 — Dashboard and deterministic Correlator (December 6, 2026)

**Status:** developer reports the integrated local Dashboard is satisfactory after starting the server and client. Tara has the final word on presentation and suitability. Individual smoke-test results, numerical parity with Excel, automated tests, production build, Git commit/push and hosted Chapter 8 deployment are not separately confirmed. This is a demonstration baseline, not approval of the model or its dummy inputs for operational use.

### 8.1 — Mathematical specification and approved decisions

The governing requirement is **No unexplained numbers. No hidden assumptions. No black-box calculations.** Every computed result must be explainable with its equation, source records, inputs, numerical substitutions, intermediate values, settings, rounding and warnings. All Correlator business mathematics lives in one pure backend module, `utils/correlatorMath.js`; Express orchestrates data retrieval, React formats and visualizes results, and future AI consumes approved results rather than inventing them.

The developer approved the following rules on December 6:

1. Use cosine similarity, not weighted dot product. Construct the eight-dimensional vectors from relational `dimension_scores` records in the documented dimension order.
2. Only Solutions associated with the Mission through its comma-separated `relevant_solutions` codes and meeting the relevance cutoff are eligible. All Missions and Solutions remain visible in the consolidated Dashboard.
3. Missing synergy coefficients contribute zero under the sparse lattice rule but must display as **Missing**, distinct from explicitly recorded zero. Preserve signed coefficients.
4. Preserve negative computed values; flag invalid shares or probabilities and identify inputs/model rules to review. Do not clamp or silently repair results.
5. Missing/invalid vectors or zero magnitude produce unavailable cosine similarity (`null`).
6. No eligible Solutions means an empty selected mix, not fabricated results.
7. Required missing inputs make affected metrics unavailable; incomplete eligibility makes aggregate results unavailable. Keep diagnostic traces.
8. Use `solutions.dummy_cost_usd` as the provisional cost input; Mission input cost is N/A (its aggregate projected cost is a separate metric).
9. Use `settings.dependency_delay` in days, currently applied once to the maximum selected typical duration; no inferred dependency graph.
10. Preserve the original cost-multiplied efficiency formula, with units USD/day; higher does not automatically mean better cost efficiency.
11. Residual gap is `1 - overall success probability` (not an independent multi-dimensional gap estimate).
12. Display up to six decimal places; retain unrounded intermediate values and distinguish Missing, N/A, Unavailable and explicit zero.

### 8.2 — Calculation engine and trace contract

The provided `correlatorMath.js` attachment was inspected during this README update. It is pure ES-module JavaScript with no framework, database, network or display-rounding dependencies. The local repository copy was not independently inspected. Its named exports are `DIMENSIONS`, `constructVector`, `calculateCosineSimilarity`, `filterRelevantSolutions`, `calculateSynergyAdjustments`, `normalizeShares`, `calculateSuccess`, `calculateTotalCost`, `calculateTotalTime`, `calculateEfficiency`, `calculateResidualGap`, `calculateCircleData`, `calculateCorrelation`.

For Mission vector P and Solution vector S_i, selected set I, baseline success s_i, provisional cost c_i, typical time t_i, synergy Gamma_ij, cooperativity k, shared fraction delta_shared and configured delay d:

```text
1. P, S_i = ordered 8-dimensional scores in [0,1]
2. alpha_i = dot(P,S_i) / (norm(P) * norm(S_i))
   Select associated Solutions with alpha_i >= relevance_cutoff.
3. b_i = alpha_i + sum_(j in I, j != i)(Gamma_ij * alpha_j)
   beta_i = b_i / sum_(k in I)(b_k)
4. Success = 1 - product_(i in I)((1 - s_i * beta_i)^k)
5. Total Cost = sum_(i in I)(c_i * beta_i * (1 - delta_shared))
6. Total Time = max_(i in I)(t_i) + d
7. Efficiency = sum_(i in I)(beta_i * s_i * c_i) / Total Time
8. Residual Gap = 1 - Success
   Circle: sector share = beta_i; chord strength = abs(Gamma_ij)
```

Settings source: singleton `settings` id 1 (`relevance_cutoff`, `cooperativity_exponent`, `shared_cost_fraction`, `dependency_delay`). Vector source: one `dimension_scores` profile per owner, not legacy JSON. Synergy pairs are unordered/symmetric; use selected pairs only; missing pair or null coefficient has applied gamma zero. Time uses `time_to_effect_days_typical`. Missing/invalid required metric inputs are tracked per metric; total time can be independently calculable even when normalization fails. Zero normalization denominator and zero efficiency denominator are unavailable. Finite out-of-domain values are retained with warnings rather than clamped.

`calculateCorrelation({ mission, solutions, dimensionScores, synergies, settings })` returns `{ mission, settings, displayPrecision, status, candidates, solutions, metrics, circle, warnings }`. `candidates` currently contains **associated Solutions only**, including those excluded by cutoff; `solutions` contains selected rows. Candidate rows retain IDs, source inputs, vector and `similarityTrace`; selected rows additionally retain `synergyAdjustment`, `rawShare`, `beta`, `synergyTrace`, `normalizationTrace`. Each calculation trace has `formula`, `inputs`, `intermediate`, `result`, `status`, `reason`. Settings inside engine output use camelCase. Metrics keys: `success`, `totalCost`, `totalTime`, `efficiency`, `residualGap`. Overall status: `calculated`, `incomplete`, `invalid_shares`, `empty`. Eligibility and metric validity are separate. Warnings carry code/message and relevant IDs/fields where available. Circle has `{available, sectors, chords, reason}`; sectors carry `solutionId`, `solutionCode`, `name`, `share`; chords carry `sourceId`, `targetId`, `synergyId`, `gamma`, `status`, `strength`.

### 8.3 — Excel comparison (pending)

Reference workbook: `Earth_Based_Solutions_Correlator_Report_Tables_2026113001.xlsx`, Dashboard columns A–R. Prior inspection established ten Solution rows (2–11) and a selected Mission row (12); formulas also reference controls/helpers beyond R. Columns: A ID, B name, C cosine, D cutoff/relevance flag, E kept match, F synergy adjustment, G raw share, H normalized mix, I success rate, J cost, K time, L required-input completeness, M success factor, N cost term, O efficiency term, P time used, Q missing inputs, R warning line. Do not assume cached Excel results are authoritative or use the workbook's partial-result fallbacks in place of approved missing-data rules.

Important remaining parity question: the written algorithm and worksheet calculate raw similarity for all Solutions before eligibility filtering, whereas the supplied engine computes similarity only for associated Solutions. The current API/UI lists non-associated rows with no calculated relevance. Confirm with Tara whether all raw matches must be shown (without granting eligibility), then revise the engine and API together if needed. The selected Mission self-match row and exact A–R presentation also require review; current UI uses aggregate entity table plus a separate Mission–Solution ledger rather than reproducing the worksheet literally. SQL seed values and workbook source values must be matched before comparing numerical results. No numerical parity pass claimed.

### 8.4 — Read-only Dashboard API

Developer explicitly rejected a mission-only drilldown: Missions and Solutions are equal Dashboard entities. Use three endpoints, registered through `app.use("/api/dashboard", dashboardRouter)` in `index.js` (import `./routes/dashboard.js`). Earlier proposed `/api/dashboard/:missionid` is superseded.

| Endpoint | Response |
| --- | --- |
| GET `/api/dashboard` | `{calculatedAt, displayPrecision, settings, missions, solutions, records}`; all Mission calculations performed, consolidated entity records plus individual Mission/ Solution arrays |
| GET `/api/dashboard/mission/:missionid` | `{calculatedAt, entityType, displayPrecision, mission, settings, solutions, calculation}`; full Mission trace, all Solutions including non-associated records |
| GET `/api/dashboard/solution/:solutionid` | `{calculatedAt, entityType, displayPrecision, solution, settings, synergies, missionResults, correlations, warnings}`; fixed Solution inputs and associated Mission-specific contributions/full traces |

`routes/dashboard.js` retrieves a fresh consistent read-only REPEATABLE READ snapshot of missions, solutions, dimension_scores, synergies, and settings, commits, closes connection, then invokes the engine. On failure, roll back if necessary and return error JSON. No caching (`Cache-Control: no-store`). Internal unsigned INT IDs validated; invalid IDs 400, nonexistent records 404, missing singleton settings/server failures 500. The route does no Correlator calculations. Enrich source rows with `entityType`, `entityCode`, `entityName`, `cost`, `costStatus`, `dimensionScore`. Mission rows have `calculationStatus`, `metrics`, `selectedSolutions`, `warnings`. Solution rows have `missionResults` and recorded `synergies`. Participation statuses: `selected`, `excluded`, `unavailable`, `not_associated`; association currently inferred from candidate presence. Solution contributions extract existing success factor, cost term, maximum duration/determining IDs, and efficiency numerator term, not newly calculated values. Overall success and residual gap belong to a Mission, not an individual Solution. All endpoint responses use fresh inputs, so timestamps may differ between list and detail.

`dashboard.http` (local REST Client file, ignored by Git under existing `*.http` rule) exercises the list, 3 seeded Mission details, 10 seeded Solution details, invalid IDs (nonnumeric, zero, negative, fractional, overflow), missing IDs, source data endpoints, and fresh reload after changing settings/coefficients. Seed IDs assume original insertion order; verify actual IDs. Seed associations: M_UTAH and M_WATER each S_W01/S_W02; M_BATT S_E01/S_E02/S_E05. Solutions without associations still accessible. No individual REST test results recorded in this update.

### 8.5–8.8 — React service, Dashboard, detail pages and circle

`client/src/services/dashboardService.js` exports `getDashboard()`, `getMissionCalculation(missionId)`, `getSolutionCalculation(solutionId)`, using fetch GET, `cache: "no-store"`, JSON error handling. No Dashboard context, provider, hook, localStorage or persistent cache: each page mounts and retrieves fresh data, with local loading/error/refresh state. Unexpected non-JSON errors may surface as parsing errors.

| Frontend route | File under `client/src/` |
| --- | --- |
| `/dashboard` | `pages/DashboardPage.jsx` |
| `/dashboard/mission/:missionid` | `pages/dashboard/ViewMissionCalculation.jsx` |
| `/dashboard/solution/:solutionid` | `pages/dashboard/ViewSolutionCalculation.jsx` |

Register all three in `App.jsx`; Navbar Dashboard NavLink `/dashboard` deliberately has no `end` so it stays active on detail pages. No additional dependencies selected.

- Dashboard: responsive Bootstrap summary counts, settings, timestamp, refresh, search/type filters, consolidated table (composite React key `${record.entityType}-${record.id}`), separate full associated Solution–Mission correlation ledger, warnings and mathematical detail links. Mission metrics and Solution baseline inputs are distinguished; no universal Solution relevance or beta. Table filters apply to consolidated table only. Numerical display normally uses normalized decimals and max six decimal places.
- Mission detail: source record links, vector components, all Solution eligibility rows with associated-only toggle, lattice/normalization table, per-Solution traces, aggregate metric cards, native `<details>` explanations, substitutions assembled as strings from backend values, warnings, source data and circle. Recalculate reloads data. Negative shares and invalid results retained. No React evaluation of equations.
- Solution detail: fixed source inputs and dimension profile, recorded synergies separate from applied synergies, associated Mission ledger, per-Mission cosine/normalization traces, success factor, cost and time contribution and efficiency numerator, aggregate Mission metrics for context, warnings/source links. An unassociated Solution currently displays stored dimension scores but no constructed vector because API only supplies vectors through associated Mission traces. Consider returning `constructVector` directly from backend if Tara expects a vector for every Solution. Shared trace presentation helpers are currently duplicated between detail pages; refactoring is optional, not a second math implementation.
- `client/src/components/dashboard/CorrelationCircle.jsx`: native responsive SVG; backend beta determines arc size; backend absolute gamma determines relative chord thickness, positive solid green and negative dashed red; controls filter chord signs, select sector/chord, show source links. Missing/explicit-zero pairs have no chord but remain distinguishable in relationship table. Zero-share sectors remain in legend; 100% sector rendered as full ring. Invalid/unavailable circle data displays warning, raw backend data accessible via details. Geometry and formatting only on client. Widths scale relative to strongest visible chord, so filtering may change visual thickness without changing gamma. Zero-share endpoints do not draw chords. Circle integration in `ViewMissionCalculation.jsx` uses `import CorrelationCircle from "../../components/dashboard/CorrelationCircle.jsx";` (developer briefly changed to same-directory import then reverted). Pass `circle={calculation.circle}` and `precision={precision}`, key by Mission ID and timestamp to reset selections on recalculation.

### 8.9 — Local acceptance and remaining release checks

December 6: developer started server/client and reported the result satisfactory; Tara will make the final decision. Do not treat that as independently verified completion of every regression or acceptance of numerical outputs. No Chapter 8 schema change or new dependency was planned. Current README documents supplied code/decisions, not a fresh clone of the private repository.

Before release: inspect actual Git diff and version in package.json; run production build; verify direct SPA routes, mobile horizontal scrolling, source navigation/edit links against actual App routes, both detail endpoints, associated/excluded/unassociated rows, missing vs explicit zero vs negative gamma, zero magnitude, cutoff boundaries, unknown association codes, zero denominator, empty mix, missing costs/times/success rates, negative raw and normalized shares, invalid probabilities, and circle rendering. In particular, circle availability in supplied engine checks beta ranges but does not explicitly reject negative raw shares with otherwise valid beta; review alongside sector-sum validation and diagnostic warnings. Verify all trace fields against real API responses. Unit-test pure engine and independently compare matched inputs to Excel before declaring numerical validation. Obtain Tara's UI/model feedback and correct any gaps without silently changing approved equations. Commit/push and deploy to restricted GoDaddy demo only after appropriate checks; Chapter 7 disposable-demo reset procedure applies only if database reset is necessary and authorized. Chapter 8 itself does not require a reset.

Security, authentication, dual approval, audit, approved-data filtering, production cost modeling, outcome-driven coefficient update and AI integration remain future work. Do not expose unrestricted administrative endpoints publicly.

### 8.10 — Visual Analytics extension (December 6, 2026)

**Purpose and status.** Developer requested additional visual impact for Tara's mobile-first demonstration after accepting the base Dashboard locally. All twelve chart implementations, shared card, gallery page and routing snippets were supplied. The developer then said “lets give it a shot” and subsequently requested the README update. Treat this as progression to documentation, not a recorded pass of every runtime check. No source checkout, package manifest inspection, local compilation or browser testing was performed in this README update. The available prior README and `correlatorMath.js` were inspected; the latter confirms the intermediate trace names documented below. The live API and current repository must still be verified. Version 0.5.0 reflects the developer's reported npm output; no version bump is implied.

#### 8.10.1 — Dependencies

From repository root:

```sh
npm install recharts react-is@19.3.1
npm ls recharts react-is
```

Developer reported Recharts 3.11.3, react-is 19.3.1 deduplicated, React/React DOM 19.3.1 and React Router DOM 7.18.7. Keep runtime and build packages in regular `dependencies`, commit package.json and package-lock.json, verify hosted Node 22 compatibility. No CDN, external chart scripts, new database migration, backend endpoint or AI component required by the supplied design.

#### 8.10.2 — Shared ChartCard

`client/src/components/dashboard/ChartCard.jsx` is chart-library independent. Props: `title`, `subtitle`, `icon`, `description`, `explanation`, `warning`, `controls`, `children`, `height` (default 320), `available`, `unavailableReason`, `sourceData`, `sourceColumns`, `sourceDescription`, `detailUrl`, `detailLabel`. Bootstrap card with header, controls, fixed-height visualization region, plain-language interpretation, warning, expandable source table and optional React Router detail link. Source columns use `{key,label,className,format}` with formatter `(value, record)`, rows keyed by `rowKey`, `id` or index. Missing inputs must not be represented as zero. Keep source tables accessible even when the visualization cannot render. Distinguish Missing, Unavailable, N/A and explicit zero. Check fixed chart heights and wrapping at mobile widths; use natural layout or independently scrollable regions if content exceeds reserved height.

#### 8.10.3 — Chart inventory and API mappings

All filenames below are in `client/src/components/dashboard/charts/`. Props use `missions`, `solutions`, `settings` from the one Dashboard snapshot and optional `precision` (default 6). The chart components do not fetch data. Recharts renders charts 1–11; chart 12 uses a native HTML table and buttons. No new business equations in React.

| # | Component | Visualization and inputs | Required collections |
| --- | --- | --- | --- |
| 1 | `SolutionDistributionChart.jsx` | Donut; count by `center`, unspecified group for missing center, descriptive shares | solutions |
| 2 | `SolutionSuccessRateChart.jsx` | Horizontal bars; `baseline_success_rate_s_i`, fixed 0–1 domain; center colors | solutions, precision |
| 3 | `SolutionCostChart.jsx` | Horizontal bars; provisional `dummy_cost_usd`, zero-based USD axis | solutions, precision |
| 4 | `SolutionCostSuccessChart.jsx` | Scatter; cost vs baseline success, uniform point size, center colors; overlapping points not jittered | solutions, precision |
| 5 | `DimensionProfileChart.jsx` | Radar; independent Mission/Solution selectors, eight `dimensionScore` fields in canonical order, fixed 0–1 radius; existing alpha when returned | missions, solutions, precision |
| 6 | `SolutionRelevanceChart.jsx` | Horizontal bars; Mission selector, `calculation.alpha`, backend eligibility colors, cutoff reference line, selected-only filter | missions, solutions, settings, precision |
| 7 | `ImplementationMixChart.jsx` | Donut; selected `calculation.beta`, intermediate relevance/synergy/normalization values, zero shares in legend | missions, solutions, precision |
| 8 | `MissionSuccessChart.jsx` | Stacked horizontal bars; `metrics.success.result` and `metrics.residualGap.result` | missions, precision |
| 9 | `MissionCostChart.jsx` | Horizontal bars; `metrics.totalCost.result`, shared cost setting and contribution terms | missions, settings, precision |
| 10 | `MissionDurationChart.jsx` | Stacked bars; backend maximum duration plus applied dependency delay, total days and determining Solutions | missions, solutions, settings, precision |
| 11 | `MissionEfficiencyChart.jsx` | Teal bars; `metrics.efficiency.result`, numerator, duration denominator, contribution terms; USD/day | missions, solutions, precision |
| 12 | `SynergyMatrixChart.jsx` | Symmetric heatmap; recorded signed gamma, evidence, missing/zero/invalid/self states; pair selectors and source filter | solutions, precision |

**Field mappings confirmed in available mathematical engine:**

- Selected rows: `alpha`, `synergyAdjustment`, `rawShare`, `beta`, `normalizationTrace.intermediate.denominator`. `solution.missionResults[]` is the documented API wrapper: match `missionId`, use `selected`, `missionAssociated`, `calculationStatus`, `calculationReason`, and `calculation`. Unassociated Solution relevance is currently N/A; do not calculate it in the frontend.
- Cost metric: `intermediate.terms[]` entries `{solutionId, weightedCost, contribution}`. Shared cost setting `settings.shared_cost_fraction` (camelCase fallback `sharedCostFraction`).
- Time metric: `inputs.dependencyDelay`, `inputs.rows[]` entries include `solutionId`, `solutionCode`, `timeDays`; `intermediate.maximum`, `intermediate.determiningSolutionIds`. Total is maximum typical selected Solution duration plus configured delay once. No critical-path scheduler.
- Efficiency metric: `inputs.totalTime`, `intermediate.numerator`, `intermediate.terms[]` entries `{solutionId, contribution}`. Numerator is sum of beta * baseline success * provisional cost; no direct shared-cost adjustment. Zero denominator is undefined. Higher USD/day is not inherently better or more cost-effective.
- Each metric is a trace with `status`, `reason`, `formula`, `inputs`, `intermediate`, `result`. Overall Mission status does not guarantee availability of every metric.
- Matrix reads `solution.synergies[]`, deduplicates by unordered internal IDs `solution_i` and `solution_j` (fallback to owner ID and `otherSolutionId`). Uses `pair_id`, `gamma_ij`, `evidence_type`, `evidence_strength`, `conditions_under_which_valid`, `last_updated`, `notes`. Live wrapper and evidence fields still require integration verification.

**Presentation and safeguards:**

- Center colors for Solution portfolio; blue Mission and green Solution radar; green selected and orange excluded relevance; red dashed cutoff; distinct colors per donut Solution; green success and slate residual; blue cost; blue maximum time and purple delay; teal efficiency. Color is presentation, not validation.
- Radar omits incomplete polygons but can show one complete profile; all-zero scores are recorded but cosine is undefined. Independent selectors may compare unassociated entities; visual similarity is not an eligibility decision.
- Implementation donut requires overall calculated status, complete selected ledger, shares in [0,1], sum within absolute 0.000001 of 1. No clamp, absolute value or renormalization. Zero-share records retained. Success/gap stack requires valid complementary values with same tolerance. Duration stack checks returned components equal returned total. These are visualization integrity checks, not alternate model equations.
- Cost, time, efficiency charts preserve negative/invalid/unavailable values in source tables, omitting them from valid bars. Zero values remain valid when defined. All costs are provisional USD, durations days, efficiency USD/day. Do not imply procurement budget, guaranteed success, actual project schedule, ROI or mission priority. Overall status and individual metric availability must remain distinct; review whether conservative chart gating of `invalid_shares` hides otherwise useful metric traces.
- Source table displays actual values, not invented demo values; previews in the chat were illustrative, not runtime screenshots or verified numerical outputs. The matrix's original seed coefficient example is five positive, one negative, one explicit zero across 45 possible pairs (7/45 = 15.56% coverage, 38 missing). Coefficient coverage is not evidence strength. Matrix color intensity relative to maximum absolute observed gamma, not a fixed normalized gamma range; diagonal N/A, missing dashed, explicit zero gray. Pair selection highlights both orientations. Native buttons support keyboard/touch. Matrix is O(n^2); consider pagination/virtualization only if scale warrants it.

#### 8.10.4 — Gallery page

`client/src/pages/dashboard/DashboardChartsPage.jsx` imports all twelve chart components and `getDashboard()` from `../../services/dashboardService.js`. Page-local `dashboard`, `loading`, `error`, `refreshVersion` state; no Context or persistent cache. Effect loads snapshot on mount and refresh, validates missions/solutions arrays, ignores obsolete responses after cleanup. Cleanup does not abort HTTP. Refresh clears previous snapshot and remounts charts (selectors/filter state reset). StrictMode may issue two development mount requests; one logical snapshot per successful load. All charts use the same response, no individual API calls. Display timestamp in browser-local timezone, precision capped at six decimal places, read-only settings, entity counts, calculated Mission count and 12 visualization types. Empty collections and incomplete calculations get explicit notices; error state includes retry. A calculated Mission count is not proof of complete metric availability.

Four sections in order: Solution Portfolio (4), Mission and Solution Relationships (3), Mission Performance (4), Synergy Lattice (1). Navy-to-teal hero, breadcrumb, Back to Dashboard, Refresh Analytics, section jump cards, Back to Top and mathematical transparency footer. Standard columns `col-12 col-xl-6` (two columns from 1200px); radar and matrix `col-12` at every width. Respect reduced motion for scrolling. All charts mount together; optimize only if actual performance requires it.

#### 8.10.5 — Routing and navigation

Register in `client/src/App.jsx` alongside existing Dashboard routes:

```jsx
import DashboardChartsPage from "./pages/dashboard/DashboardChartsPage.jsx";
// Inside the existing Routes block:
<Route path="/dashboard/charts" element={<DashboardChartsPage />} />
```

Add to existing Dashboard header actions in `client/src/pages/DashboardPage.jsx`:

```jsx
<Link to="/dashboard/charts" className="btn btn-primary">
    <i className="bi bi-bar-chart-line me-2" aria-hidden="true" />
    Visual Analytics
</Link>
```

No separate Navbar entry or Provider. Existing Dashboard NavLink without `end` remains active on subroutes. Preserve all existing App routes and Provider order. Existing Express SPA fallback should serve direct visits to `/dashboard/charts` after production build. The above snippets were supplied, not verified against current local App.jsx.

#### 8.10.6 — Acceptance and integration checklist

Run separate terminals `npm run dev:server` and `npm run dev:client`, open http://localhost:5173/dashboard/charts, then `npm run build` from repo root. Check:

- [ ] Startup, route and Dashboard button; direct route reload and back navigation.
- [ ] All twelve charts render; no console errors or React duplicate-key warnings; verify expected layout at phone, tablet and desktop widths.
- [ ] Compare all Mission metrics and selected Solution coefficients to `/api/dashboard` and existing detail pages; inspect actual trace fields.
- [ ] Exercise Mission/Solution selectors, cutoff reference, selected-only filter, donut zero/invalid share handling, matrix symmetric selection and all source filters.
- [ ] Verify missing/zero/negative/invalid values, empty collections, zero time, incomplete selection, zero vectors and error/retry/refresh. Verify source tables remain accessible when charts are unavailable.
- [ ] Verify all record/detail links and source data against actual route paths; check mobile overflow and keyboard interaction.
- [ ] Run production build and verify Express-served SPA routes; check bundle size and host runtime compatibility.
- [ ] Obtain Tara's feedback and complete independent Excel parity checks before asserting numerical validation.

**Known cleanup/review items from supplied code (not observed runtime failures):** `ImplementationMixChart.jsx` uses a mapped index to distinguish its two beta columns; the percentage column is index 6, not 7 in the supplied array. Set its key directly to `betaPercentage` and remove the index-based rewrite to avoid duplicate keys and correctly consume the already prepared percentage value. Remove unused `Legend` import there and unused `MissionEfficiencyList` helper if lint requires it. MissionSuccess tooltip inline borderColor includes `!important`, which React inline styles do not support; replace with a valid border style if needed. Verify fixed-height regions containing persistent result lists or legends do not overflow. Matrix duplicate records are deduplicated first-wins under the database's unordered uniqueness constraint; if inconsistent duplicate payloads arise, surface conflict rather than silently treating them as authoritative. Review chart metric-status checks and selected-ledger consistency with actual API. These are proposed integration corrections, not changes applied to the JSX files in this README update.

#### 8.10.7 — Documentation, commit and deployment

README updated December 6. Suggested commit message: `Add responsive Visual Analytics gallery with twelve Correlator charts`. Review `git status`, `git diff`, package version and lockfile, run build, commit/push when satisfied, then deploy restricted GoDaddy demo as appropriate. No database reset is needed for Visual Analytics itself. Do not claim hosted deployment or Tara approval without confirmation. Security/authentication, dual approval, audit, AI, real-data validation and numerical parity remain pending. Preserve prior mathematical decisions; any proposed equation change requires explicit approval.

## Chapter 9 — Mathematical verification and correlation sensitivity (December 8, 2026)

**Status:** implementation instructions supplied for 9.1–9.4.8; developer accepted the Mission audit presentation, supplied revised Solution and Dashboard route source for review, and requested a commit message and README. Integration testing, mathematical acceptance, actual Git commit/push and Chapter 9 hosted deployment are not confirmed. Do not infer a new package version. This section supersedes the earlier Settings implementation examples and December 6 next-step plans wherever they conflict.

### Client requirements and acceptance scope

Tara's feedback, as summarized in the development conversation, endorses the single deterministic backend engine and the sequence: vectors → cosine relevance → lattice relaxation/normalization → nonlinear success → cost → time → efficiency → residual gap. The twelve charts use the same backend results. She requests configurable and versioned cooperativity exponent, shared-cost fraction and relevance threshold, explicit provisional-data identification, and a complete numerical audit. Versioning the dependency delay as well is an engineering recommendation adopted for this implementation, not a separately stated client requirement. Obtain the original client message before quoting it verbatim.

Required mathematical checks:

- Raw implementation share: `beta_raw_i = alpha_i + sum_j(Gamma_ij * alpha_j)` for other selected Solutions; normalized `beta_i = beta_raw_i / sum(beta_raw)`.
- Missing pair coefficient contributes zero in the sparse lattice but remains distinct from an explicitly recorded zero; do not silently impute other missing inputs.
- `Success = 1 - product_i((1 - s_i * beta_i)^k)`; `Residual Gap = 1 - Success`. No hidden factors, clamping or frontend recomputation.
- Audit raw alpha, applied Gamma and contributions, raw and normalized beta, weighted success, base, powered factor, running product and final success/residual gap. Preserve full numerical precision internally, up to six decimal places for ordinary display.
- A perturbation of one symmetric Gamma changes the raw shares of its two endpoints in this one-pass model; normalization can change every selected beta. Increasing a Gamma or removing a Solution does not guarantee a particular direction of change in aggregate success.

### 9.1 — Mathematical engine running-product audit

Only `utils/correlatorMath.js` owns Correlator mathematics. Replace its existing `calculateSuccess(rows, k)` function, not the Dashboard route. The intended implementation retains `aggregate`, `finite`, formula, required inputs and missing-input behavior:

```javascript
export function calculateSuccess(rows, k) {
    return aggregate(
        "Success = 1 - product_i((1 - s_i * beta_i)^k)",
        rows, { cooperativityExponent: k }, ["beta", "successRate"],
        () => {
            const initialProduct = 1;
            let runningProduct = initialProduct;
            const terms = rows.map((r, index) => {
                const weightedSuccess = r.successRate * r.beta;
                const base = 1 - weightedSuccess;
                const factor = finite(base ** k);
                const previousProduct = runningProduct;
                runningProduct = previousProduct === null || factor === null
                    ? null : finite(previousProduct * factor);
                return { solutionId: r.id, weightedSuccess, base, factor,
                    step: index + 1, previousProduct, runningProduct };
            });
            const product = runningProduct;
            return { terms, initialProduct, product,
                result: product === null ? null : 1 - product };
        },
        k === null ? "Missing or invalid cooperativity exponent." : null
    );
}
```

The available standalone `correlatorMath.js` attachment is the older Chapter 8 version, lacking the new running-product fields; verify the actual repository has the replacement. The old attachment's `aggregate` exposes `inputs.rows` with `solutionId`, `solutionCode`, `beta`, `successRate` for the success trace, which supports the new UI lookup. Multiplication order is the engine's evaluation order, not physical implementation/dependency order. Unavailable products must remain unavailable.

### 9.2–9.3 — Mathematical detail pages

- `client/src/pages/dashboard/ViewMissionCalculation.jsx`: `SuccessProductAudit({ calculation, precision })` uses the success metric's `inputs.rows`, `intermediate.terms`, `initialProduct`, `product` and residual gap. Place its invocation immediately after the `MathTrace` titled `Complete Mathematical Breakdown` inside the aggregate metric loop, conditional on `name === "success"`, before the efficiency-specific section. The developer reported satisfactory appearance. The uploaded source preceding that final insertion contained two Correlation Circle cards; cleanup is separate from this chapter.
- `client/src/pages/dashboard/ViewSolutionCalculation.jsx`: within `MissionContributions`, construct `successProductSubstitution` only when previousProduct, factor and runningProduct are non-null; show Running Product card immediately after Success Factor and before Cost Contribution. Includes multiplication step, prior/current factor/product, string substitution, unrounded audit details and unavailable metric warning. Latest supplied source (2,121 lines) contains both additions. Existing generic `TraceValue` also renders new properties automatically. No client-side math. Contributions are rendered only for selected Solutions.
- `routes/dashboard.js`: `getMetricContribution` finds the complete backend intermediate term by `solutionId`; `buildSolutionContributions` passes it unmodified as `success.term`. Latest supplied route confirms this. A misplaced copy of `calculateSuccess` was removed from the route; verify the correct copy is present in the engine.

### 9.4 — Settings versioning

Keep the singleton `settings` table as the current configuration. Add `version INT UNSIGNED NOT NULL DEFAULT 1` with positive check; append full immutable-by-API configuration snapshots in `settings_history`. The initial snapshot records existing values, not necessarily defaults. All four mathematical parameters are included. A restored older set of values is a new version if it differs from current values. A no-op save does not create a version. Historical configurations alone cannot reproduce historical results without original Mission/Solution data, scores, coefficients and engine version.

#### 9.4.1 and 9.4.8 — Database

`database/migrations/008_settings_versioning.sql` (use actual repository migration directory) adds the version and creates the following table, then inserts the singleton's existing values into history:

| Column | SQL type |
|---|---|
| version | INT UNSIGNED, primary key, positive |
| relevance_cutoff | DECIMAL(5,4), NOT NULL, 0–1 |
| cooperativity_exponent | DECIMAL(6,4), NOT NULL, positive |
| shared_cost_fraction | DECIMAL(5,4), NOT NULL, 0–1 |
| dependency_delay | INT UNSIGNED, NOT NULL |
| created_at | TIMESTAMP(6), NOT NULL, DEFAULT CURRENT_TIMESTAMP(6) |

History uses InnoDB and utf8mb4. No direct foreign key or DB trigger was introduced; the API maintains consistency. Stop writes, back up, apply migration once to existing pre-versioning databases. MySQL DDL implicitly commits; partial failure requires inspection, not blind rerun. Check current settings and history match after migration. The updated consolidated `superscript.sql` integrates the column, InnoDB settings definition, history table and initial Version 1 seed directly for a fresh database. Do not run migration 008 after fresh initialization with the new superscript; `CREATE TABLE IF NOT EXISTS` does not upgrade older schemas. The supplied updated script was compared to the original for this README: changes confined to the Settings portion, other table definitions and seed data unchanged. Neither SQL file has been executed against live MySQL by this documentation task.

#### 9.4.2 — `routes/settings.js`

Preserve `GET /api/settings` and `PUT /api/settings`; add `GET /api/settings/history` (descending version order, `created_at` included). GET/PUT return numeric mathematical fields plus numeric `version`. All responses use no-store. Keep backend validator in `utils/validateSettings.js`. PUT receives all four parameters and optional expected `version` during transition. Use a transaction and `SELECT ... FOR UPDATE` on `settings WHERE id = 1`. Verify the current version has matching history, reject stale supplied version with HTTP 409 and `{ error, currentVersion }`, compare validated numeric fields only, return unchanged configuration without a new version if equal. Otherwise increment version, update singleton, insert history using `INSERT ... SELECT` from persisted settings, read back current values, commit together; roll back on failure. History endpoint is read-only; direct DB writes can bypass these safeguards. Existing clients omitting version still permit last-writer-wins; enforce required version once all clients are migrated if desired. Verify actual validator export and contract before declaring compatibility. Validate precision to prevent versioning values that round back to unchanged stored values. No actor attribution until authentication.

#### 9.4.3 — `routes/dashboard.js`

Latest uploaded route (612 lines) includes `version` in the existing Settings SELECT within the repeatable-read consistent read-only snapshot. All three endpoints return `settings: data.settings` from that snapshot. `calculateMissionCorrelation` invokes `calculateCorrelation` once and returns `{ ...calculation, settings: { ...calculation.settings, version: data.settings.version } }`. This metadata enrichment preserves normalized engine setting names and all calculations. Do not fetch the current version separately after calculation. Full Mission traces and associated Solution `correlations` carry version; the consolidated records rely on their containing response's settings metadata.

#### 9.4.4–9.4.6 — Settings service, context and page

- `client/src/services/settingsService.js`: `getSettings()`, `getSettingsHistory()`, `updateSettings(settings)`; fetch with no-store. PUT errors expose `validationErrors`, HTTP `status`, `currentVersion` on Error. Preserve existing exports. Check non-JSON network/proxy failure handling during regression testing.
- `client/src/contexts/SettingsContext.jsx`: maintain `settings`, `loading`, `loaded`, `error`, `saving` plus `history`, `historyLoading`, `historyError`; `refreshSettings`, `refreshSettingsHistory`, `refreshAllSettings` (parallel requests), `saveSettings`. Save uses the draft's supplied version, with fallback to current settings for older consumers. Set persisted settings from PUT response and refresh history; history retrieval failure must not misreport a committed save as failed. Keep `useSettings.js` hook unchanged. Independently retrieved current/history responses can represent different snapshots. Test overlapping refreshes/saves and provider mount behavior; no claim of request cancellation or sequencing beyond supplied implementation.
- `client/src/pages/SettingsPage.jsx`: preserve existing validation and numeric/percentage conversion. Keep `baseline` separate from `settings` and editable `draft`; initialize once, do not silently overwrite a draft when shared state changes. Submit `baseline.version`, disable saving on known stale version or HTTP 409, preserve unsaved edits on conflict, require explicit refresh and confirmation before discarding dirty draft. Cancel restores baseline, not newer settings. Successful save resets baseline/draft to persisted result. History table shows full stored snapshots and local timestamps, loaded-version marker, independent refresh and errors; no restoration/edit/delete actions. `shared_cost_percentage` is the form field, `shared_cost_fraction` the API field. Existing validator uses string format/range checks; verify actual import/export and errors mapping. UI and route replacements were supplied in conversation; current standalone files were not attached for validation.

#### 9.4.7 — Dashboard settings indicators

Use the same API snapshot as displayed results, never the independently loaded Settings Context. Add `["Settings Version", settings.version]` before the relevance cutoff in the settings-card mapping of `ViewMissionCalculation.jsx` and `ViewSolutionCalculation.jsx`. Main `client/src/pages/DashboardPage.jsx`: version line below four parameter cards, use `dashboard.settings?.version ?? "Unavailable"` (there is no local `settings` variable; using it causes ReferenceError). `client/src/pages/dashboard/DashboardChartsPage.jsx`: within `CalculationSettings({ settings, precision })`, use `settings?.version ?? "Unavailable"` below the parameter cards; optional `small text-muted mt-3` layout, no extra row wrapper. Uploaded Dashboard source contained the incorrect reference and the correction was supplied; Charts source had correct reference. Verify final repository contains all four insertions. No new requests or math.

#### 9.4.9 — Integration test gate (not yet confirmed)

1. Confirm migration and matching Version 1/current snapshot (or actual existing version); check both tables use InnoDB, schema constraints and restricted user permissions.
2. GET current and history; save unchanged values with current version, verify no additional row. Change k from 1 to 1.5, verify increment and exact persisted history. Retry stale version, expect 409 and no changes. Restore k to 1, verify another version; use actual baseline values/version, not blindly assuming defaults.
3. Exercise invalid types, ranges, precision and missing fields (400), rollback on failed history insertion, concurrent saves, history refresh failure, direct integrity mismatch, no-store headers. Verify no duplicate versions and no partial updates.
4. Test Settings page validation, save/cancel, dirty refresh confirmation, two-tab conflict preserving edits, history ordering, mobile layout, and error states. Check all four Dashboard pages show settings version from their own fresh snapshot; details and all charts remain functional. Confirm running product fields actually arrive and match both views.
5. Run `npm test`, `npm run build`, inspect console and API output, verify fresh DB initialization separately from migration on disposable DB. Record actual results; a source review is not a runtime test.

### 9.5–9.9 — Remaining work

- 9.5: clearly flag all dummy/sample/provisional Mission data, Solution success/cost/time inputs, dimension scores and Synergy coefficients. Existing dummy-cost labels and data-status fields are not a complete provenance/approval system. Do not invent or silently promote data to validated status.
- 9.6: automated Node `node --test` tests of pure engine with independent expected values and error paths. Do not use the engine to generate its own expected outputs.
- 9.7: independent numerical verification and Tara's sensitivity protocol. Suggested candidate M_BATT, associated S_E01/S_E02/S_E05; seed pairs P_AI02 = 0.15, P_AI01 = 0.30, S_E02/S_E05 missing. Verify actual seed/current records, all three above cutoff and at least two recorded nonzero pairs. Record baseline settings version, all source inputs and every intermediate. Perturb one existing Gamma by +0.10 or set it to zero with everything else fixed; independently compare raw/normalized shares and success. Test missing vs explicit zero (equal math, distinct lattice UI). Restore original coefficients, change k from 1 to 1.5 (beta unchanged), then isolate threshold test to exclude one Solution and renormalize. Restore all original inputs after tests. Also check shared-cost and delay effects independently. Capture audit trace. No preliminary numerical values in prior conversation constitute verified results; compute afresh from actual fixtures. Exact Excel parity remains outstanding.
- 9.8: one-page verification report for Tara with mission, source/provisional status, settings versions and parameters, baseline/perturbed inputs, before/after success and residual, independent comparison, pass/fail and caveats. Do not claim acceptance until tests actually pass.
- 9.9: finalize documentation, test, commit/push and deploy only after checks. Keep math centralized; authentication, dual approval, database-level history protection, full reproducibility and AI remain future work.

### December 7 hosting update and Chapter 9 release precautions

Developer reported GoDaddy preview startup failed again, requesting a `dev` script. The developer edited GitHub `package.json` from a phone, committed directly to `main`, redeployed and reported recovery. Reported fix: `"dev": "npm start"` alias, while retaining `dev:client` for Vite and `dev:server` for local Express. Root cause and subsequent wake behavior are not independently verified. Pull remote changes locally (`git pull origin main` after checking worktree) and verify actual package scripts before release. Earlier script examples without `dev` are historical. Chapter 8 demo reported working; Tara's favorable feedback is not mathematical validation.

Chapter 9 proposed commit title: `Add mathematical audit traces and settings versioning`. User requested the message and README, but actual commit/push not confirmed. Use a non-destructive migration for existing hosted DB with meaningful history; reset only disposable demo data with explicit authorization. Back up before schema changes, coordinate version-aware API deployment and restrict writable access throughout. A database reset destroys history and can reuse version numbers; settings version is scoped to that database, not a globally unique calculation identifier. Verify preview protection for API endpoints before deploying writable routes. No public release or production authorization implied.


## Engineering principles

- **Mobile first:** Tara will access the application on her phone. Use responsive Bootstrap layouts, stacked cards on narrow screens, touch-friendly controls, responsive charts, and no horizontal page overflow. Test mobile/tablet/desktop widths. Admin functionality must also be usable on phones.
- Deterministic calculations on the server; AI consumes approved records/results and does not invent inputs or silently alter coefficients. Scope restrictions and traceability are mandatory.
- Keep dummy data visibly labeled and separate from real approved records. Never present dummy success/cost/time as measured results.
- Preserve client equations until changes are explicitly approved; flag mathematical flaws rather than silently correcting them.
- Keep secrets out of Git. `.gitignore` excludes `node_modules/`, `dist/`, `.env`, `.env.*` (except `.env.example`) `*.log` and `*.http`. Commit the lockfile. No confidential source documents or live data should be committed without authorization.
- Prefer a simple portable architecture: React served by Express, managed MySQL, external AI API via HTTPS. No Docker, ORM or TypeScript selected at present.

## Next development milestone

Complete Chapter 9.4.9 integration testing before claiming Settings versioning complete. Then proceed to Chapter 9.5 provisional data identification, 9.6 automated engine tests, 9.7 independent sensitivity verification, 9.8 one-page report and 9.9 release checks. Inspect actual repository changes, reconcile any validation/trace shape mismatch, run build and tests, and confirm Git/deployment status. The historical appendix remains context, not current implementation status.

## Appendix — December 2 project snapshot

The following is the prior LLM's handoff, preserved for domain requirements and historical context. The December 3–6 development and hosting updates above supersede older implementation/hosting proposals where they conflict. Original technical report and client specifications have not been independently inspected in this chat; a newer workbook was supplied for Chapters 3–4 and the generated mission and solution migrations were inspected; the numerical results and site research below are inherited from the snapshot. Do not assume the listed historical files are available in the repository or current chat. Obtain original sources before implementing ambiguous equations or approving production data.

## EarthBased Solutions Correlator: Project Snapshot

**As of December 2, 2026.** Compiled from the full working session: client documents, both websites, the workbooks and CSVs built so far, the client's messages, and the hosting research.

**Key:** "dummy" or "provisional" means a placeholder value used only to test the math. Nothing marked that way is measured or real.

---

### 1. What the project is

The **Earth-Based Solutions Correlator** is a database plus a constrained AI dashboard.

- **CAVenture** (caventure.org) logs technologies. In the database these are **solutions**.
- **EarthBased** (earthbased.org) runs **missions** that would deploy those technologies.
- Given a mission, the system should return each solution's share of the mix, a probability-assessed success figure, cost, time, a residual gap, and a "correlations circle" (a pie where each slice is one solution's share).
- The database is the single source of truth. The AI only reads approved records and applies published equations. It never writes numbers and never invents them.

**People:** Brian (developer and technical interpreter between the client and the build) and Tara (client). The spec requires **both Brian and Tara** to approve any change to solutions, synergies, dimension scores, or cost and time curves.

---

### 2. Source documents received

| Document | What it is |
|---|---|
| Technical report (Earth-Based Solutions Correlator report) | Algorithm, four-table schema, eight dimensions, math (Section 5), development phases |
| EarthBased AI Layer Full Specification (.docx) | Dashboard and AI rules, traceability, change control, public vs backend |
| Correlator Provisional Settings (.docx) | Three provisional math settings and build approach |
| EarthBased_CAVenture_Correlator_Template.xlsx | The client's original template (Instructions, Missions, Solutions, Synergies, Outcomes) |
| CAVenture_Companies_Accurate.xlsx and later versions (_1, _DUMMY, _DUMMY_1, _DUMMY_6e521f) | Client's workbook: ten CAVenture companies, AI-inferred synergy suggestions, Math Parameters, Scoring Rules, missions, and dummy values added over several rounds |
| Earth_Based_Solutions_Correlator_Report_Tables (and _DUMMY) | Brian's working workbook, with tabs renamed so the math is easier to follow |

---

### 3. How the calculation works

Every mission and every solution is scored on the same **eight 0-1 dimensions**: spatial extent, population exposed, contaminant severity, health burden, infrastructure capacity, cost intensity, time to effect, synergy potential.

| Step | In plain English | Report symbol |
|---|---|---|
| 1 | Build the mission's eight-score vector | P |
| 2 | Rate each solution's match to the mission using cosine similarity; drop solutions below the relevance cutoff | alpha |
| 3 | Adjust each match using synergy coefficients between pairs of solutions, then rescale so shares total 100% (the circle slices) | beta |
| 4 | Success = 1 minus the product of (1 minus success rate x share) raised to k | Success |
| 5 | Total cost = sum of cost x share x (1 minus shared-cost fraction) | Total Cost |
| 6 | Total time = slowest solution plus dependency delays | T_total |
| 7 | Efficiency = sum of (share x success x cost) divided by total time | Efficiency |
| 8 | Output mix, metrics, residual gap, circle data | |

**Cosine similarity, in short:** multiply the solution's and the mission's score on each dimension, add them up, and divide by the overall size of each score pattern. A match of 1.0 means the same pattern. It compares the shape of the scores, not their meaning, so an unrelated technology can match well if its scores have a similar shape.

---

### 4. Dashboard and AI rules (from the AI Layer Specification)

- Two deployments: a **public dashboard** on EarthBased.org, and a **backend** for internal EarthBased and CAVenture use. The backend adds full calculation traces, raw table views, an audit log, and the approval workflow.
- Users choose the scope: a division plus a donation amount, a problem type, a region, or all problems in a scope. The AI answers only that scope.
- Every dashboard shows: scope, correlations circle, each solution's percentage, success, cost, time when available, a missing-data list, a disclaimer when data is incomplete, and traceability.
- **No estimating** costs, success rates, gamma values, or dimension scores. Missing values trigger a warning, and any term that needs them is left out.
- Every number must trace to a stored field or a named equation step (electronic-health-record-level provenance).
- Required disclaimer: results are based on incomplete data, the listed items were excluded, percentages reflect only logged information, and no values were estimated.
- The AI may not change coefficients. Approved changes are versioned.
- The public interface must never describe the internal organizing method or lattice framing.

---

### 5. Public findings from the two websites

#### earthbased.org
- **Division themes:** Clean Water; Shipping Container Housing and Farming; Disease; Education. These are themes, not located missions. (Client later confirmed: "EarthBased lists missions.")
- **The one concrete mission:** the **Native Initiative Project in Utah**, aimed at contamination from uranium mining and health rehabilitation of exposed residents, particularly the Navajo Nation, in two phases (earth and water cleanup, then health rehabilitation). The site cites kidney disease, cancer, and developmental issues in children as risks and mentions a possible revenue stream from safely extracted uranium. The site says it was "initially planned" for Utah, so status is recorded as proposed.
- **Methods the site names for Utah:** exclusion zone bioidentical water, Emeramide (a chelating agent), hemp for uranium extraction, and nanotechnology. These are the site's own statements and are unverified. **None appears on caventure.org.**
- No area, population, contamination level, health rate, cost, timeline, or result is published.

#### caventure.org
Ten companies in four divisions. All ten company pages were read. Every figure below is labeled company-reported or test-specific on the site. **No page gives a cost, a baseline success rate, or a time-to-effect, and no page links its technology to an EarthBased mission.**

| Company | Division | What it is | Stage and reported figures |
|---|---|---|---|
| AMK Ceratech | Water | Coagulant from coal ash and ceramic additives for industrial wastewater; mine drainage and municipal sewage are possible uses needing validation | Company-reported pilot at 1 t/hr, 2022-2024 joint R&D with Korean power-generation organizations. CODmn 112.1 to 2.0 mg/L; suspended solids 21,566.7 to 2.4 mg/L; fluorine 151.5 to 11.4 mg/L. Lab reports not included |
| ZERO Toilet | Water | Modular toilet with on-site treatment that recirculates flush water where there is no sewer connection | Pilot. Loading capacity, throughput, and energy use not verified |
| MOCURATEC | Energy | Battery diagnostics, cell balancing, recovery, second-life storage | Two 500 kWh second-life systems (company-reported); 15-25% pack-level recovery under specified testing |
| SWEMEKA | Energy | Organic radical polymer battery cells, aqueous manufacturing | Early stage. 90% capacity retention after 3,000+ cycles (internal test). Source documents do not reconcile on capacity |
| oneSAVUS | Energy | Load-side electrical optimization; generates no electricity | 185 sites, 196 units reported (date needs reconciling); 11.3% average savings across 20 metered sites |
| MetaPyro / MetaOptics | Energy | Proposed vacuum pyrolysis of waste tires | Development proposal on a 20-liter unit; about 350 C and 1,000 kg per batch are design targets, not demonstrated |
| KFPT | Energy | Fire suppression for lithium-ion battery fires | September 2025 test on one battery type; PFAS non-detection in one submitted sample |
| GreenLoop | Construction | Connected clothing collection bins, sorting, resale or export | 25 operating collection units |
| ORGANOPlus | Technology | Organ-on-chip research models for drug development | Pilot; prediction performance not independently validated |
| Anyeats | Technology | Unattended food-retail machines and cold-chain hubs | About 150 sites and 350+ machines (another page says 370) |

The sites contradict themselves in places (Anyeats machine count, oneSAVUS reporting date, SWEMEKA capacity documents, ORGANOPlus agreement date). Treat reported figures as approximate until CAVenture reconciles them.

---

### 6. Data model

Five tables, as defined by the client:

1. **Missions** (`mission_problem_record`): location, span, population, contaminant, health burden, infrastructure score, confidence, status.
2. **Solutions:** name, division (`center`), implementation details, eight-score vector, baseline success rate, cost curve, time to effect (min, typical, max), capacity limits, prerequisites, status, source, dates.
3. **Synergies:** pair of solutions, `gamma_ij` (synergy coefficient), evidence type, evidence strength, conditions.
4. **Outcomes:** mission, solution mix actually used, actual cost and time, measured metrics, observed synergies, residual gap, notes for coefficient updates.
5. **Eight dimension scores** for every mission and every solution.

**Additions made in the working workbook:** `dummy_cost_usd` (solutions), `relevant_solutions`, `approval_status`, `version` (missions), a notes column (outcomes), and a Settings tab.

---

### 7. Client decisions to date

| Topic | Decision |
|---|---|
| Sample data | Real numbers will not exist until go-live, so the client agreed the dashboard can run on clearly marked dummy data, with a way to update the numbers later |
| Provisional settings | Synergy exponent k = **1.0**, shared-cost fraction = **0.0**, relevance cutoff = **0.15** (dependency delay stays 0) |
| Relevance filter | Use the mission's `relevant_solutions` list (or division match) **plus** the cutoff |
| Divisions | A solution may belong to **multiple** divisions. Anything listed on caventure.org counts as a division |
| Missions | Run the demo on Utah and the two placeholder missions (Battery, Industrial Wastewater) |
| Synergies | Keep the dummy gamma values, clearly marked. Do not blank them |
| Match step scores | Use Brian's provisional solution scores for the match. The client supplied dummy mission scores for all three missions |
| Scoring Rules tab | Still **proposed** until Brian approves the reference ranges (area 0-10,000 km2, population 0-1,000,000, DALYs 0-10,000, cost 0-1,000,000, time 0-365 days, using clamp of (value minus min) over (max minus min)). Two points unsettled: whether cost and time scores are inverted, and the 365-day time cap |
| Residual gap | Covers **money, time, technology, and people** |
| Dashboard design | A "More Details" link for extra detail; a pie of each solution's share with stats beside it (success %, remaining gap, cost, time) |
| IDs | Brian chose Tara's text IDs for now (S_W01, M_UTAH, P_AI01, O_DUMMY1) and will add GUIDs later if this moves to a relational database |

---

### 8. Current workbook: `Earth_Based_Solutions_Correlator_Report_Tables_DUMMY.xlsx`

**Tabs:** mission_problem_record, solutions, synergies, outcomes, dimension_scores, Dashboard, Settings. All dummy values are highlighted pink.

**Settings:** cutoff 0.15, k 1.0, shared-cost fraction 0.0, dependency delay 0.

**Dashboard:**
- **Mission selector** at `T9` (dropdown: M_UTAH, M_BATT, M_WATER), with the mission name at `T10` and a count of solutions in the mix at `T11`.
- Rows 2-11 are the ten solutions. Row 12 is the selected mission: it shows its match to itself (1.0) and "n/a" for share, success, cost, and time.
- Column `C` match (cosine) to the selected mission; `D` passes cutoff **and** relevance; `U` relevant to selected mission (from `relevant_solutions`); `H` share in mix; `I` success rate; `J` cost (reads `dummy_cost_usd`); `K` time; `M`-`O` success, cost, and efficiency terms; `Q`-`R` missing-data text.
- Results block `S1:T7`: overall success, total cost, total time, efficiency, residual gap (stand-in), incomplete-data warning, data-status flag.
- `dimension_scores` row 16 holds the selected mission's scores, which every match compares against.

**Results with the dummy data (verified against an independent calculation):**

| Mission | Solutions in the mix | Success | Cost | Time |
|---|---|---|---|---|
| M_UTAH | AMK Ceratech 50.2%, ZERO Toilet 49.8% | 56.1% | $147,827 | 80 days |
| M_BATT (battery) | MOCURATEC 37.2%, SWEMEKA 28.8%, KFPT 34.0% | 57.6% | $102,506 | 120 days |
| M_WATER (wastewater) | AMK Ceratech 50.1%, ZERO Toilet 49.9% | 56.1% | $147,747 | 80 days |

**Dummy inputs from the client:** success rates, times, capacity text, `dummy_cost_usd`, seven gamma values (MOCURATEC-KFPT 0.30, MOCURATEC-SWEMEKA 0.15, AMK-ZERO 0.25, oneSAVUS-MOCURATEC 0.10, MetaPyro-MOCURATEC 0.05, Anyeats-GreenLoop 0, ORGANOPlus-AMK -0.05), mission records, three mission score sets, and one dummy outcome (Utah, 60/40 AMK and ZERO).

**Provisional values from Brian's side (not from the client):** the ten solution dimension scores.

**Caveats:**
- Mission and solution name formulas use `XLOOKUP` (written for Google Sheets). They could not be recalculated in the test environment.
- The file has no stored results and calculates when opened. `TEXTJOIN` is written without the compatibility prefix, which works in Google Sheets but may show an error in Excel.
- The dummy cost figures are single flat numbers, not scaled to a mission.

---

### 9. Known issues with the math (to raise with the report's author)

1. **Mixing lowers success.** Shares total 100%, so each solution is credited only for its share. Utah's mix (56.1%) scores below AMK alone (70%) and ZERO alone (65%). The main thing that raises it is k.
2. **Utah's own variables do not affect success.** Severity, population, infrastructure, and synergy only change the shares. Success depends only on solution success rates, shares, and k.
3. **Synergy barely does anything.** Gamma adjusts shares, which are rescaled to 100%, so it has little effect on success. Setting Utah's synergy to zero leaves success unchanged at 56.1%.
4. **Cosine similarity compares shape, not subject.** At a 0.15 cutoff every solution passes (matches range 0.69 to 0.94). The relevance list or divisions do the real filtering.
5. **"Percentage of the problem" is really each solution's share of the mix**, not how much of the problem it solves.
6. **The efficiency formula multiplies by cost**, so a pricier mix looks more efficient.
7. **A strongly negative gamma (below about -1)** can push a share below zero before rescaling.
8. **Undefined in the report:** how mission fields convert to the eight scores; similarity weights; how a fixed-plus-variable cost curve is evaluated at mission scale; which of min, typical, or max time to use; any residual-gap formula (the workbook uses 1 minus success as a stand-in, but the client says the gap spans money, time, technology, and people, and the schema has no field for people).

Success sensitivity for Utah (dummy data): k = 1.2 gives 62.8%, k = 1.5 gives 70.9%, k = 2.0 gives 80.8%; raising AMK's success rate from 0.70 to 0.90 gives 62.9%.

---

### 10. Corrections made along the way

- The first-round sample CSVs and a derived `dimension_scores` file contained invented values and were deleted.
- An earlier statement that AMK Ceratech and ZERO Toilet were "the best place to start" because they had the most public detail was wrong: every company page has reported figures, and none link to the Utah mission.
- The client's note that mission-row bugs were fixed referred to a file with no Dashboard tab. The bugs were in Brian's sheet and have been fixed in the regenerated workbook.
- GUIDs were removed in favor of text IDs.

---

### 11. Web hosting research (for putting the dashboard on a website)

I cannot see inside the IONOS or GoDaddy accounts. These are the current product capabilities.

**GoDaddy Node.js Hosting** (https://www.godaddy.com/en/hosting/nodejs): looks like the best fit.
- Deploy by uploading a zip or connecting GitHub. Supports React, Next.js, Express, Fastify, and Nest. Runs Node.js 22.
- Includes encrypted environment variables (.env), a **managed MySQL database** with a table browser and SQL tools (import and export), a REST API and CLI, automatic SSL, CDN, and firewall.
- Preview apps are free but removed after 30 days. **Publishing requires the Pro tier.** Pricing is described as predictable with no usage-based billing.
- App requirements: `package.json` at the top level (with name, version, main); a build script and a start script; listen on `process.env.PORT`; runtime packages in `dependencies`; do not upload `node_modules`.
- GoDaddy recommends VPS hosting for root-level control or very high traffic.
- **Not found on the pages read:** the Pro price, database size limits, and whether the database is reachable from outside the app.

**IONOS:**
- Deploy Now hosts static sites, single-page apps, and PHP projects (with MariaDB) from GitHub, but does not support Node.js server-side code.
- Linux web hosting offers MySQL and MariaDB.
- ASP.NET (Windows) hosting is available for a C# API.
- VPS and cloud servers (Linux or Windows, root access) and managed databases (including PostgreSQL and MongoDB) are available.

**What to look for in the accounts:** a GoDaddy Node.js Hosting app, a VPS (it can run anything), or any standalone database. Plain website or WordPress hosting generally is not built to run a Node API.

#### Proposed architecture
1. One GitHub repo: React/Vite/Bootstrap front end plus an Express API that serves it.
2. MySQL holds the five tables plus settings, an audit log, and approval and version fields.
3. The sheet's math becomes one server-side function that returns the dashboard figures, missing-data list, and calculation trace.
4. The public dashboard is read-only. Brian and Tara log in to propose changes, and nothing goes live until both approve.
5. Deploy from GitHub, check in a private preview, then publish on the chosen domain.

---

### 12. Open questions and decisions

**For Tara:**
1. Which divisions does the filter use, and which divisions does each mission map to? (A mission has no division field yet; `relevant_solutions` is the filter for now.)
2. Final values for the synergy exponent, shared-cost fraction, and relevance cutoff (currently provisional).
3. Should the residual gap be broken into money, time, technology, and people, and where would "people" data come from?
4. Approval of the Scoring Rules reference ranges, and whether cost and time scores should be inverted.
5. Which CAVenture technologies are actually intended for the Utah mission.
6. Reply to her question about what drives low success (the answer is in section 9: the mix split, the provisional k, and the dummy success rates).

**For the report's author:** whether the mixing penalty, the efficiency formula, and negative-gamma behavior are intended.

**For Brian:** hosting choice and account check; whether to remove the "Calc guide" sheet from the earlier calc prototype (see section 14).

---

### 13. Next steps

**Immediate**
1. Send Tara the answer on success drivers and confirm the open questions in section 12.
2. Build the dashboard layout: pie of solution shares, stats beside it (success, remaining gap, cost, time), the incomplete-data banner, and the "More Details" link.

**Near term**
3. Approve or revise the Scoring Rules ranges.
4. Collect real data: Utah mission details from EarthBased; cost, success rate, time, and capacity for each technology from CAVenture; real synergy evidence.
5. Get a ruling from the report's author on the issues in section 9.

**Before building the web app**
6. Extend the schema: approval status, approver, and version on solutions, synergies, scores, and curves; an audit log (every query, field read, and equation step); a multi-division field (a join table); numeric cost fields (fixed, per-unit, quantity); real NULLs instead of "TBD" text; a settings table; a people field if the gap needs it.
7. Check the GoDaddy and IONOS accounts for existing products. Confirm the Node.js Hosting Pro price, database limits, and external access.
8. Decide login and approval design for Brian and Tara, and the domain.

**Build phases (from the report)**
9. Prototype the algorithm as a tested server-side function against the workbook's verified results.
10. Build the React front end and API.
11. Connect the AI layer, system-prompted with the algorithm, current approved data, and the no-invention rules.
12. Harden for production: accounts, audit logging, version control of coefficients, review cadence for new solutions and synergies.

---

### 14. File inventory

**Current**
- `Earth_Based_Solutions_Correlator_Report_Tables_DUMMY.xlsx`: the working workbook (section 8).
- `EarthBased_Correlator_Project_Snapshot.md`: this document.

**Earlier versions, now superseded** (they use GUIDs and older values)
- `missions.csv`, `solutions.csv`, `synergies.csv`, `mission_dimension_scores.csv`, `solution_dimension_scores.csv`
- `EarthBased_CAVenture_Correlator.xlsx`: the site-only version of the client's template.
- `EarthBased_Correlator_Calc.xlsx`: the first calculation prototype. It includes a "Calc guide" sheet that Brian said he did not want.

**Also created**
- A shareable project status document was created in the previous LLM session (external link omitted).
- Several drafted WhatsApp messages to Tara covering the sample data, the math, the open questions, and the workbook changes.

---

*End of snapshot.*
