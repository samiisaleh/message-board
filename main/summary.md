| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 4.1 ms | 8.4 ms | 16.5 ms | ✅ |
| Writes (post, like, unlike, delete) | 14.0 ms | 49.9 ms | 185.0 ms | ✅ |
| Logins (password hashing, own budget) | 92.0 ms | 138.5 ms | 178.3 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11752 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
