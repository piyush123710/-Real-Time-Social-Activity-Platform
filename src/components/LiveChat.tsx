import React, { useState } from 'react';
import { Message, User } from '../types';
import { Send, Hash, Users, Sparkles, MessageSquare, Shield } from 'lucide-react';

interface LiveChatProps {
  messages: Message[];
  users: User[];
  currentUser: User;
  onSendMessage: (text: string, receiverId: string) => void;
}

export const LiveChat: React.FC<LiveChatProps> = ({
  messages,
  users,
  currentUser,
  onSendMessage
}) => {
  const [activeChannel, setActiveChannel] = useState<'general' | 'devops' | 'backend' | 'architecture'>('general');
  const [textInput, setTextInput] = useState('');

  const channels = [
    { id: 'general', name: 'general-channel', desc: 'Global discussion for 500+ platform members' },
    { id: 'devops', name: 'devops-docker', desc: 'Docker, CI/CD pipelines & Redis cluster health' },
    { id: 'backend', name: 'backend-postgres', desc: 'PostgreSQL indexing & query tuning' },
    { id: 'architecture', name: 'system-architecture', desc: 'Microservice orchestration & scaling' }
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    onSendMessage(textInput, activeChannel);
    setTextInput('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-140px)] max-w-7xl mx-auto">
      {/* Channels Sidebar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col backdrop-blur-md">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Discussion Channels</h2>
        <div className="space-y-1.5 flex-1">
          {channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChannel(ch.id as any)}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center gap-2.5 ${
                activeChannel === ch.id
                  ? 'bg-indigo-600/20 border border-indigo-500/40 text-indigo-200 font-semibold shadow-md'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Hash className="w-4 h-4 text-indigo-400" />
              <div className="truncate">
                <div className="text-xs">{ch.name}</div>
                <div className="text-[10px] text-slate-500 truncate">{ch.desc}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-800/80">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs text-slate-300 font-medium">Socket.IO Gateway: Connected</span>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col backdrop-blur-md overflow-hidden">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300">
              <Hash className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm">{activeChannel}-channel</h3>
              <p className="text-xs text-slate-400">Real-time WebSocket event broadcast room</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-700/50">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            <span>524 Online Members</span>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <div className="text-center my-2">
            <span className="text-[10px] px-3 py-1 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700">
              End-to-end WebSocket stream initialized for channel #{activeChannel}
            </span>
          </div>

          {messages.map((msg) => {
            const sender = msg.sender || currentUser;
            const isMe = sender.id === currentUser.id;

            return (
              <div key={msg.id} className={`flex items-start gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                <img src={sender.avatar} alt={sender.name} className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-700 shrink-0" />
                <div className={`max-w-md rounded-2xl px-4 py-3 text-xs ${
                  isMe 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/20' 
                    : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'
                }`}>
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className={`font-semibold ${isMe ? 'text-indigo-200' : 'text-slate-300'}`}>{sender.name}</span>
                    <span className={`text-[10px] ${isMe ? 'text-indigo-200/70' : 'text-slate-400'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-800 bg-slate-950/50 flex items-center gap-3">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={`Message #${activeChannel}...`}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 shadow-inner"
          />
          <button
            type="submit"
            disabled={!textInput.trim()}
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md shadow-indigo-600/20 transition-all shrink-0"
          >
            <Send className="w-4 h-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
};
