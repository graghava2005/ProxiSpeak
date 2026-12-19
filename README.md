# ProxiSpeak — Geospatial Proximity Audio Ecosystem

Status: **Phase 1 of 6** (server skeleton). Full documentation arrives in Phase 6.

## Run (Phase 1)
```powershell
cd server
npm install
copy .env.example .env      # then set JWT_SECRET (see comment in file)
npm run dev
```
Verify: open http://localhost:5000/api/health — expect `{"status":"ok","db":"connected",...}`.

Requires Node 20+ and a running MongoDB.
