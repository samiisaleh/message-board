| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 50.1% / 26.4% |
| Memory: Java heap used (peak / limit) | 59.2 MB / 742.4 MB |
| Garbage-collection pauses (total) | 217.2 ms |
| DB connections busy (peak, pool of 10) | 2.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 8.0 ms |
| `DELETE /api/posts/{id}/like` | 11.6 ms |
| `GET /api/posts` | 6.3 ms |
| `POST /api/auth/login` | 172.6 ms |
| `POST /api/posts` | 13.6 ms |
| `PUT /api/posts/{id}/like` | 12.6 ms |
