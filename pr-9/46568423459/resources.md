| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 71.1% / 21.1% |
| Memory: Java heap used (peak / limit) | 62.6 MB / 742.4 MB |
| Garbage-collection pauses (total) | 214.7 ms |
| DB connections busy (peak, pool of 10) | 2.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 5.8 ms |
| `DELETE /api/posts/{id}/like` | 7.3 ms |
| `GET /api/posts` | 5.1 ms |
| `POST /api/posts` | 43.8 ms |
| `PUT /api/posts/{id}/like` | 51.5 ms |
