# MERN + LLM Prototype

## Stack
- **Frontend**: React 19 + TypeScript + Vite (port 5173)
- **Backend**: Node 24 + Express + TypeScript + tsx (port 3001)
- **Database**: MongoDB 8.3 via Mongoose (local service, always running)
- **LLM**: Anthropic SDK → `claude-haiku-4-5-20251001`
- **Validation**: Zod
- **Testing**: Vitest
- **Package manager**: pnpm workspaces

## Quick start

```bash
# 1. Copy env and add your key
cp .env.example .env
# Edit .env: set ANTHROPIC_API_KEY

# 2. Install deps
pnpm install

# 3. Run both dev servers
pnpm dev
```

Frontend: http://localhost:5173  
Backend:  http://localhost:3001/health

## Project layout
```
mern-llm-proto/
├── client/          React + Vite
│   └── src/
│       ├── main.tsx
│       └── App.tsx
└── server/          Express + Mongoose
    └── src/
        ├── index.ts
        ├── db/connect.ts
        ├── llm/client.ts
        ├── routes/health.ts
        ├── routes/chat.ts
        ├── schemas/item.ts
        └── __tests__/
```

## Commands
| Command | What it does |
|---|---|
| `pnpm dev` | Start client + server in watch mode |
| `pnpm test` | Run Vitest in server |
| `pnpm build` | Type-check + compile both packages |

## Environment variables
See `.env.example`. Never commit `.env`.

## MongoDB
The MongoDB Windows service starts automatically on boot.  
mongod binary: `C:\Program Files\MongoDB\Server\8.3\bin\mongod.exe`  
Default URI: `mongodb://localhost:27017/mern-llm-proto`
