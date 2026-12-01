| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 16.2 ms | 11.3 ms | 474.8 ms | ✅ |
| Writes (post, like, unlike, delete) | 19.0 ms | 19.9 ms | 385.3 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11681 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 6 ✅
