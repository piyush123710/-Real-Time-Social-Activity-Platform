import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Users, Search, Globe, Shield, Award, Sparkles } from 'lucide-react';

interface UserRadarProps {
  currentUser: User;
  onSwitchUser: (user: User) => void;
}

export const UserRadar: React.FC<UserRadarProps> = ({ currentUser, onSwitchUser }) => {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users?limit=100')
      .then(res => res.json())
      .then(data => {
        setUsersList(data.users || []);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const regions = ['All', 'US-East', 'US-West', 'EU-Central', 'EU-West', 'AP-South', 'AP-East', 'SA-East', 'Global'];

  const filteredUsers = usersList.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || u.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
              <Users className="w-3.5 h-3.5 text-indigo-400" /> 500+ Simulated User Directory
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Active Platform Member Radar</h1>
            <p className="text-slate-300 text-sm mt-1">
              Browse, search, and switch between simulated users across global edge regions.
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-extrabold text-indigo-400 font-mono">524</div>
            <div className="text-xs text-slate-400">Total Active Simulated Users</div>
          </div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md shadow-lg">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, username, or role..."
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Region Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <Globe className="w-4 h-4 text-slate-400 mr-1 shrink-0 hidden sm:block" />
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                selectedRegion === reg
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-950/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Users Grid */}
      {isLoading ? (
        <div className="text-center py-20 text-slate-400 text-sm">Loading simulated member directory...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((u) => {
            const isCurrent = u.id === currentUser.id;

            return (
              <div 
                key={u.id} 
                className={`bg-slate-900/80 border rounded-2xl p-5 backdrop-blur-md shadow-lg transition-all hover:border-slate-700 flex flex-col justify-between ${
                  isCurrent ? 'border-indigo-500/60 bg-indigo-950/20' : 'border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={u.avatar} alt={u.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-800" />
                        <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${
                          u.status === 'online' ? 'bg-emerald-500' : u.status === 'away' ? 'bg-amber-500' : 'bg-slate-500'
                        }`}></span>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-sm flex items-center gap-1.5">
                          {u.name} {isCurrent && <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded">You</span>}
                        </h3>
                        <p className="text-xs text-slate-400">@{u.username}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-xs">
                    <div className="flex items-center justify-between bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Role / Title</span>
                      <span className="text-indigo-300 font-medium">{u.role}</span>
                    </div>
                    <div className="flex items-center justify-between bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Edge Region</span>
                      <span className="text-slate-200 font-mono">{u.region}</span>
                    </div>
                    <div className="flex items-center justify-between bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Reputation Score</span>
                      <span className="text-emerald-400 font-mono font-bold flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> {u.reputation} XP
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onSwitchUser(u)}
                  disabled={isCurrent}
                  className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isCurrent
                      ? 'bg-slate-800 text-slate-400 cursor-default border border-slate-700'
                      : 'bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-md'
                  }`}
                >
                  {isCurrent ? 'Active Profile' : `Switch to ${u.name.split(' ')[0]}`}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
