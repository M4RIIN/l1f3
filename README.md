# l1f3

Journal de bord et portfolio, en monorepo (npm workspaces).

- `apps/api` : API NestJS, architecture hexagonale (domaine, application, infrastructure). Endpoint de santé : `GET /api/health`.
- `apps/web` : front React (Vite), même découpage en couches. Une page de présentation au style « Sepia Industrial Retro-Futurism ». Les données affichées sont fictives.

## Démarrage

```bash
npm install
npm run dev:api   # http://localhost:3000/api/health
npm run dev:web   # http://localhost:5173
npm test
npm run build
```

Le port de l'API se règle avec `PORT`. Le serveur de développement du front relaie `/api` vers `localhost:3000`.
