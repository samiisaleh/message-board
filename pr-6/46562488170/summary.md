| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 3.4 ms | 6.7 ms | 12.4 ms | ✅ |
| Writes (post, like, unlike, delete) | 7.0 ms | 13.0 ms | 21.8 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11683 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
