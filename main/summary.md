| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 2.3 ms | 4.9 ms | 7.9 ms | ✅ |
| Writes (post, like, unlike, delete) | 4.8 ms | 9.3 ms | 16.3 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11676 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
