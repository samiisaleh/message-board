| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 4.4 ms | 7.5 ms | 34.6 ms | ✅ |
| Writes (post, like, unlike, delete) | 7.9 ms | 14.1 ms | 71.6 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11670 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
