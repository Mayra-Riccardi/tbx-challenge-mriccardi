# TBX Files API

REST API that consumes a remote CSV files service, parses each file, and exposes the aggregated data via HTTP.

## Requirements

- Node.js **14** (use `nvm use 14`)
- npm 6+

## Installation

```bash
npm install
```

## Running the server

```bash
npm start           # production mode
npm run dev         # development mode
```

The server listens on **port 3000** by default. Configurable via the `PORT` env variable.

## Running tests

```bash
npm test                                  # runs all tests
npm test -- --grep "GET /files/data"      # runs a specific suite
```

Tests use Mocha + Chai. Integration tests use Sinon for repository stubs and Supertest for HTTP simulation.

## Running the linter

```bash
npm run lint        
npm run lint:fix
```

Code style follows [StandardJS](https://standardjs.com).

## Endpoints

### GET /files/data

Returns aggregated CSV data from all files available in the upstream service.
Files that fail to download are logged and excluded from the response.

**Query parameters:**
- `fileName` — return data only for the specified file. Responds 404 if the file does not exist.

**Example:**

```bash
curl http://localhost:3000/files/data
curl http://localhost:3000/files/data?fileName=test2.csv
```

**Response (200):**

```json
[
  {
    "file": "test1.csv",
    "lines": [
      { "text": "RgTya", "number": 64075909, "hex": "70ad29aacf0b690b0467fe2b2767f765" }
    ]
  }
]
```

**Response (404):**

```json
{ "error": "File not found: missing.csv" }
```

### GET /files/list

Returns the raw list of files available in the upstream service.

**Example:**

```bash
curl http://localhost:3000/files/list
```

**Response (200):**

```json
{ "files": ["test1.csv", "test2.csv", "test3.csv"] }
```

## Project structure

```
server/
├── src/
│   ├── routes/             # URL definitions
│   ├── controllers/        # request/response handling
│   ├── services/           # business logic
│   ├── repositories/       # external API client (axios)
│   ├── middlewares/        # error handler
│   ├── utils/              # pure utilities (CSV parser)
│   ├── config/             # constants (URLs, API key, port)
│   ├── app.js              # Express app definition
│   └── server.js           # HTTP server entry point
└── test/                   # Mocha tests
```

## Configuration

The app reads from `src/config/index.js` and supports environment variable overrides:

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port |
| `EXTERNAL_API_URL` | `https://echo-serv.tbxnet.com/v1` | Upstream base URL |
| `EXTERNAL_API_KEY` | `aSuperSecretKey` | Upstream bearer token |

## Notes

- This project targets **Node 14**. Because of that, dependencies are pinned to the last versions that still support it: Express 4 (v5 needs Node 18+), Mocha 10, Chai 4.
