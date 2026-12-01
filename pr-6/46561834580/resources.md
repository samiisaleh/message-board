| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 48.8% / 24.3% |
| Memory: Java heap used (peak / limit) | 63.3 MB / 742.4 MB |
| Garbage-collection pauses (total) | 246.4 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 7.4 ms |
| `DELETE /api/posts/{id}/like` | 9.9 ms |
| `GET /api/posts` | 6.7 ms |
| `POST /api/posts` | 13.3 ms |
| `PUT /api/posts/{id}/like` | 12.4 ms |
