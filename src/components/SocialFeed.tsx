import React, { useState } from 'react';
import { Post, User } from '../types';
import { Heart, MessageSquare, Share2, Sparkles, Send, Tag, Flame, ShieldAlert, Cpu } from 'lucide-react';

interface SocialFeedProps {
  posts: Post[];
  currentUser: User;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
  onCreatePost: (content: string, tags: string[], image?: string) => void;
  onTriggerSimulation: () => void;
}

export const SocialFeed: React.FC<SocialFeedProps> = ({
  posts,
  currentUser,
  onLikePost,
  onAddComment,
  onCreatePost,
  onTriggerSimulation
}) => {
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTags, setNewPostTags] = useState('devops, realtime');
  const [newPostImage, setNewPostImage] = useState('');
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    const tags = newPostTags.split(',').map(t => t.trim()).filter(Boolean);
    onCreatePost(newPostContent, tags, newPostImage || undefined);
    setNewPostContent('');
    setNewPostImage('');
  };

  const handleAiDraft = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      const ideas = [
        'Optimized our WebSocket connection pooling to sustain 10,000 parallel client subscriptions with zero packet drop! 🚀 #architecture #websockets',
        'Migrated core caching queries from disk to Redis in-memory tables. API response latency plummeted from 120ms to 4ms. ⚡ #redis #performance',
        'Implemented zero-downtime rolling deployments using Docker Swarm and health check probes. Smooth as silk! 🐳 #devops #docker',
        'PostgreSQL query execution plan analysis: adding partial compound indexes cut table scan overhead by 92%. Data engineering at its finest! 📊 #postgresql'
      ];
      setNewPostContent(ideas[Math.floor(Math.random() * ideas.length)]);
      setIsGeneratingAi(false);
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Top Banner & Simulation Trigger */}
      <div className="bg-gradient-to-r from-indigo-900/80 via-purple-900/80 to-slate-900/90 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
              <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" /> Live Activity Stream (500+ Simulated Users)
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Real-Time Social & Activity Feed</h1>
            <p className="text-slate-300 text-sm mt-1">
              Watch live updates stream in from simulated microservices and active community developers across 7 global regions.
            </p>
          </div>
          <button
            onClick={onTriggerSimulation}
            className="px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 text-sm shrink-0 border border-indigo-400/30 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-indigo-200 animate-spin" /> Simulate Activity Event
          </button>
        </div>
      </div>

      {/* Create Post Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-md">
        <div className="flex items-center gap-3 mb-3">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40" />
          <div>
            <h3 className="text-white font-semibold text-sm flex items-center gap-2">
              {currentUser.name} <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-indigo-400">{currentUser.role}</span>
            </h3>
            <p className="text-xs text-slate-400">Broadcasting to live feed & WebSocket subscribers</p>
          </div>
        </div>

        <form onSubmit={handleSubmitPost} className="space-y-3">
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="Share an update, architecture insight, or code snippet with 500+ users..."
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none min-h-[90px]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 flex-1 min-w-[240px]">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  value={newPostTags}
                  onChange={(e) => setNewPostTags(e.target.value)}
                  placeholder="Tags (comma separated)"
                  className="w-full bg-slate-950/40 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <input
                type="text"
                value={newPostImage}
                onChange={(e) => setNewPostImage(e.target.value)}
                placeholder="Image URL (optional)"
                className="hidden sm:block flex-1 bg-slate-950/40 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAiDraft}
                disabled={isGeneratingAi}
                className="px-3 py-1.5 bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-700/50 text-indigo-300 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> {isGeneratingAi ? 'Drafting...' : 'AI Draft'}
              </button>
              <button
                type="submit"
                disabled={!newPostContent.trim()}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all"
              >
                <Send className="w-3.5 h-3.5" /> Publish
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Posts Stream */}
      <div className="space-y-4">
        {posts.map((post) => {
          const author = post.author || { name: 'Simulated User', username: 'user', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', role: 'Engineer', region: 'Global' };
          const isLiked = post.likedBy.includes(currentUser.id);

          return (
            <div key={post.id} className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 shadow-lg backdrop-blur-sm transition-all hover:border-slate-700">
              {/* Post Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img src={author.avatar} alt={author.name} className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-700" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-100 text-sm">{author.name}</span>
                      <span className="text-xs text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/40">{author.role}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>@{author.username}</span>
                      <span>•</span>
                      <span>{author.region}</span>
                      <span>•</span>
                      <span>{new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono border ${
                    post.cacheHit 
                      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/50' 
                      : 'bg-amber-950/60 text-amber-400 border-amber-800/50'
                  }`}>
                    Redis: {post.cacheHit ? 'CACHE HIT (2ms)' : 'CACHE MISS (24ms)'}
                  </span>
                </div>
              </div>

              {/* Post Content */}
              <p className="text-slate-200 text-sm leading-relaxed mb-3 whitespace-pre-line">{post.content}</p>

              {/* Post Image if any */}
              {post.image && (
                <div className="mb-4 rounded-xl overflow-hidden border border-slate-800 max-h-80 bg-slate-950">
                  <img src={post.image} alt="Post attachment" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map((t, idx) => (
                    <span key={idx} className="text-xs text-slate-400 bg-slate-950/60 px-2.5 py-1 rounded-lg border border-slate-800">
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/60 text-xs text-slate-400">
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => onLikePost(post.id)}
                    className={`flex items-center gap-1.5 transition-all ${
                      isLiked ? 'text-rose-400 font-semibold' : 'hover:text-slate-200'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
                    <span>{post.likes} Likes</span>
                  </button>

                  <button
                    onClick={() => setActiveCommentsPostId(activeCommentsPostId === post.id ? null : post.id)}
                    className="flex items-center gap-1.5 hover:text-slate-200 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.commentsCount || (post.comments ? post.comments.length : 0)} Comments</span>
                  </button>
                </div>

                <button className="flex items-center gap-1 hover:text-slate-200 transition-all">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>

              {/* Comments Section Drawer */}
              {activeCommentsPostId === post.id && (
                <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3 bg-slate-950/50 p-4 rounded-xl">
                  <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Discussion Thread</h4>
                  
                  <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                    {post.comments && post.comments.length > 0 ? (
                      post.comments.map((c) => {
                        const commentAuthor = c.author || { name: 'Simulated User', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', username: 'user' };
                        return (
                          <div key={c.id} className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-start gap-2.5">
                            <img src={commentAuthor.avatar} alt={commentAuthor.name} className="w-7 h-7 rounded-full object-cover mt-0.5" />
                            <div className="flex-1 text-xs">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-slate-200">{commentAuthor.name}</span>
                                <span className="text-[10px] text-slate-500">{new Date(c.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                              <p className="text-slate-300">{c.content}</p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-xs text-slate-500 italic py-2 text-center">No comments yet. Start the conversation!</p>
                    )}
                  </div>

                  {/* Add comment input */}
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && commentInput.trim()) {
                          onAddComment(post.id, commentInput);
                          setCommentInput('');
                        }
                      }}
                      placeholder="Write a constructive reply..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={() => {
                        if (commentInput.trim()) {
                          onAddComment(post.id, commentInput);
                          setCommentInput('');
                        }
                      }}
                      className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-medium transition-all"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
