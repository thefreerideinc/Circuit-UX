# CircuitCore API Hub

A comprehensive API documentation hub for the **Circuit Core** platform, covering Rider, Driver, and Admin APIs plus optional MDS (Mobility Data Specification) endpoints.

## Overview

| Spec | Description |
|------|-------------|
| **CircuitCore API Hub** (`circuit-core-api-hub.yaml`) | Main OpenAPI 3.1 spec: Rider, Driver, Admin REST endpoints and Socket.IO webhooks. |
| **Circuit API** (`circuit-api-spec.yaml`) | Alternate path-style spec (unprefixed routes) with detailed request/response schemas. |
| **Circuit MDS API** (`circuit-mds-api-spec.yaml`) | MDS-aligned trips, vehicles, and events for mobility data integration. |

## Quick Start

```bash
npm install
npm run preview        # Open API docs in browser (Redoc)
npm run lint           # Lint OpenAPI specs
npm run build          # Generate static Redoc HTML for the hub
```

## Project Structure

```
CircuitCore-API-Hub/
├── circuit-core-api-hub.yaml   # Main hub spec (Rider / Driver / Admin / Webhooks)
├── circuit-api-spec.yaml      # Legacy/unprefixed API spec with full schemas
├── circuit-mds-api-spec.yaml  # MDS trips, vehicles, events
├── redocly.yaml               # Redocly config (lint, theme, multi-API)
├── validate.js                # YAML indentation check for hub spec
├── package.json               # Scripts and Redocly CLI
├── dist/                      # Output of npm run build (optional)
└── README.md                  # This file
```

## Viewing the Docs

- **Preview (dev):** `npm run preview` — uses Redocly CLI to serve the hub spec with hot reload.
- **Static build:** `npm run build` — writes `dist/circuit-core-api-hub.html` you can open or host.
- **Existing bundle:** Open `circuit-core-api-hub.html` in the repo root in a browser (uses Redoc CDN; must be served over HTTP or from `file://` with CORS considerations).

## Validation & Linting

```bash
npm run lint              # Lint all configured APIs (Redocly)
node validate.js          # Check hub YAML indentation
```

Redocly rules can be tuned in `redocly.yaml` (e.g. `no-$ref-siblings`, `operation-operationId`).

## API Surfaces

### Rider

- Auth: login, register, social (Google/Facebook/Apple), phone/email verify, forgot/change password.
- Profile: fetch/update user, locations, address search.
- Rides: request, cancel, current ride, history, polyline, rating, report.
- Wallet: transactions, top-up options/confirm/cancel, payment settings/default, promocode.
- Other: quote, fixed stops, tips (create/confirm/cancel), notifications, global settings.

### Driver

- Auth: login, forgot password, email verify, change password.
- Profile: fetch/update driver, status (get/post), location (put).
- Rides: get/update ride, arrive, pickup, complete, cancel; fixed stops (arrive, pickup, complete, cancel); queue, history, polyline, rating.
- Other: locations, logout.

### Admin

- Settings: global settings, wallet config.
- Entities: drivers, riders, rides, vehicles, vehicle types, locations, zones, jobs, inspection forms, questions, admins, matching rules.
- Operations: wallet credit/transactions/refunds/reconciliation, dashboard (rides, drivers), metrics, reports, advertisements.
- Utilities: send test email, test mobile notification.

### Webhooks (Socket.IO)

- `driverMoved`, `rideUpdates`, `rideMessageReceived`, `rideCallRequested`, `rideCancel`, `rideCancelNoShow`, `ridePickUp`, `rideComplete`.

## Servers

The hub spec defines:

- `http://localhost:3000` — Local mock / API hub.
- `https://staging.api.ridecircuit.com` — Staging.

Authentication is **Bearer JWT** via the `Authorization` header unless otherwise noted.

## MDS API

For MDS-aligned consumers, use `circuit-mds-api-spec.yaml`:

- **Trips** — `GET /trips` (time range, provider_id, vehicle_id).
- **Vehicles** — `GET /vehicles` (provider_id, vehicle_id, status).
- **Vehicle events** — `GET /vehicles/{vehicle_id}/events` (start_time, end_time).

Base URL in spec: `https://api.ridecircuit.com/mds/v1`.

## Contributing

1. Prefer editing `circuit-core-api-hub.yaml` for Rider/Driver/Admin and webhooks.
2. Run `npm run lint` and `node validate.js` before committing.
3. Regenerate static HTML with `npm run build` if you publish the built docs.

## Support

- **Circuit Developer Support:** developers@ridecircuit.com  
- **URL:** https://developer.ridecircuit.com
