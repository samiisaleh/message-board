| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 92.8% / 24.9% |
| Memory: Java heap used (peak / limit) | 60.3 MB / 742.4 MB |
| Garbage-collection pauses (total) | 190.3 ms |
| DB connections busy (peak, pool of 10) | 0.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 4.2 ms |
| `DELETE /api/posts/{id}/like` | 4.9 ms |
| `GET /api/posts` | 3.7 ms |
| `POST /api/auth/login` | 61.5 ms |
| `POST /api/posts` | 6.3 ms |
| `PUT /api/posts/{id}/like` | 6.2 ms |
