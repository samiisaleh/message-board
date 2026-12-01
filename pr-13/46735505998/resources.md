| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 90.3% / 32.3% |
| Memory: Java heap used (peak / limit) | 60.8 MB / 742.4 MB |
| Garbage-collection pauses (total) | 241.7 ms |
| DB connections busy (peak, pool of 10) | 0.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 4.5 ms |
| `DELETE /api/posts/{id}/like` | 6.2 ms |
| `GET /api/posts` | 4.4 ms |
| `POST /api/auth/login` | 111.2 ms |
| `POST /api/posts` | 7.7 ms |
| `PUT /api/posts/{id}/like` | 7.4 ms |
