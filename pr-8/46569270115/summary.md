| | avg | p95 | p99 | budget |
|---|---|---|---|---|
| Reads (anonymous + members) | 3.1 ms | 7.4 ms | 15.7 ms | ✅ |
| Writes (post, like, unlike, delete) | 6.3 ms | 13.7 ms | 25.4 ms | ✅ |
| Logins (password hashing, own budget) | 103.8 ms | 172.1 ms | 202.0 ms | ✅ |

**Load:** fixed ~181 req/s after 20s warm-up, on 20k seeded posts · **Requests:** 11763 · **Failed:** 0.00% ✅ · **Couldn't keep up (dropped):** 0 ✅
