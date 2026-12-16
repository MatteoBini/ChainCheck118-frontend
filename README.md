# ChainCheck118 – frontend

Certificazione su blockchain delle checklist dei mezzi di soccorso 118.
Progetto d'esame del corso di **Tecnologie Internet** (Università di Parma, corso di laurea in ingegneria informatica, elettronica e delle telecomunicazioni).

**Stack:** React 18 + TypeScript, Vite, React Router, Leaflet, Socket.IO client; in produzione nginx.

## Avvio
Prima avviare il backend (`ChainCheck118-backend`, porta 3000), poi:
```sh
docker compose -f docker-compose.dev.yml up --build -d    # sviluppo (HMR) → http://localhost:5173
docker compose up --build -d                              # produzione (nginx) → http://localhost:8080
```
Lint e typecheck: `docker compose -f docker-compose.dev.yml exec web npm run lint` (o `typecheck`).

Il frontend chiama sempre `/api/...`: Vite o nginx inoltrano al backend (`BACKEND_URL`,
default `host.docker.internal:3000`) togliendo il prefisso. Il backend non ha CORS.
Con `VITE_USE_MOCKS=true` login, recenti e centrale funzionano senza backend.

## Ruoli
Credenziali create dal seed del backend, password `password123`:

| Utente | Ruolo | Funzione |
| --- | --- | --- |
| `soccorritore` | SOCCORRITORE | checklist di turno del mezzo (`/checklist`) |
| `ispettore` | ISPETTORE | ispezioni dei mezzi (`/ispezione`) |
| `operatore` | OPERATORE | centrale: mappa in tempo reale, audit, anagrafiche (`/centrale`) |
