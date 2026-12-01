| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 93.7% / 22.2% |
| Memory: Java heap used (peak / limit) | 61.5 MB / 742.4 MB |
| Garbage-collection pauses (total) | 191.1 ms |
| DB connections busy (peak, pool of 10) | 0.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 4.0 ms |
| `DELETE /api/posts/{id}/like` | 4.0 ms |
| `GET /api/posts` | 2.9 ms |
| `POST /api/auth/login` | 88.0 ms |
| `POST /api/posts` | 19.9 ms |
| `PUT /api/posts/{id}/like` | 38.2 ms |
