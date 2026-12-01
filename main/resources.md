| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 47.1% / 25.6% |
| Memory: Java heap used (peak / limit) | 69.0 MB / 742.4 MB |
| Garbage-collection pauses (total) | 291.6 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 10.2 ms |
| `DELETE /api/posts/{id}/like` | 11.1 ms |
| `GET /api/posts` | 8.9 ms |
| `POST /api/posts` | 13.9 ms |
| `PUT /api/posts/{id}/like` | 14.9 ms |
