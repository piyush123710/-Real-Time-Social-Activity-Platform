# NexusLive — Real-Time Social & Activity Platform

NexusLive is a high-performance, full-stack real-time social and activity platform built to simulate a scalable production architecture supporting **500+ active users**, real-time WebSocket messaging, Redis caching telemetry, Docker container orchestration, and 17+ REST API endpoints.

---

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Vite
- **Backend**: Node.js, Express.js, Socket.IO
- **Real-Time Layer**: WebSocket event broadcasting (`socket.io` & `socket.io-client`)
- **Database & Caching**: PostgreSQL 16 (simulated pooling & indexing), Redis 7 (in-memory cache with `X-Cache` hit/miss headers)
- **DevOps & Infrastructure**: Docker Compose container monitoring, JWT Authentication, Multi-region edge simulation

---

## ✨ Core Features

1. **500+ Simulated User Radar**:
   - Browse and filter 524 active users across global edge regions (US-East, EU-Central, AP-South, etc.).
   - Inspect user roles, reputation scores (XP), and instantly switch your active user profile.

2. **Real-Time Activity & Social Feed**:
   - Live streaming posts, likes, comment threads, and AI-powered post drafting.
   - Redis cache status indicators (`CACHE HIT` vs `CACHE MISS`) on every post query.

3. **Live WebSocket Chat**:
   - Multi-channel real-time discussion rooms (`#general-channel`, `#devops-docker`, `#backend-postgres`, `#system-architecture`).
   - Instant message delivery with sender avatars and timestamps.

4. **17+ REST API Explorer & Live Playground**:
   - Interactive endpoint tester supporting all 17 backend routes (`/api/health`, `/api/users`, `/api/posts`, `/api/messages`, `/api/redis/metrics`, `/api/docker/containers`, etc.).
   - Live JSON response inspection, response time metrics, and HTTP status verification.

5. **Redis Caching & Docker Swarm Infrastructure**:
   - Real-time Redis metrics (hit rate, memory footprint, connected clients, ops/sec).
   - Docker container health monitors with CPU/memory metrics and graceful container restart actions.

---

## 🛠️ Getting Started & Development

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation & Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs Express + Vite middleware on port 3000):
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:3000`.

### Production Build
```bash
npm run build
npm start
```
