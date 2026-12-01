| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 48.7% / 25.6% |
| Memory: Java heap used (peak / limit) | 61.5 MB / 742.4 MB |
| Garbage-collection pauses (total) | 236.2 ms |
| DB connections busy (peak, pool of 10) | 1.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `DELETE /api/posts/{id}` | 20.5 ms |
| `DELETE /api/posts/{id}/like` | 10.7 ms |
| `GET /api/posts` | 7.6 ms |
| `POST /api/posts` | 15.9 ms |
| `PUT /api/posts/{id}/like` | 15.7 ms |
