| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 68.5% / 21.7% |
| Memory: Java heap used (peak / limit) | 61.5 MB / 742.4 MB |
| Garbage-collection pauses (total) | 180.9 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 5.1 ms |
| `DELETE /api/posts/{id}/like` | 6.9 ms |
| `GET /api/posts` | 5.1 ms |
| `POST /api/posts` | 11.4 ms |
| `PUT /api/posts/{id}/like` | 9.6 ms |
