| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 52.3% / 29.7% |
| Memory: Java heap used (peak / limit) | 68.4 MB / 742.4 MB |
| Garbage-collection pauses (total) | 220.9 ms |
| DB connections busy (peak, pool of 10) | 8.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `GET /api/posts` | 58.9 ms |
| `POST /api/posts` | 59.1 ms |
| `PUT /api/posts/{id}/like` | 63.3 ms |
