| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 62.2% / 26.1% |
| Memory: Java heap used (peak / limit) | 61.5 MB / 742.4 MB |
| Garbage-collection pauses (total) | 220.8 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 8.4 ms |
| `DELETE /api/posts/{id}/like` | 8.9 ms |
| `GET /api/posts` | 6.1 ms |
| `POST /api/auth/register` | 105.7 ms |
| `POST /api/posts` | 12.1 ms |
| `PUT /api/posts/{id}/like` | 10.3 ms |
