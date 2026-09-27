# Cosmic Hindu Calendar

A Rails API backend (with an ActiveAdmin panel) paired with a Next.js frontend.

- `backend/` — Rails API + ActiveAdmin (mounted at `/admin`)
- `frontend/` — Next.js app, proxies `/api/*`, `/admin/*`, `/assets/*`, and `/up` to the Rails backend

## Getting started

Install dependencies once:

```bash
cd backend && bundle install
cd frontend && npm install
```

Then, from the repo root, start both servers together:

```bash
bin/dev
```

This runs the Rails backend on `http://localhost:3001` and the Next.js frontend on `http://localhost:3000`. Open [http://localhost:3000](http://localhost:3000) in your browser — API, admin panel, and asset requests are transparently proxied to the backend.

## Deploying

See `Dockerfile` and `config/deploy.yml` (Kamal) for the production build, which mirrors this same topology (Next.js on port 3000 as the public entry point, Rails on port 3001 internally).
