| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 5.4 ms | 9.1 ms | 87.4 ms | ✅ |
| Writes (post, like, unlike, delete) | 9.3 ms | 16.7 ms | 118.8 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11673 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
