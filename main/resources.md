| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 70.6% / 22.9% |
| Memory: Java heap used (peak / limit) | 61.0 MB / 742.4 MB |
| Garbage-collection pauses (total) | 205.3 ms |
| DB connections busy (peak, pool of 10) | 0.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 4.2 ms |
| `DELETE /api/posts/{id}/like` | 6.8 ms |
| `GET /api/posts` | 4.9 ms |
| `POST /api/posts` | 9.2 ms |
| `PUT /api/posts/{id}/like` | 7.6 ms |
