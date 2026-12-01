| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 66.8% / 21.3% |
| Memory: Java heap used (peak / limit) | 60.9 MB / 742.4 MB |
| Garbage-collection pauses (total) | 206.9 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 5.4 ms |
| `DELETE /api/posts/{id}/like` | 7.6 ms |
| `GET /api/posts` | 5.3 ms |
| `POST /api/posts` | 31.8 ms |
| `PUT /api/posts/{id}/like` | 13.0 ms |
