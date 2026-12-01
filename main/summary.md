| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 7.5 ms | 15.9 ms | 40.2 ms | ✅ |
| Writes (post, like, unlike, delete) | 10.0 ms | 20.4 ms | 100.2 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11681 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
