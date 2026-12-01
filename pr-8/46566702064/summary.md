| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 2.6 ms | 5.3 ms | 9.5 ms | ✅ |
| Writes (post, like, unlike, delete) | 7.3 ms | 15.2 ms | 96.6 ms | ✅ |

**Load:** fixed ~180 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11686 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
