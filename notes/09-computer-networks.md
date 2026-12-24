# 09 · Computer Networks

## The layer models

| OSI layer | TCP/IP layer | Job | Examples |
|---|---|---|---|
| 7 Application | Application | What the user's program speaks | HTTP, DNS, SMTP, FTP |
| 6 Presentation | Application | Encoding, encryption | TLS, JSON, JPEG |
| 5 Session | Application | Opening and managing sessions | Sockets |
| 4 Transport | Transport | Process-to-process delivery, ports | **TCP, UDP** |
| 3 Network | Internet | Routing between networks, IP addresses | **IP**, ICMP |
| 2 Data link | Link | Delivery on one local network, MAC addresses | Ethernet, Wi-Fi |
| 1 Physical | Link | Bits on the wire or radio | Cables, signals |

## TCP vs UDP

| | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Reliability | Guaranteed, ordered, retransmits lost packets | Best effort; packets can be lost or reordered |
| Flow/congestion control | Yes | No |
| Overhead | Higher | Lower |
| Used for | Web, email, file transfer, databases | Video calls, gaming, DNS, live streaming |

**3-way handshake:** client `SYN` → server `SYN-ACK` → client `ACK`. Closing uses a 4-step `FIN`/`ACK` exchange.

## What happens when you type a URL and press Enter?
A favourite interview question. Walk through it in order:
1. **DNS lookup:** the browser cache, then the OS cache, then the resolver, then the root → TLD (`.com`) → authoritative server, which returns the IP address.
2. **TCP connection** to that IP on port 443 (3-way handshake).
3. **TLS handshake:** agree on encryption, verify the server's certificate, exchange keys.
4. **HTTP request:** `GET / HTTP/1.1` with headers (host, cookies, user agent).
5. The server (often behind a **load balancer** and **CDN**) processes it and sends an **HTTP response** with a status code and body.
6. The **browser renders** the page: parse HTML → build the DOM → fetch CSS/JS/images → layout → paint.

## HTTP essentials

**Methods:** `GET` (read), `POST` (create), `PUT` (replace), `PATCH` (partial update), `DELETE`.
*Idempotent* means repeating the request has the same effect: `GET`, `PUT` and `DELETE` are idempotent; `POST` is not.

**Status codes:**

| Range | Meaning | Common ones |
|---|---|---|
| 2xx | Success | 200 OK, 201 Created, 204 No Content |
| 3xx | Redirect | 301 Moved Permanently, 302 Found, 304 Not Modified |
| 4xx | Client error | 400 Bad Request, 401 Unauthorised, 403 Forbidden, 404 Not Found, 429 Too Many Requests |
| 5xx | Server error | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

**401 vs 403:** 401 means "I don't know who you are" (log in); 403 means "I know who you are, but you're not allowed".

**HTTP versions:** HTTP/1.1 (one request at a time per connection), HTTP/2 (multiplexed streams over one connection), HTTP/3 (runs over QUIC on UDP, so a lost packet doesn't block other streams).

**HTTPS** = HTTP over TLS: encryption, integrity and server authentication via certificates.

## Cookies, sessions and tokens
- **Cookie:** a small piece of data the browser stores and sends back automatically. Flags: `HttpOnly` (no JavaScript access), `Secure` (HTTPS only), `SameSite` (limits cross-site sending, which helps against CSRF).
- **Session:** the server stores state and the cookie holds only a session ID.
- **JWT:** a signed token holding claims. The server can verify it without a lookup, but it is hard to revoke before it expires.

## REST vs GraphQL vs WebSockets
- **REST:** resources at URLs plus HTTP methods. Simple and cacheable.
- **GraphQL:** one endpoint; the client asks for exactly the fields it needs.
- **WebSockets:** a persistent two-way connection for real-time features (chat, live scores).

## IP addressing basics
- IPv4 is 32-bit (`192.168.1.10`); IPv6 is 128-bit.
- **Private ranges:** `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
- **CIDR:** `/24` means the first 24 bits are the network, leaving 256 addresses.
- **NAT** lets many private devices share one public IP address.
- **DHCP** hands out IP addresses automatically. **ARP** maps an IP address to a MAC address on the local network.

## Common security terms
- **XSS:** injected scripts run in other users' browsers. Prevent it by escaping output and using a Content Security Policy.
- **CSRF:** a malicious site makes your browser send a request with your cookies. Prevent it with CSRF tokens and `SameSite` cookies.
- **SQL injection:** user input changes the meaning of a query. Prevent it with **parameterised queries**.
- **DDoS:** overwhelming a service with traffic. Mitigate with rate limiting, CDNs and scrubbing services.

**Further reading:** *Computer Networking: A Top-Down Approach* (Kurose & Ross) · [MDN: HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [OWASP Top 10](https://owasp.org/www-project-top-ten/)
