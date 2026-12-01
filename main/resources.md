| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 69.5% / 26.4% |
| Memory: Java heap used (peak / limit) | 63.0 MB / 742.4 MB |
| Garbage-collection pauses (total) | 243.3 ms |
| DB connections busy (peak, pool of 10) | 9.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 9.0 ms |
| `DELETE /api/posts/{id}/like` | 11.0 ms |
| `GET /api/posts` | 14.6 ms |
| `POST /api/posts` | 17.5 ms |
| `PUT /api/posts/{id}/like` | 20.4 ms |
