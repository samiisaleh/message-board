| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 55.4% / 25.8% |
| Memory: Java heap used (peak / limit) | 64.6 MB / 742.4 MB |
| Garbage-collection pauses (total) | 210.2 ms |
| DB connections busy (peak, pool of 10) | 2.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 10.9 ms |
| `DELETE /api/posts/{id}/like` | 11.7 ms |
| `GET /api/posts` | 5.9 ms |
| `POST /api/auth/login` | 158.1 ms |
| `POST /api/auth/register` | 204.7 ms |
| `POST /api/posts` | 14.1 ms |
| `PUT /api/posts/{id}/like` | 12.2 ms |
