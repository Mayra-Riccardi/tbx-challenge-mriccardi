# TBX Full Stack JS Challenge

Full stack solution for the TBX code challenge. It consists of two apps:

- **`server/`** — REST API (Node.js + Express) that consumes a remote CSV files service, parses each file, and exposes the aggregated data.
- **`client/`** — React app (Vite + React Bootstrap) that consumes the API and renders the data in a table with a per-file filter.

```
.
├── server/   # API — see server/README.md
└── client/   # React client — see client/README.md
```

## Node versions differ per app

The two apps target different Node versions:

| App | Node version |
|---|---|
| `server/` | **14** |
| `client/` | **16** |

Use `nvm` to switch before installing/running each one:

```bash
nvm use 14   # for the server
nvm use 16   # for the client
```

## Quick start

The client needs the API running, so **start the server first**.

**1. Backend** (terminal 1):

```bash
cd server
nvm use 14
npm install
npm start
```

**2. Frontend** (terminal 2):

```bash
cd client
nvm use 16
npm install
npm run dev
```

## Run with Docker

Alternatively, both apps can be run together with Docker Compose and each image pins its own Node version (14 for the server, 16 for the client):

```bash
docker compose up --build
```

This starts both services on the same network:

- **API** → http://localhost:3000
- **Client** → http://localhost:5173

The client reaches the API through the Vite dev proxy, which targets the `server` service by name on the Compose network (`BACKEND_URL=http://server:3000`).

Stop with `Ctrl+C` or `docker compose down`.

## Tests

The API includes a test suite (Mocha + Chai + Sinon + Supertest):

```bash
cd server
npm test
```
