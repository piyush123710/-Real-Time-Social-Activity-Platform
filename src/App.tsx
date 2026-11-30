import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { User, Post, Message, RedisMetrics, DockerContainer } from './types';
import { SocialFeed } from './components/SocialFeed';
import { LiveChat } from './components/LiveChat';
import { ApiExplorer } from './components/ApiExplorer';
import { InfrastructureView } from './components/InfrastructureView';
import { UserRadar } from './components/UserRadar';
import { 
  Radio, MessageSquare, Code, Server, Users, BarChart3, 
  Sparkles, ShieldCheck, Zap, Globe, Flame, RefreshCw 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'feed' | 'chat' | 'api' | 'infra' | 'radar'>('feed');
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'u1',
    name: 'Alex Rivera',
    username: 'arivera',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    role: 'Lead Architect',
    status: 'online',
    region: 'US-East',
    reputation: 4820
  });

  const [posts, setPosts] = useState<Post[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [redisMetrics, setRedisMetrics] = useState<RedisMetrics>({
    connectedClients: 342,
    hitRate: 94.8,
    totalKeys: 18450,
    memoryUsedMB: 284.6,
    opsPerSec: 2450,
    evictedKeys: 12
  });
  const [dockerContainers, setDockerContainers] = useState<DockerContainer[]>([
    { id: 'cnt_1', name: 'nexus-api-gateway', image: 'node:20-alpine', status: 'running', cpuUsage: '1.4%', memoryUsage: '142MB', uptime: '4 days' },
    { id: 'cnt_2', name: 'nexus-postgres-db', image: 'postgres:16-alpine', status: 'running', cpuUsage: '0.8%', memoryUsage: '310MB', uptime: '14 days' },
    { id: 'cnt_3', name: 'nexus-redis-cache', image: 'redis:7-alpine', status: 'running', cpuUsage: '0.3%', memoryUsage: '68MB', uptime: '14 days' },
    { id: 'cnt_4', name: 'nexus-socket-worker', image: 'node:20-alpine', status: 'running', cpuUsage: '2.1%', memoryUsage: '185MB', uptime: '4 days' }
  ]);

  const [socketConnected, setSocketConnected] = useState(false);
  const [socketLatency, setSocketLatency] = useState(12);

  useEffect(() => {
    // Initial fetch
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(console.error);

    fetch('/api/messages')
      .then(res => res.json())
      .then(data => setMessages(data))
      .catch(console.error);

    fetch('/api/redis/metrics')
      .then(res => res.json())
      .then(data => setRedisMetrics(data))
      .catch(console.error);

    fetch('/api/docker/containers')
      .then(res => res.json())
      .then(data => setDockerContainers(data))
      .catch(console.error);

    // Socket.IO Connection
    const socket: Socket = io();

    socket.on('connect', () => {
      setSocketConnected(true);
    });

    socket.on('disconnect', () => {
      setSocketConnected(false);
    });

    socket.on('post:new', (newPost: Post) => {
      setPosts(prev => [newPost, ...prev]);
    });

    socket.on('post:like', ({ postId, likes, likedBy }: { postId: string; likes: number; likedBy: string[] }) => {
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes, likedBy } : p));
    });

    socket.on('comment:new', ({ postId, comment }: { postId: string; comment: any }) => {
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          const comments = p.comments || [];
          return { ...p, comments: [...comments, comment], commentsCount: comments.length + 1 };
        }
        return p;
      }));
    });

    socket.on('message:new', (msg: Message) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('redis:flush', (metrics: RedisMetrics) => {
      setRedisMetrics(metrics);
    });

    socket.on('docker:update', (containers: DockerContainer[]) => {
      setDockerContainers(containers);
    });

    socket.on('metrics:tick', (data: any) => {
      setRedisMetrics(prev => ({ ...prev, opsPerSec: data.opsPerSec, connectedClients: data.activeNow }));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleLikePost = async (postId: string) => {
    try {
      await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id })
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (postId: string, content: string) => {
    try {
      await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorId: currentUser.id, content })
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePost = async (content: string, tags: string[], image?: string) => {
    try {
      await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorId: currentUser.id, content, tags, image })
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendMessage = async (text: string, receiverId: string) => {
    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senderId: currentUser.id, receiverId, text })
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleFlushRedis = async () => {
    try {
      const res = await fetch('/api/redis/flush', { method: 'POST' });
      const data = await res.json();
      setRedisMetrics(data.metrics);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRestartContainer = async (containerId: string) => {
    try {
      const res = await fetch(`/api/docker/containers/${containerId}/restart`, { method: 'POST' });
      const data = await res.json();
      setDockerContainers(data.containers);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTriggerSimulation = async () => {
    try {
      await fetch('/api/simulation/trigger', { method: 'POST' });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Radio className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-white tracking-tight text-lg">Nexus<span className="text-indigo-400">Live</span></h1>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded-full border border-indigo-500/30">
                  v2.4 Production
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Real-Time Social & Activity Platform</p>
            </div>
          </div>

          {/* Connection Status & Current User */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
              <span className={`w-2.5 h-2.5 rounded-full ${socketConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
              <span className="text-slate-300">Socket.IO: <strong className="text-emerald-400 font-mono">{socketConnected ? 'Connected' : 'Reconnecting'}</strong></span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400 font-mono">{socketLatency}ms</span>
            </div>

            {/* Profile Dropdown / Card */}
            <div className="flex items-center gap-3 bg-slate-950/60 border border-slate-800 px-3 py-1.5 rounded-xl">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-full object-cover ring-1 ring-indigo-500/50" />
              <div className="text-left hidden sm:block">
                <div className="text-xs font-semibold text-slate-200">{currentUser.name}</div>
                <div className="text-[10px] text-indigo-400">{currentUser.role}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="bg-slate-950/40 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center space-x-1 overflow-x-auto py-2">
            {[
              { id: 'feed', label: 'Feed & Activity', icon: Flame },
              { id: 'chat', label: 'Live Chat', icon: MessageSquare },
              { id: 'api', label: 'API Explorer (17)', icon: Code },
              { id: 'infra', label: 'Redis & Docker', icon: Server },
              { id: 'radar', label: 'User Radar (524)', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 shrink-0 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 border border-indigo-500'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'feed' && (
          <SocialFeed
            posts={posts}
            currentUser={currentUser}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            onCreatePost={handleCreatePost}
            onTriggerSimulation={handleTriggerSimulation}
          />
        )}

        {activeTab === 'chat' && (
          <LiveChat
            messages={messages}
            users={[]}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
          />
        )}

        {activeTab === 'api' && (
          <ApiExplorer />
        )}

        {activeTab === 'infra' && (
          <InfrastructureView
            redisMetrics={redisMetrics}
            dockerContainers={dockerContainers}
            onFlushRedis={handleFlushRedis}
            onRestartContainer={handleRestartContainer}
          />
        )}

        {activeTab === 'radar' && (
          <UserRadar
            currentUser={currentUser}
            onSwitchUser={(user) => setCurrentUser(user)}
          />
        )}
      </main>
    </div>
  );
}
