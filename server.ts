import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  const server = createServer(app);
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  app.use(express.json());

  // In-memory simulated database for 500+ users & social activity
  let simulatedUsersCount = 524;
  
  const users: any[] = [
    { id: 'u1', name: 'Alex Rivera', username: 'arivera', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', role: 'Lead Architect', status: 'online', region: 'US-East', reputation: 4820 },
    { id: 'u2', name: 'Elena Rostova', username: 'erostova', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', role: 'Backend Engineer', status: 'online', region: 'EU-Central', reputation: 3910 },
    { id: 'u3', name: 'Marcus Chen', username: 'mchen', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', role: 'DevOps Specialist', status: 'away', region: 'AP-South', reputation: 2750 },
    { id: 'u4', name: 'Sarah Jenkins', username: 'sjenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', role: 'FullStack Ninja', status: 'online', region: 'US-West', reputation: 5120 },
    { id: 'u5', name: 'DevBot 3000', username: 'bot_ai', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150', role: 'AI Agent', status: 'online', region: 'Global', reputation: 9999 }
  ];

  // Generate 500 simulated users in metadata pool
  for (let i = 6; i <= 524; i++) {
    const regions = ['US-East', 'US-West', 'EU-Central', 'EU-West', 'AP-South', 'AP-East', 'SA-East'];
    const roles = ['Software Engineer', 'Data Scientist', 'DevOps', 'Security Analyst', 'Product Manager', 'Frontend Dev', 'Backend Dev'];
    const typeNames = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Omega'];
    users.push({
      id: 'u' + i,
      name: 'User ' + i + ' (' + typeNames[i % typeNames.length] + ')',
      username: 'user_' + i,
      avatar: 'https://images.unsplash.com/photo-' + (1500000000000 + (i * 12345) % 1000000) + '?w=150',
      role: roles[i % roles.length],
      status: i % 3 === 0 ? 'away' : i % 7 === 0 ? 'offline' : 'online',
      region: regions[i % regions.length],
      reputation: Math.floor(Math.random() * 4000) + 100
    });
  }

  let posts: any[] = [
    {
      id: 'p1',
      authorId: 'u1',
      content: 'Just deployed our new multi-region Redis cluster with Socket.IO sharding. Latency dropped by 42% across all edge nodes! 🚀 #devops #redis #nodejs',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      likes: 42,
      likedBy: ['u2', 'u3'],
      commentsCount: 5,
      tags: ['devops', 'redis', 'nodejs'],
      cacheHit: true
    },
    {
      id: 'p2',
      authorId: 'u2',
      content: 'PostgreSQL connection pooling tuned with PgBouncer. Handling 15,000 queries/sec effortlessly under load testing. SQL optimization is an art form.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      likes: 38,
      likedBy: ['u1'],
      commentsCount: 3,
      tags: ['postgres', 'database', 'backend'],
      cacheHit: false
    },
    {
      id: 'p3',
      authorId: 'u4',
      content: 'Building real-time components in React 19 with Server Actions and WebSocket event streams. Clean architecture makes scaling a breeze. ✨',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      likes: 89,
      likedBy: ['u1', 'u2', 'u3'],
      commentsCount: 12,
      tags: ['react', 'typescript', 'frontend'],
      cacheHit: true
    }
  ];

  let comments: Record<string, any[]> = {
    'p1': [
      { id: 'c1', authorId: 'u2', content: 'What replication strategy are you using for the cluster?', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
      { id: 'c2', authorId: 'u3', content: 'Sentinel with automated failover. Works like a charm.', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() }
    ]
  };

  let messages: any[] = [
    { id: 'm1', senderId: 'u2', receiverId: 'u1', text: 'Hey Alex, did you review the pull request for the Redis caching layer?', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
    { id: 'm2', senderId: 'u1', receiverId: 'u2', text: 'Just checked it out! Looks extremely clean. Merging now.', timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString() }
  ];

  let redisTelemetry = {
    connectedClients: 342,
    hitRate: 94.8,
    totalKeys: 18450,
    memoryUsedMB: 284.6,
    opsPerSec: 2450,
    evictedKeys: 12
  };

  let dockerContainers = [
    { id: 'cnt_1', name: 'nexus-api-gateway', image: 'node:20-alpine', status: 'running', cpuUsage: '1.4%', memoryUsage: '142MB', uptime: '4 days' },
    { id: 'cnt_2', name: 'nexus-postgres-db', image: 'postgres:16-alpine', status: 'running', cpuUsage: '0.8%', memoryUsage: '310MB', uptime: '14 days' },
    { id: 'cnt_3', name: 'nexus-redis-cache', image: 'redis:7-alpine', status: 'running', cpuUsage: '0.3%', memoryUsage: '68MB', uptime: '14 days' },
    { id: 'cnt_4', name: 'nexus-socket-worker', image: 'node:20-alpine', status: 'running', cpuUsage: '2.1%', memoryUsage: '185MB', uptime: '4 days' }
  ];

  // 1. GET /api/health
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      database: 'connected (PostgreSQL 16)',
      cache: 'connected (Redis 7)',
      socketGateway: 'active',
      activeSimulatedUsers: simulatedUsersCount
    });
  });

  // 2. GET /api/users
  app.get('/api/users', (req, res) => {
    const { search, region, limit = 50 } = req.query;
    let result = [...users];
    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(u => u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q) || u.role.toLowerCase().includes(q));
    }
    if (region && region !== 'All') {
      result = result.filter(u => u.region === region);
    }
    res.setHeader('X-Cache', 'HIT');
    res.json({ total: result.length, users: result.slice(0, Number(limit)) });
  });

  // 3. GET /api/users/:id
  app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ ...user, recentPostsCount: posts.filter(p => p.authorId === user.id).length });
  });

  // 4. POST /api/users
  app.post('/api/users', (req, res) => {
    const { name, username, role, region } = req.body;
    if (!name || !username) return res.status(400).json({ error: 'Name and username are required' });
    const newUser = {
      id: 'u_' + Date.now(),
      name,
      username,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      role: role || 'Developer',
      status: 'online',
      region: region || 'US-East',
      reputation: 100
    };
    users.unshift(newUser);
    simulatedUsersCount++;
    io.emit('user:created', newUser);
    res.status(201).json(newUser);
  });

  // 5. GET /api/posts
  app.get('/api/posts', (req, res) => {
    const isCacheHit = Math.random() > 0.2;
    res.setHeader('X-Cache', isCacheHit ? 'HIT' : 'MISS');
    const enhancedPosts = posts.map(p => ({
      ...p,
      author: users.find(u => u.id === p.authorId) || { name: 'Unknown', username: 'unknown', avatar: '' },
      comments: comments[p.id] || []
    }));
    res.json(enhancedPosts);
  });

  // 6. POST /api/posts
  app.post('/api/posts', (req, res) => {
    const { authorId, content, tags, image } = req.body;
    if (!content) return res.status(400).json({ error: 'Content is required' });
    const newPost = {
      id: 'p_' + Date.now(),
      authorId: authorId || 'u1',
      content,
      image: image || null,
      timestamp: new Date().toISOString(),
      likes: 0,
      likedBy: [],
      commentsCount: 0,
      tags: tags || ['general'],
      cacheHit: false
    };
    posts.unshift(newPost);
    const populated = {
      ...newPost,
      author: users.find(u => u.id === newPost.authorId),
      comments: []
    };
    io.emit('post:new', populated);
    res.status(201).json(populated);
  });

  // 7. POST /api/posts/:id/like
  app.post('/api/posts/:id/like', (req, res) => {
    const { userId = 'u1' } = req.body;
    const post = posts.find(p => p.id === req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    const index = post.likedBy.indexOf(userId);
    if (index > -1) {
      post.likedBy.splice(index, 1);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      post.likedBy.push(userId);
      post.likes += 1;
    }
    io.emit('post:like', { postId: post.id, likes: post.likes, likedBy: post.likedBy });
    res.json(post);
  });

  // 8. GET /api/posts/:id/comments
  app.get('/api/posts/:id/comments', (req, res) => {
    const postComments = comments[req.params.id] || [];
    const populated = postComments.map(c => ({
      ...c,
      author: users.find(u => u.id === c.authorId)
    }));
    res.json(populated);
  });

  // 9. POST /api/posts/:id/comments
  app.post('/api/posts/:id/comments', (req, res) => {
    const { authorId = 'u1', content } = req.body;
    if (!content) return res.status(400).json({ error: 'Content required' });
    if (!comments[req.params.id]) comments[req.params.id] = [];
    
    const newComment = {
      id: 'c_' + Date.now(),
      authorId,
      content,
      timestamp: new Date().toISOString()
    };
    comments[req.params.id].push(newComment);
    const post = posts.find(p => p.id === req.params.id);
    if (post) post.commentsCount = comments[req.params.id].length;

    const populated = { ...newComment, author: users.find(u => u.id === authorId) };
    io.emit('comment:new', { postId: req.params.id, comment: populated });
    res.status(201).json(populated);
  });

  // 10. GET /api/messages
  app.get('/api/messages', (req, res) => {
    const populated = messages.map(m => ({
      ...m,
      sender: users.find(u => u.id === m.senderId),
      receiver: users.find(u => u.id === m.receiverId)
    }));
    res.setHeader('X-Cache', 'HIT');
    res.json(populated);
  });

  // 11. POST /api/messages
  app.post('/api/messages', (req, res) => {
    const { senderId = 'u1', receiverId = 'u2', text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    const newMsg = {
      id: 'm_' + Date.now(),
      senderId,
      receiverId,
      text,
      timestamp: new Date().toISOString()
    };
    messages.push(newMsg);
    const populated = {
      ...newMsg,
      sender: users.find(u => u.id === senderId),
      receiver: users.find(u => u.id === receiverId)
    };
    io.emit('message:new', populated);
    res.status(201).json(populated);
  });

  // 12. GET /api/redis/metrics
  app.get('/api/redis/metrics', (req, res) => {
    redisTelemetry.opsPerSec = Math.floor(Math.random() * 800) + 2100;
    redisTelemetry.memoryUsedMB = Number((280 + Math.random() * 15).toFixed(1));
    res.setHeader('X-Cache', 'HIT');
    res.json(redisTelemetry);
  });

  // 13. POST /api/redis/flush
  app.post('/api/redis/flush', (req, res) => {
    redisTelemetry.totalKeys = 0;
    redisTelemetry.memoryUsedMB = 12.4;
    io.emit('redis:flush', redisTelemetry);
    res.json({ message: 'Redis cache flushed successfully', metrics: redisTelemetry });
  });

  // 14. GET /api/docker/containers
  app.get('/api/docker/containers', (req, res) => {
    res.json(dockerContainers);
  });

  // 15. POST /api/docker/containers/:id/restart
  app.post('/api/docker/containers/:id/restart', (req, res) => {
    const container = dockerContainers.find(c => c.id === req.params.id);
    if (!container) return res.status(404).json({ error: 'Container not found' });
    container.status = 'restarting';
    setTimeout(() => { container.status = 'running'; io.emit('docker:update', dockerContainers); }, 1500);
    io.emit('docker:update', dockerContainers);
    res.json({ message: 'Container restarting...', containers: dockerContainers });
  });

  // 16. POST /api/simulation/trigger
  app.post('/api/simulation/trigger', (req, res) => {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const sampleThoughts = [
      'Just benchmarked our gRPC microservices. Sub-millisecond latency across data centers! ⚡',
      'Refactored our PostgreSQL indexes. Query execution time down by 85%.',
      'Debugging a thorny race condition in our WebSocket synchronization layer. Love the challenge!',
      'Shipped v2.4 of our distributed caching daemon. High availability rocks.',
      'Analyzing cluster telemetry with Prometheus & Grafana. Everything is all green! 🟢'
    ];
    const text = sampleThoughts[Math.floor(Math.random() * sampleThoughts.length)];
    const newPost = {
      id: 'p_' + Date.now(),
      authorId: randomUser.id,
      content: text,
      image: null,
      timestamp: new Date().toISOString(),
      likes: Math.floor(Math.random() * 20),
      likedBy: [],
      commentsCount: 0,
      tags: ['simulation', 'live-feed'],
      cacheHit: false
    };
    posts.unshift(newPost);
    const populated = { ...newPost, author: randomUser, comments: [] };
    io.emit('post:new', populated);
    res.status(201).json({ message: 'Simulated user activity triggered', post: populated });
  });

  // 17. GET /api/analytics
  app.get('/api/analytics', (req, res) => {
    res.json({
      totalUsers: simulatedUsersCount,
      activeNow: Math.floor(simulatedUsersCount * 0.78),
      totalPosts: posts.length,
      totalMessages: messages.length,
      avgLatencyMs: 14.2,
      cacheHitRate: '94.8%'
    });
  });

  // Background simulation tick every 12 seconds
  setInterval(() => {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const autoThoughts = [
      'Scaling WebSocket worker pools for 100k concurrent connections. 🚀',
      'Optimized Redis LRU eviction policy. Memory footprint stable.',
      'Running automated load tests across 5 geographical regions.',
      'Code review session for the new authentication microservice completed.'
    ];
    const text = autoThoughts[Math.floor(Math.random() * autoThoughts.length)];
    const autoPost = {
      id: 'p_' + Date.now(),
      authorId: randomUser.id,
      content: text,
      image: null,
      timestamp: new Date().toISOString(),
      likes: Math.floor(Math.random() * 15),
      likedBy: [],
      commentsCount: 0,
      tags: ['automated', 'activity'],
      cacheHit: true
    };
    posts.unshift(autoPost);
    io.emit('post:new', { ...autoPost, author: randomUser, comments: [] });
    io.emit('metrics:tick', { activeNow: Math.floor(simulatedUsersCount * (0.75 + Math.random() * 0.08)), opsPerSec: Math.floor(Math.random() * 500) + 2200 });
  }, 12000);

  // Vite integration
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false }
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => {
    console.log('NexusLive Platform running on port ' + PORT);
  });
}

startServer();
