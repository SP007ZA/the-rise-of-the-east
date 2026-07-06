/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ArrowLeft, ArrowUpRight, Bookmark } from 'lucide-react';
import { JournalPost } from '../types';

interface JournalViewProps {
  journal: JournalPost[];
  selectedPostId: string | null;
  onSelectPost: (id: string | null) => void;
}

export default function JournalView({ journal, selectedPostId, onSelectPost }: JournalViewProps) {
  const selectedPost = journal.find(p => p.id === selectedPostId);

  return (
    <div id="journal-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <AnimatePresence mode="wait">
        {!selectedPost ? (
          /* JOURNAL ARTICLE INDEX LIST */
          <motion.div
            key="listing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-3 block uppercase font-bold">THE CHRONICLE DISPATCH</span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6 text-black dark:text-white">THE RISE OF THE EAST CHRONICLES</h1>
              <p className="text-xs md:text-sm text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
                A repository of sonic philosophies, textile weights, and spatial design retrospectives, written by sound engineers and physical architects.
              </p>
            </div>

            {/* Articles vertical stack list with editorial style margins */}
            <div className="space-y-24">
              {journal.map(post => (
                <div
                  key={post.id}
                  id={`journal-post-${post.id}`}
                  onClick={() => onSelectPost(post.id)}
                  className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 border-b border-black/5 dark:border-white/5 pb-16 items-center"
                >
                  {/* cover img */}
                  <div className="lg:col-span-5 h-64 md:h-[350px] overflow-hidden border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] rounded-sm shadow-md">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* text spec */}
                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-xs font-mono text-[#8c763f] mb-4 font-bold">
                      <span>{post.date}</span>
                      <span className="text-black/10 dark:text-white/10">/</span>
                      <span>BY {post.author}</span>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black dark:text-white uppercase group-hover:text-[#8c763f] transition-colors mb-4">
                      {post.title}
                    </h2>

                    <p className="text-xs md:text-sm text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-6">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.map(tag => (
                        <span key={tag} className="text-[9px] font-mono border border-black/10 dark:border-white/10 px-2 py-0.5 text-[#707070] dark:text-zinc-300 bg-white dark:bg-[#121212] uppercase font-bold rounded-sm shadow-sm">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <span className="text-[10px] font-mono text-[#1A1A1A] dark:text-white uppercase tracking-widest flex items-center gap-2 group-hover:underline font-bold">
                      READ CHRONICLE ESSAY <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* SINGLE JOURNAL POST DETAIL */
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {/* Back Button */}
            <button
              id="back-to-journal-btn"
              onClick={() => onSelectPost(null)}
              className="flex items-center gap-2 text-xs font-mono text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors uppercase mb-12 font-bold cursor-pointer"
            >
              <ArrowLeft size={16} /> BACK TO DISPATCHES
            </button>

            {/* Post Header */}
            <div className="text-center mb-12">
              <div className="flex justify-center items-center gap-3 text-xs font-mono text-[#8c763f] mb-4 font-bold">
                <span>{selectedPost.date}</span>
                <span className="text-black/10 dark:text-white/10">/</span>
                <span>WRITTEN BY {selectedPost.author}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-white uppercase mb-6 leading-tight">
                {selectedPost.title}
              </h1>
              <div className="flex justify-center gap-2">
                {selectedPost.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-mono px-3 py-1 bg-[#F9F8F6] dark:bg-[#0E0E0E] text-[#707070] dark:text-zinc-300 border border-black/10 dark:border-white/10 uppercase font-bold rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="aspect-16/9 w-full overflow-hidden border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] mb-12 rounded-sm shadow-md">
              <img
                src={selectedPost.coverImage}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Narrative Body Content */}
            <div className="max-w-none text-[#333333] dark:text-zinc-300 font-light leading-relaxed text-sm md:text-base space-y-6 pt-4 border-t border-black/5 dark:border-white/5">
              {selectedPost.content.split('\n\n').map((para, i) => (
                <p key={i} className="text-justify">
                  {para}
                </p>
              ))}
            </div>

            {/* Signature Footer */}
            <div className="border-t border-black/5 dark:border-white/5 mt-16 pt-12 flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <BookOpen size={20} className="text-black/80 dark:text-white/80" />
                <div>
                  <span className="text-[10px] font-mono text-[#A0A0A0] uppercase block font-bold">THE RISE OF THE EAST LITERARY INDEX</span>
                  <span className="text-xs font-mono text-black dark:text-white uppercase font-bold">CHAPTER {selectedPost.id.toUpperCase()}</span>
                </div>
              </div>

              <button
                id="bookmark-dispatch-btn"
                onClick={() => alert('Chronicle bookmarked onto your registered network storage.')}
                className="flex items-center gap-2 text-[10px] font-mono border border-black/15 dark:border-white/15 px-4 py-2 hover:border-black/30 dark:hover:border-white/30 transition-colors uppercase text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white rounded-sm bg-white dark:bg-[#121212] font-bold cursor-pointer"
              >
                <Bookmark size={12} /> BOOKMARK DISPATCH
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
