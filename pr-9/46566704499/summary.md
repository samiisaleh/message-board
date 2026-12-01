| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 3.7 ms | 7.0 ms | 15.4 ms | ✅ |
| Writes (post, like, unlike, delete) | 10.2 ms | 25.9 ms | 120.9 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11685 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
