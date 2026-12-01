| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 62.0% / 23.4% |
| Memory: Java heap used (peak / limit) | 59.4 MB / 742.4 MB |
| Garbage-collection pauses (total) | 205.4 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 10.0 ms |
| `DELETE /api/posts/{id}/like` | 9.4 ms |
| `GET /api/posts` | 7.0 ms |
| `POST /api/auth/register` | 87.9 ms |
| `POST /api/posts` | 14.0 ms |
| `PUT /api/posts/{id}/like` | 11.8 ms |
