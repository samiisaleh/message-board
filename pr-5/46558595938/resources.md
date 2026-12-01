| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 52.0% / 27.5% |
| Memory: Java heap used (peak / limit) | 64.0 MB / 742.4 MB |
| Garbage-collection pauses (total) | 349.4 ms |
| DB connections busy (peak, pool of 10) | 7.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 26.2 ms |
| `DELETE /api/posts/{id}/like` | 29.7 ms |
| `GET /api/posts` | 49.9 ms |
| `POST /api/posts` | 38.2 ms |
| `PUT /api/posts/{id}/like` | 34.7 ms |
