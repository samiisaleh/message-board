| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 17.1 ms | 58.9 ms | 165.3 ms | ✅ |
| Writes (post, like, unlike, delete) | 15.5 ms | 40.3 ms | 144.0 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11686 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
