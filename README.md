# NASA Dashboard

A dependency-free mission-status API baseline with validated mission records.

```bash
npm test
npm start
```

Endpoints: `GET /health` and `GET /api/missions`.

The response contract is ready for NASA/OpenData adapters, telemetry ingestion, alert feeds, and a future visual dashboard. Keep provider credentials server-side and retain the `updatedAt` timestamp for stale-data detection.
