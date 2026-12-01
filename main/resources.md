| Resource (peak during test) | Value |
|---|---|
| CPU (peak / average) | 65.4% / 23.8% |
| Memory: Java heap used (peak / limit) | 66.8 MB / 742.4 MB |
| Garbage-collection pauses (total) | 157.3 ms |
| DB connections busy (peak, pool of 10) | 4.0 |
| Requests waiting for a DB connection (peak) | 0.0 |
| Threads (peak) | 20.0 |

| Endpoint (server side) | p95 |
|---|---|
| `GET /api/posts` | 9.9 ms |
| `POST /api/posts` | 30.8 ms |
| `PUT /api/posts/{id}/like` | 18.9 ms |
