| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 65.1% / 27.2% |
| Memory: Java heap used (peak / limit) | 60.7 MB / 742.4 MB |
| Garbage-collection pauses (total) | 223.2 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 16.1 ms |
| `DELETE /api/posts/{id}/like` | 7.3 ms |
| `GET /api/posts` | 5.4 ms |
| `POST /api/auth/login` | 118.6 ms |
| `POST /api/auth/register` | 88.4 ms |
| `POST /api/posts` | 42.3 ms |
| `PUT /api/posts/{id}/like` | 85.8 ms |
