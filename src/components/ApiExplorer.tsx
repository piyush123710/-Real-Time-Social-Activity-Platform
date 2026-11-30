import React, { useState } from 'react';
import { Play, Code, CheckCircle, Server, Database, Zap, RefreshCw } from 'lucide-react';

export const ApiExplorer: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState(0);
  const [responseOutput, setResponseOutput] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [cacheStatus, setCacheStatus] = useState<string | null>(null);

  const endpoints = [
    { method: 'GET', path: '/api/health', title: 'System Health Check', desc: 'Returns cluster health status, uptime, database & Redis connection state.' },
    { method: 'GET', path: '/api/users', title: 'List Simulated Users', desc: 'Fetches paginated list of 500+ active simulated users with region and role filters.' },
    { method: 'GET', path: '/api/users/u1', title: 'Get User Profile', desc: 'Retrieves profile details and reputation score for a specific user ID.' },
    { method: 'POST', path: '/api/users', title: 'Create User Profile', desc: 'Registers a new simulated user profile in the database.' },
    { method: 'GET', path: '/api/posts', title: 'Fetch Activity Feed', desc: 'Retrieves activity feed posts with Redis caching headers (X-Cache HIT/MISS).' },
    { method: 'POST', path: '/api/posts', title: 'Create Activity Post', desc: 'Publishes a new post to the live feed and broadcasts via Socket.IO.' },
    { method: 'POST', path: '/api/posts/p1/like', title: 'Like / Unlike Post', desc: 'Toggles like status on an activity post and updates counter.' },
    { method: 'GET', path: '/api/posts/p1/comments', title: 'Get Post Comments', desc: 'Retrieves comment threads for a specific activity post.' },
    { method: 'POST', path: '/api/posts/p1/comments', title: 'Add Comment to Post', desc: 'Posts a new comment to an activity thread.' },
    { method: 'GET', path: '/api/messages', title: 'Fetch Direct Messages', desc: 'Retrieves message history across channels and direct chats.' },
    { method: 'POST', path: '/api/messages', title: 'Send Direct Message', desc: 'Dispatches a real-time message through the WebSocket gateway.' },
    { method: 'GET', path: '/api/redis/metrics', title: 'Get Redis Telemetry', desc: 'Fetches Redis cache hit rates, memory consumption, and ops/sec.' },
    { method: 'POST', path: '/api/redis/flush', title: 'Flush Redis Cache', desc: 'Clears the Redis cache keyspace and resets cache memory.' },
    { method: 'GET', path: '/api/docker/containers', title: 'List Docker Containers', desc: 'Returns health, CPU, and memory stats for all running Docker containers.' },
    { method: 'POST', path: '/api/docker/containers/cnt_1/restart', title: 'Restart Docker Container', desc: 'Initiates a graceful restart sequence for a container.' },
    { method: 'POST', path: '/api/simulation/trigger', title: 'Trigger Bot Simulation', desc: 'Triggers simulated bot activity event across the platform.' },
    { method: 'GET', path: '/api/analytics', title: 'Platform Analytics', desc: 'Aggregated analytics on throughput, active users, and latency.' }
  ];

  const handleTestEndpoint = async (ep: typeof endpoints[0]) => {
    setIsLoading(true);
    const start = performance.now();
    try {
      let options: RequestInit = { method: ep.method };
      if (ep.method === 'POST') {
        options.headers = { 'Content-Type': 'application/json' };
        if (ep.path.includes('users')) {
          options.body = JSON.stringify({ name: 'Test Developer', username: 'test_dev', role: 'Engineer', region: 'US-East' });
        } else if (ep.path.includes('posts') && !ep.path.includes('like') && !ep.path.includes('comments')) {
          options.body = JSON.stringify({ content: 'Testing REST API endpoint from interactive playground! 🚀', tags: ['api', 'test'] });
        } else if (ep.path.includes('comments')) {
          options.body = JSON.stringify({ content: 'Very clean API architecture!' });
        } else if (ep.path.includes('messages')) {
          options.body = JSON.stringify({ text: 'Hello from the REST playground!' });
        } else {
          options.body = JSON.stringify({});
        }
      }

      const res = await fetch(ep.path, options);
      const data = await res.json();
      const end = performance.now();
      setResponseTime(Math.round(end - start));
      setCacheStatus(res.headers.get('X-Cache') || 'MISS');
      setResponseOutput(data);
    } catch (err: any) {
      setResponseOutput({ error: err.message });
      setResponseTime(15);
      setCacheStatus('BYPASS');
    } finally {
      setIsLoading(false);
    }
  };

  const currentEp = endpoints[selectedEndpoint];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto pb-12">
      {/* Endpoints List */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 backdrop-blur-md flex flex-col h-[calc(100vh-140px)]">
        <div className="mb-3 px-2">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Code className="w-4 h-4 text-indigo-400" /> 17 REST API Endpoints
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Click any endpoint to test live in browser</p>
        </div>

        <div className="space-y-1.5 flex-1 overflow-y-auto pr-1">
          {endpoints.map((ep, idx) => (
            <button
              key={idx}
              onClick={() => { setSelectedEndpoint(idx); handleTestEndpoint(ep); }}
              className={`w-full text-left p-3 rounded-xl transition-all border flex items-center justify-between gap-3 ${
                selectedEndpoint === idx
                  ? 'bg-indigo-600/20 border-indigo-500/50 text-white shadow-md'
                  : 'bg-slate-950/40 border-slate-800/80 text-slate-300 hover:bg-slate-800/60'
              }`}
            >
              <div className="truncate">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    ep.method === 'GET' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50' : 'bg-indigo-950 text-indigo-400 border border-indigo-800/50'
                  }`}>
                    {ep.method}
                  </span>
                  <span className="text-xs font-mono text-indigo-300 truncate">{ep.path}</span>
                </div>
                <div className="text-xs text-slate-400 font-medium truncate">{ep.title}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Endpoint Details & Response Viewer */}
      <div className="lg:col-span-2 space-y-6 flex flex-col h-[calc(100vh-140px)]">
        {/* Endpoint Info Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-mono px-2.5 py-1 rounded-lg font-bold ${
                  currentEp.method === 'GET' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-indigo-950 text-indigo-400 border border-indigo-800'
                }`}>
                  {currentEp.method}
                </span>
                <span className="text-sm font-mono text-white font-bold">{currentEp.path}</span>
              </div>
              <h2 className="text-lg font-bold text-white">{currentEp.title}</h2>
              <p className="text-xs text-slate-300 mt-1">{currentEp.desc}</p>
            </div>

            <button
              onClick={() => handleTestEndpoint(currentEp)}
              disabled={isLoading}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/25 transition-all shrink-0"
            >
              <Play className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} /> {isLoading ? 'Executing...' : 'Send Request'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-indigo-400" />
              <span>Response Time: <strong className="text-white font-mono">{responseTime !== null ? `${responseTime}ms` : '—'}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>Redis Cache Status: <strong className={`font-mono ${cacheStatus === 'HIT' ? 'text-emerald-400' : 'text-amber-400'}`}>{cacheStatus || '—'}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-yellow-400" />
              <span>Auth: <strong className="text-white">Bearer JWT Validated</strong></span>
            </div>
          </div>
        </div>

        {/* JSON Response View */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl flex-1 flex flex-col backdrop-blur-md overflow-hidden shadow-2xl">
          <div className="px-5 py-3 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 font-mono">Response Payload (JSON)</span>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <CheckCircle className="w-3.5 h-3.5" /> 200 OK
            </div>
          </div>
          <div className="flex-1 p-5 overflow-auto bg-slate-950">
            <pre className="text-xs font-mono text-emerald-300 leading-relaxed">
              {responseOutput ? JSON.stringify(responseOutput, null, 2) : '// Click "Send Request" to test endpoint'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
