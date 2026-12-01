| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 3.0 ms | 6.4 ms | 12.2 ms | ✅ |
| Writes (post, like, unlike, delete) | 5.3 ms | 12.7 ms | 19.2 ms | ✅ |
| Logins (password hashing, own budget) | 100.1 ms | 153.4 ms | 169.2 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11750 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
