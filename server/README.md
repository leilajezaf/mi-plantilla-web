# FOLIO / 01 — Plantilla Editorial Full Stack

Plantilla base modular con estética **Sophisticated Editorial** (paleta off-black/off-white, bordes finos de `1px`, tipografía serif/sans-serif y estructura tipo *ledger*).

## Stack Tecnológico

- **Frontend (`client/`):** React, TypeScript, Vite, Tailwind CSS v4, Framer Motion
- **Backend (`server/`):** Node.js, Express, TypeScript, TSX, CORS, Dotenv

## Estructura del Proyecto

```text
mi-plantilla-web/
├── client/          # Frontend (Vite + React + Tailwind v4)
│   └── src/
│       ├── components/  # layout, sections, ui
│       ├── config/      # site.ts (identidad y fallback)
│       ├── lib/         # api.ts (conexión al backend)
│       ├── styles/      # theme.css (variables y tokens)
│       └── types/       # content.ts
└── server/          # Backend (Express + TypeScript)
    └── src/
        ├── config/
        ├── controllers/
        ├── models/
        └── routes/      # api.ts