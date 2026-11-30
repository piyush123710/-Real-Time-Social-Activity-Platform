export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  role: string;
  status: 'online' | 'away' | 'offline';
  region: string;
  reputation: number;
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
  author?: User;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  image?: string | null;
  timestamp: string;
  likes: number;
  likedBy: string[];
  commentsCount: number;
  tags: string[];
  cacheHit?: boolean;
  author?: User;
  comments?: Comment[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  sender?: User;
  receiver?: User;
}

export interface RedisMetrics {
  connectedClients: number;
  hitRate: number;
  totalKeys: number;
  memoryUsedMB: number;
  opsPerSec: number;
  evictedKeys: number;
}

export interface DockerContainer {
  id: string;
  name: string;
  image: string;
  status: 'running' | 'restarting' | 'stopped';
  cpuUsage: string;
  memoryUsage: string;
  uptime: string;
}
