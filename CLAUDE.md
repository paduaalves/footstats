# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run start:dev   # Run with hot-reload (ts-node via nest start --watch)
npm run build       # Compile TypeScript → dist/ (npx nest build)
npm run start:prod  # Run compiled output (node dist/main)
```

No test runner is configured in this project.

If port 3000 is in use: `lsof -ti :3000 | xargs kill -9`

## Architecture

NestJS monolith serving a vanilla-JS SPA with real-time WebSocket updates.

### Data flow

```
External API (api-football.com)  ──or──  MockService (no API key)
        │
  FootballService  (caches state in memory)
        │
  ┌─────┴──────────────────────────┐
  │                                │
FootballScheduler            FootballController
(cron → push via Gateway)    (REST snapshots)
        │
  FootballGateway (Socket.io)
        │
  public/index.html  (vanilla JS + socket.io client)
```

### Key design decisions

- **Mock mode**: When `API_FOOTBALL_KEY` is not set, `MockService` supplies all data. The app works fully without any API key.
- **Dual-cron strategy**: `liveTick` runs every minute but only when `hasLiveGames=true`; `slowTick` runs every 10 minutes unconditionally (standings + round + live).
- **State is in-memory only**: `FootballService` holds `liveFixtures`, `standings`, and `currentRound` as class properties. No database.
- **Static files**: `ServeStaticModule` serves `public/` at `/`, excluding `/api/(.*)` routes. The `rootPath` uses `join(__dirname, '..', 'public')` which resolves correctly from both `src/` (dev) and `dist/` (prod).

### Module structure

- `FootballModule` — imports `MockModule`; declares Service, Gateway, Scheduler, Controller
- `MockModule` — declares and exports `MockService`
- `AppModule` — root; imports Config, Schedule, ServeStatic, Football modules

### API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/football/state` | Full cached state snapshot |
| GET | `/api/football/live` | Live fixtures only |
| GET | `/api/football/standings` | League table |
| GET | `/api/football/round` | Current round fixtures |
| GET | `/api/football/team/:teamId/fixtures` | All season fixtures for a team |

WebSocket events emitted by server: `initial-state`, `live-update`, `standings-update`, `round-update`.

### Real API details

- Base URL: `https://v3.football.api-sports.io`
- League ID: `71` (Brasileirão Série A)
- Season: current year, falls back to `year - 1` if standings are empty
- Auth header: `x-apisports-key`

### Frontend (public/index.html)

Single HTML file — no build step, no framework. Three tabs:
1. **Jogos** — live section (hidden when no live games) + current round grid
2. **Classificação** — full standings table with zone coloring and form pills
3. **Meu Time** — team selector grid → season fixture list with filters (Casa/Fora/V/E/D); selected team persisted in `localStorage`

Socket.io client is loaded from `/socket.io/socket.io.js` (served automatically by NestJS).
