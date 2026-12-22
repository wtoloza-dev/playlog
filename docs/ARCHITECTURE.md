# Architecture

## Overview

PlayLog uses a **vertical slicing** architecture where each feature is self-contained with its own types, data access, business logic, and UI components.

## Folder Structure

```
src/
├── auth.ts                 # Auth.js v5 + ALLOWED_EMAILS allowlist
├── proxy.ts                # Route protection (Next.js proxy)
├── lib/                    # Sheets client, short-lived cache, BGG client
├── shared/
│   ├── domain/             # Pure helpers: text, dates, player colors, fetcher
│   └── ui/                 # AppShell, Meeple, Cover, states
├── features/
│   ├── auth/
│   ├── bgg/                # Search hook and results list
│   ├── heat/               # Heat tournament: championship points, standings, races
│   ├── my-games/           # Collection: repository, use case, screen
│   ├── plays/
│   │   ├── shared/         # Types, repository, game identity
│   │   └── views/          # create, list, detail
│   └── stats/
│       ├── shared/domain/  # Player and game aggregations
│       └── views/          # overview, by-game, by-player
└── app/                    # Pages and BFF route handlers
```

## Game identity

A game is identified by its BGG id, not its spelling. `unifyGameNames` gives
every play of one game the collection's name, so differently typed titles are
counted together. The sheet itself is not rewritten.

## Heat championship

`/heat` is a championship for Heat: Pedal to the Metal and the two expansions
we own, with one table for all of them. There is no separate store: a Heat play
is a race when it names one of the eight circuits (`HEAT_CIRCUITS`: USA, Great
Britain, France, Italy, Japan, Mexico, Spain, Netherlands). The circuit also
says which box it came from, so no edition is stored. Older Heat plays without
a circuit stay out. Points follow the scale of the official championship pad (9, 6, 4, 3,
2, 1; nothing from seventh on). A tie on points goes to the better finish in the most recent race, as in
the official championship rules; wins, podiums and average place only settle
what is left. Next race's grid follows the standings.

The `plays` sheet has one extra column after the score: **J `circuit`** (an id
such as `japan`). Add that header to the sheet. Old rows leave it empty, and a
value that is not a known circuit id is ignored.

`/heat/guia` is a static guide built from the Spanish rulebooks (base,
advanced and championship, Heavy Rain, Tunnel Vision), using the terms printed
on the box: the nine steps of a round, what each card and symbol does,
corners and spin-outs, and the advanced modules. `/heat` wears its
own theme (`.theme-heat` in `globals.css`): asphalt, painted kerbs and the
Barlow Condensed font, loaded by `app/heat/layout.tsx`.

## Caching

Sheet reads are cached in memory for 30 seconds. Writes clear the cache of the
instance that made them; the short TTL covers other serverless instances.

## Design Patterns

### Vertical Slicing

Each feature keeps its own types, data access, business logic (`domain/`,
`useCases/`) and UI together.

### Container/Presentation

- **Container** (`*Page.tsx`): Manages state, handles events, fetches data
- **Presentation** (`*Form.tsx`, `*List.tsx`): Pure UI, receives props, no side effects

### Repository Pattern

Each feature's repository only exposes the methods it needs:

```typescript
// features/plays/shared/repository.ts
export async function createPlay(data: CreatePlayInput): Promise<string>

export async function getPlays(): Promise<PlayData[]>
```

### Use Cases

Business logic lives in use cases, separated from data access:

```typescript
// features/plays/views/create/useCases/createPlayUseCase.ts
export async function createPlayUseCase(input) {
  const play = validatePlay(input);   // domain/validate.ts
  const playId = await createPlay(play);
  if (play.bggId) await addMyGame(play.bggId); // best effort, for the cover
  return playId;
}
```

### BFF (Backend for Frontend)

API routes in `app/api/` act as a thin orchestration layer:

```typescript
// app/api/plays/route.ts
export async function POST(request: Request) {
  const session = await auth();
  // ... auth check
  return createPlayUseCase(data);
}
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client (Browser)                         │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│  Container Component (CreatePlayPage / ListPlaysPage)           │
│  - Manages state                                                 │
│  - Calls fetch("/api/plays")                                     │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│  BFF (app/api/plays/route.ts)                                   │
│  - Auth check                                                    │
│  - Calls use case                                                │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│  Use Case (createPlayUseCase / getPlaysUseCase)                 │
│  - Business validation                                           │
│  - Calls repository                                              │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│  Repository (createPlay / getPlays)                             │
│  - Data access                                                   │
│  - Uses sheetsClient                                             │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│  Google Sheets API                                               │
└─────────────────────────────────────────────────────────────────┘
```

## Authentication Flow

1. User clicks "Sign in with Google"
2. Auth.js handles OAuth flow with Google
3. Session stored in cookie
4. `proxy.ts` protects `/plays/*` and `/games/*`
5. API routes check session before processing

## Google Sheets Data Model

Single denormalized sheet (`plays`) with one row per player per game:

| Column | Description |
|--------|-------------|
| play_id | ULID (unique per game session) |
| date | Game date (YYYY-MM-DD) |
| game | Game name |
| bgg_id | BoardGameGeek game ID (optional, for BGG integration) |
| created_by | User email |
| created_at | ISO timestamp |
| position | Player finish position (1, 2, 3...) |
| player_name | Player name |
| score | Optional score |

This allows easy analysis in Google Sheets while the app aggregates rows by `play_id` for display.

**Existing sheets:** Insert a new column after `game` (column D), name the header `bgg_id`. Shift existing columns right so the order matches the table above (range A:I).
