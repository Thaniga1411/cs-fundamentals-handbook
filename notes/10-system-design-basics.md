# 10 · System Design Basics

System design interviews test whether you can turn vague requirements into a sensible, scalable architecture **and explain the trade-offs**. There is no single right answer.

## A framework for any design question (about 45 minutes)
1. **Requirements (5 min):** functional (what it does) and non-functional (scale, latency, availability, consistency). Ask questions.
2. **Estimates (5 min):** users, requests per second, storage per year. Rough numbers are fine.
3. **API (5 min):** the main endpoints and their inputs and outputs.
4. **Data model (5 min):** entities, and SQL or NoSQL.
5. **High-level design (10 min):** boxes and arrows: client → load balancer → services → cache → database.
6. **Deep dive (10 min):** the hardest part (feed generation, unique IDs, hot keys…).
7. **Bottlenecks and trade-offs (5 min):** single points of failure, scaling, monitoring.

## Back-of-the-envelope numbers
- 1 day ≈ 86,400 s ≈ **10⁵ seconds**
- 1 million requests/day ≈ **12 requests/second**
- Read from memory ≈ 100 ns · SSD read ≈ 100 µs · cross-continent network round trip ≈ 150 ms
- 1 KB × 1 million users = **1 GB**

## Building blocks

### Scaling
- **Vertical:** a bigger machine. Simple, but limited and a single point of failure.
- **Horizontal:** more machines behind a load balancer. Needs **stateless** servers, so keep session state in a shared store (Redis) or in signed tokens.

### Load balancer
Spreads traffic across servers using round robin, least connections or IP hashing. It also runs health checks and removes dead servers.

### Caching
Keep hot data in memory (Redis, Memcached) or close to users (a **CDN** for images, CSS and video).
- **Cache-aside:** the app checks the cache; on a miss it reads the database and fills the cache. The most common pattern.
- **Write-through:** write to the cache and the database together.
- **Eviction:** LRU is the usual choice. Set a **TTL** so stale data expires.
- Hard part: **invalidation** when data changes.

### Database scaling
- **Read replicas:** writes go to the primary and reads spread across copies. Replicas may lag slightly.
- **Sharding:** split data across databases by a key (user ID, region). Watch for hot shards and cross-shard queries.
- **Indexing** and query optimisation come before any of this.

### Message queues
Kafka, RabbitMQ and SQS let services communicate **asynchronously**. The producer drops a message and continues; consumers process it later.
- Use for: sending emails, processing uploads, absorbing traffic spikes, decoupling services.

### CAP theorem
When the network partitions, a distributed system must choose between **C**onsistency (every read sees the latest write) and **A**vailability (every request gets a response).
- Banking prefers **CP** (refuse rather than show a wrong balance).
- Social feeds prefer **AP** (show slightly stale posts rather than an error).

### Consistency models
- **Strong:** reads always reflect the latest write.
- **Eventual:** replicas converge over time.

## Monolith vs microservices

| | Monolith | Microservices |
|---|---|---|
| Deploy | One unit | Each service separately |
| Start-up speed | Fast to build | Slower: needs infrastructure |
| Scaling | Whole app together | Per service |
| Failure | One bug can take everything down | Isolated (if designed well) |
| Complexity | In the code | In the network, monitoring and data consistency |

Start with a well-structured monolith; split out services when there is a clear need.

## Reliability
- **Redundancy:** no single point of failure (multiple servers, replicas, availability zones).
- **Rate limiting:** token bucket or sliding window, to protect services from abuse.
- **Retries with exponential backoff** and **idempotency keys**, so a retried payment isn't charged twice.
- **Circuit breaker:** stop calling a failing service for a while instead of piling up timeouts.
- **Observability:** logs, metrics and traces, plus alerts.

## Worked example: URL shortener
- **Requirements:** shorten a URL, redirect fast, around 100 million new URLs a year, reads far outnumber writes.
- **API:** `POST /shorten {url}` → `{code}` · `GET /{code}` → 301/302 redirect.
- **ID generation:** base62-encode an auto-incrementing ID or a distributed ID (Snowflake). 7 characters of base62 give 62⁷ ≈ 3.5 trillion codes.
- **Storage:** a key-value table `code → long_url` (a NoSQL store works well).
- **Reads:** cache popular codes in Redis and put a CDN in front for redirects.
- **Extras:** custom aliases, expiry, click analytics sent through a queue.

**Further reading:** *Designing Data-Intensive Applications* (Martin Kleppmann) · [System Design Primer](https://github.com/donnemartin/system-design-primer)
