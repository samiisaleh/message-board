| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 2.5 ms | 5.5 ms | 10.9 ms | ✅ |
| Writes (post, like, unlike, delete) | 11.8 ms | 45.8 ms | 173.5 ms | ✅ |
| Logins (password hashing, own budget) | 83.1 ms | 116.9 ms | 147.1 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11752 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
