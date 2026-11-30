import React, { useState, useEffect } from 'react';
import { DockerContainer, RedisMetrics } from '../types';
import { Server, Database, RefreshCw, Cpu, HardDrive, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

interface InfrastructureViewProps {
  redisMetrics: RedisMetrics;
  dockerContainers: DockerContainer[];
  onFlushRedis: () => void;
  onRestartContainer: (containerId: string) => void;
}

export const InfrastructureView: React.FC<InfrastructureViewProps> = ({
  redisMetrics,
  dockerContainers,
  onFlushRedis,
  onRestartContainer
}) => {
  const [isFlushing, setIsFlushing] = useState(false);
  const [restartingId, setRestartingId] = useState<string | null>(null);

  const handleFlush = () => {
    setIsFlushing(true);
    onFlushRedis();
    setTimeout(() => setIsFlushing(false), 800);
  };

  const handleRestart = (id: string) => {
    setRestartingId(id);
    onRestartContainer(id);
    setTimeout(() => setRestartingId(null), 1500);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
              <Server className="w-3.5 h-3.5 text-indigo-400" /> Infrastructure & Caching Telemetry
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Redis Caching & Docker Swarm</h1>
            <p className="text-slate-300 text-sm mt-1">
              Monitor real-time Redis cache hit ratios, memory pools, and Docker container orchestration.
            </p>
          </div>
          <button
            onClick={handleFlush}
            disabled={isFlushing}
            className="px-4 py-2.5 bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-300 rounded-xl font-medium text-xs flex items-center gap-2 transition-all shadow-lg active:scale-95"
          >
            <RefreshCw className={`w-4 h-4 ${isFlushing ? 'animate-spin' : ''}`} /> Flush Redis Cache
          </button>
        </div>
      </div>

      {/* Redis Metrics Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" /> Redis In-Memory Cache Cluster
          </h2>
          <span className="text-xs text-emerald-400 font-mono bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/50">
            Cluster Status: Optimal (Active)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-lg">
            <div className="text-xs text-slate-400 mb-1">Cache Hit Rate</div>
            <div className="text-3xl font-extrabold text-emerald-400 font-mono">{redisMetrics.hitRate}%</div>
            <div className="text-[10px] text-slate-500 mt-2">Target &gt; 90% across edge nodes</div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-lg">
            <div className="text-xs text-slate-400 mb-1">Connected Clients</div>
            <div className="text-3xl font-extrabold text-indigo-400 font-mono">{redisMetrics.connectedClients}</div>
            <div className="text-[10px] text-slate-500 mt-2">Socket.IO & REST workers</div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-lg">
            <div className="text-xs text-slate-400 mb-1">Memory Footprint</div>
            <div className="text-3xl font-extrabold text-cyan-400 font-mono">{redisMetrics.memoryUsedMB} MB</div>
            <div className="text-[10px] text-slate-500 mt-2">Max allocation: 1024 MB</div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-lg">
            <div className="text-xs text-slate-400 mb-1">Operations / Sec</div>
            <div className="text-3xl font-extrabold text-amber-400 font-mono">{redisMetrics.opsPerSec}</div>
            <div className="text-[10px] text-slate-500 mt-2">Read/Write throughput</div>
          </div>
        </div>
      </div>

      {/* Docker Containers Management */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-400" /> Docker Container Orchestration
          </h2>
          <span className="text-xs text-indigo-400 font-mono bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/50">
            Docker Compose v2.24
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dockerContainers.map((cnt) => (
            <div key={cnt.id} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                      <Server className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm">{cnt.name}</h3>
                      <p className="text-xs text-slate-400 font-mono">{cnt.image}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-mono uppercase font-semibold border ${
                    cnt.status === 'running' 
                      ? 'bg-emerald-950/80 text-emerald-400 border-emerald-800/60' 
                      : 'bg-amber-950/80 text-amber-400 border-amber-800/60'
                  }`}>
                    {cnt.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 my-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">CPU USAGE</span>
                    <strong className="text-slate-200 font-mono">{cnt.cpuUsage}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">MEMORY</span>
                    <strong className="text-slate-200 font-mono">{cnt.memoryUsage}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">UPTIME</span>
                    <strong className="text-slate-200 font-mono">{cnt.uptime}</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-400">Health Probe: HTTP 200 OK</span>
                <button
                  onClick={() => handleRestart(cnt.id)}
                  disabled={restartingId === cnt.id}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all border border-slate-700"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${restartingId === cnt.id ? 'animate-spin' : ''}`} />
                  {restartingId === cnt.id ? 'Restarting...' : 'Restart Container'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
