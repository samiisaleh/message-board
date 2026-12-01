| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 63.3% / 28.4% |
| Memory: Java heap used (peak / limit) | 61.8 MB / 742.4 MB |
| Garbage-collection pauses (total) | 241.4 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 73.1 ms |
| `DELETE /api/posts/{id}/like` | 11.5 ms |
| `GET /api/posts` | 6.9 ms |
| `POST /api/auth/login` | 124.2 ms |
| `POST /api/auth/register` | 88.4 ms |
| `POST /api/posts` | 48.4 ms |
| `PUT /api/posts/{id}/like` | 82.4 ms |
