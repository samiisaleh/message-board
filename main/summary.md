| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 1.6 ms | 2.8 ms | 4.2 ms | ✅ |
| Writes (post, like, unlike, delete) | 5.8 ms | 15.8 ms | 85.0 ms | ✅ |
| Logins (password hashing, own budget) | 69.1 ms | 72.5 ms | 79.9 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11757 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
