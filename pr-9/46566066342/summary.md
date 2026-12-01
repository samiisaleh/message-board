| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 3.6 ms | 8.0 ms | 19.8 ms | ✅ |
| Writes (post, like, unlike, delete) | 7.5 ms | 15.4 ms | 41.7 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11691 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
