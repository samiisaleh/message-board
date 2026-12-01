| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 2.5 ms | 5.6 ms | 9.5 ms | ✅ |
| Writes (post, like, unlike, delete) | 5.8 ms | 10.8 ms | 34.4 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11675 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
