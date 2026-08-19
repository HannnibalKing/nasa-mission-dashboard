# NASA Dashboard

A dependency-free mission-status API with validated, durable mission records.

```bash
npm test
npm start
```

Endpoints:

- `GET /health`
- `GET /api/missions`
- `GET /api/missions/:id`
- `POST /api/missions`
- `PUT /api/missions/:id`

Mission data is stored in `data/missions.json` using atomic replacement writes. Set `MISSIONS_FILE` to use another local path or replace the repository module with Postgres/NASA OpenData storage later.

The response contract is ready for NASA/OpenData adapters, telemetry ingestion, alert feeds, and a future visual dashboard. Keep provider credentials server-side and retain the `updatedAt` timestamp for stale-data detection. Seed records are labeled `local-seed` and are not live NASA telemetry.
