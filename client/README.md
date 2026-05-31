# TBX Files Client

React client for the TBX Files API. Renders the aggregated CSV data in a table with a per-file filter.

## Requirements

- Node.js **16** (use `nvm use 16`)
- npm 8+

## Installation

```bash
npm install
```

## Running the client

```bash
npm run dev      
npm run build    
npm run preview 
```

The dev server runs on **port 5173** by default. API calls to `/files/*` are proxied to the backend at `http://localhost:3000` (configured in `vite.config.js`).

⚠️ **The backend must be running** at `http://localhost:3000` for the client to load data.

## Running the linter

```bash
npm run lint        # check style
npm run lint:fix    # auto-fix violations
```

## Features

- Renders files data in a React Bootstrap table (4 columns: File Name, Text, Number, Hex)
- File name filter (consumes `GET /files/list` for the options)
- Empty file message when a selected file has no valid lines
- Loading spinner and error alert (using React Bootstrap components)

## Project structure

```
client/
├── src/
│   ├── api/
│   │   └── files.js          # API client (mirrors backend repository)
│   ├── components/
│   │   └── FilesTable.jsx     # Presentational table component
│   ├── App.jsx               # Container: state, fetch, layout
│   ├── index.css             # Global styles + CSS custom properties
│   └── main.jsx              # Entry point
├── index.html
├── package.json
└── vite.config.js            # Vite config with backend proxy
```
