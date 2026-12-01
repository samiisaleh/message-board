| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 1.9 ms | 3.4 ms | 5.0 ms | ✅ |
| Writes (post, like, unlike, delete) | 3.5 ms | 5.8 ms | 8.0 ms | ✅ |
| Logins (password hashing, own budget) | 56.9 ms | 61.9 ms | 67.6 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11745 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
