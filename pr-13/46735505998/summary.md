| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 2.7 ms | 4.5 ms | 6.8 ms | ✅ |
| Writes (post, like, unlike, delete) | 4.4 ms | 6.9 ms | 10.7 ms | ✅ |
| Logins (password hashing, own budget) | 92.9 ms | 99.1 ms | 131.6 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11759 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
