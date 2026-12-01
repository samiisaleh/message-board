| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 66.2% / 23.8% |
| Memory: Java heap used (peak / limit) | 64.3 MB / 742.4 MB |
| Garbage-collection pauses (total) | 218.0 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 55.1 ms |
| `DELETE /api/posts/{id}/like` | 8.9 ms |
| `GET /api/posts` | 6.1 ms |
| `POST /api/posts` | 46.4 ms |
| `PUT /api/posts/{id}/like` | 27.8 ms |
