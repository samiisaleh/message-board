| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 2.9 ms | 5.7 ms | 9.4 ms | ✅ |
| Writes (post, like, unlike, delete) | 9.8 ms | 36.8 ms | 117.0 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11686 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
