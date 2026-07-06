/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { GalleryAlbum, MediaItem } from '../types';

interface GalleryViewProps {
  gallery: GalleryAlbum[];
  selectedAlbumId: string | null;
  onSelectAlbum: (id: string | null) => void;
}

export default function GalleryView({ gallery, selectedAlbumId, onSelectAlbum }: GalleryViewProps) {
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);

  const selectedAlbum = gallery.find(g => g.id === selectedAlbumId);

  const handleOpenViewer = (index: number) => {
    setActiveMediaIndex(index);
  };

  const handleCloseViewer = () => {
    setActiveMediaIndex(null);
  };

  const handlePrevMedia = (media: MediaItem[]) => {
    if (activeMediaIndex === null) return;
    setActiveMediaIndex(prev => (prev !== null && prev > 0 ? prev - 1 : media.length - 1));
  };

  const handleNextMedia = (media: MediaItem[]) => {
    if (activeMediaIndex === null) return;
    setActiveMediaIndex(prev => (prev !== null && prev < media.length - 1 ? prev + 1 : 0));
  };

  return (
    <div id="gallery-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <AnimatePresence mode="wait">
        {!selectedAlbum ? (
          /* ALBUM LISTING GRID */
          <motion.div
            key="listing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >
            {/* Page Header */}
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-3 block uppercase font-bold">VISUAL LOG ARCHIVE</span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6 text-black dark:text-white">THE RISE OF THE EAST ARCHIVES</h1>
              <p className="text-xs md:text-sm text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
                A highly-curated editorial library capturing shadow play, brutalist architecture, and human connection across our Chapter events and Atelier capsule productions.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {gallery.map(album => (
                <div
                  key={album.id}
                  id={`album-card-${album.id}`}
                  onClick={() => onSelectAlbum(album.id)}
                  className="group cursor-pointer relative overflow-hidden border border-black/5 dark:border-white/5 bg-white dark:bg-[#121212] p-4 transition-all duration-500 hover:border-black/15 dark:hover:border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-sm"
                >
                  {/* cover image */}
                  <div className="relative aspect-16/10 w-full overflow-hidden mb-6 bg-[#F9F8F6] dark:bg-[#0E0E0E] rounded-sm">
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10" />
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                      <span className="bg-black dark:bg-white text-white dark:text-black px-2.5 py-1 text-[9px] font-mono uppercase tracking-widest flex items-center gap-1 rounded-sm shadow-md font-bold">
                        <Layers size={10} /> {album.media.length} ITEMS
                      </span>
                    </div>
                  </div>

                  {/* meta */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-[#8c763f] uppercase tracking-widest mb-2 font-bold">{album.date}</span>
                    <h3 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider mb-2 group-hover:text-[#8c763f] transition-colors">{album.title}</h3>
                    <p className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-4">{album.description}</p>
                    <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest group-hover:text-black group-hover:underline dark:group-hover:text-white transition-all font-bold font-bold">ENTER RECORDED LOG</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* SINGLE ALBUM MEDIA GRID & LIGHTBOX */
          <motion.div
            key="album-detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >
            {/* Back to Albums */}
            <button
              id="back-to-albums-btn"
              onClick={() => onSelectAlbum(null)}
              className="flex items-center gap-2 text-xs font-mono text-[#707070] hover:text-black dark:hover:text-white transition-colors uppercase mb-12 font-bold"
            >
              <ChevronLeft size={16} /> BACK TO ARCHIVES
            </button>

            {/* Album Header */}
            <div className="border-b border-black/5 dark:border-white/5 pb-12 mb-12">
              <span className="text-xs font-mono text-[#8c763f] uppercase tracking-widest block mb-3 font-bold">{selectedAlbum.date} / CAPTURED RECORD</span>
              <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white uppercase tracking-tight mb-4">{selectedAlbum.title}</h1>
              <p className="text-sm text-[#555555] dark:text-zinc-300 font-light max-w-2xl leading-relaxed">{selectedAlbum.description}</p>
            </div>

            {/* Media Items Masonry/Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedAlbum.media.map((item, index) => (
                <div
                  key={item.id}
                  id={`media-item-${item.id}`}
                  onClick={() => handleOpenViewer(index)}
                  className="group cursor-pointer relative overflow-hidden aspect-square bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 hover:border-black/15 dark:hover:border-white/15 shadow-md rounded-sm transition-all duration-300"
                >
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-15">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2 font-bold font-bold">VIEW IMAGE</span>
                    <p className="text-xs text-zinc-100 font-light leading-relaxed">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* LIGHTBOX VIEWER OVERLAY */}
            <AnimatePresence>
              {activeMediaIndex !== null && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between p-6"
                >
                  {/* Top Bar */}
                  <div className="flex justify-between items-center z-10">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-bold">
                      {selectedAlbum.title} — {activeMediaIndex + 1} / {selectedAlbum.media.length}
                    </span>
                    <button
                      id="close-lightbox-btn"
                      onClick={handleCloseViewer}
                      className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {/* Media Content */}
                  <div className="flex-1 flex justify-center items-center relative gap-4">
                    {/* Left arrow */}
                    <button
                      onClick={() => handlePrevMedia(selectedAlbum.media)}
                      className="absolute left-4 p-4 text-zinc-500 hover:text-white transition-colors z-20 cursor-pointer"
                    >
                      <ChevronLeft size={36} />
                    </button>

                    {/* Active Image */}
                    <motion.div
                      key={activeMediaIndex}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-[85vw] max-h-[70vh] overflow-hidden flex justify-center items-center"
                    >
                      <img
                        src={selectedAlbum.media[activeMediaIndex].url}
                        alt={selectedAlbum.media[activeMediaIndex].caption}
                        className="max-w-full max-h-full object-contain border border-zinc-900"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>

                    {/* Right arrow */}
                    <button
                      onClick={() => handleNextMedia(selectedAlbum.media)}
                      className="absolute right-4 p-4 text-zinc-500 hover:text-white transition-colors z-20 cursor-pointer"
                    >
                      <ChevronRight size={36} />
                    </button>
                  </div>

                  {/* Caption Footer */}
                  <div className="text-center max-w-xl mx-auto pb-4 z-10">
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">
                      {selectedAlbum.media[activeMediaIndex].caption}
                    </p>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-2 block font-bold">
                      THE RISE OF THE EAST CHRONICLE PHOTO INDEX
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
