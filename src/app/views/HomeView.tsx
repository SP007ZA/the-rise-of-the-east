/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, MapPin, ShoppingBag, ArrowUpRight, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Event, GalleryAlbum, Product, JournalPost } from '../types';

interface HomeViewProps {
  events: Event[];
  products: Product[];
  gallery: GalleryAlbum[];
  journal: JournalPost[];
  onNavigate: (view: string, targetId?: string) => void;
}

export default function HomeView({ events, products, gallery, journal, onNavigate }: HomeViewProps) {
  const featuredEvent = events.find(e => e.featured) || events[0];
  const upcomingEvents = events.filter(e => e.status === 'upcoming' && e.id !== featuredEvent?.id);
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);
  const galleryPreview = gallery.slice(0, 2);
  const journalPreview = journal.slice(0, 2);

  // Livin Iris Inspired Video Hero States & Assets
  const heroVideos = [
    {
      id: 'chapter-1',
      title: 'CHAPTER I: SONIC SPECTRUM',
      subTitle: 'HIGH-FIDELITY ANALOG RESONANCE',
       url: 'https://media.istockphoto.com/id/1408962045/video/rave-party-silhouettes.mp4?s=mp4-640x640-is&k=20&c=pkQP-asumfV4rq3rzeLa_aTxrYzvMUkO0-JAM7_UouY=',
     
      category: 'SONIC'
    },
    {
      id: 'chapter-2',
      title: 'CHAPTER II: ATELIER FORM',
      subTitle: 'HIGH-DENSITY STRUCTURAL TEXTILES',
      url: 'https://cdn.pixabay.com/video/2015/11/03/1258-144566586_medium.mp4',
      category: 'WEAR'
    },
    {
      id: 'chapter-3',
      title: 'CHAPTER III: CONCRETE MONOLITH',
      subTitle: 'SUBTERRANEAN BRUTALIST COORDINATES',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-and-minimalist-building-42751-large.mp4',
      category: 'SPATIAL'
    }
  ];

  const [activeChapter, setActiveChapter] = React.useState<number>(0);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [isMuted, setIsMuted] = React.useState<boolean>(true);
  const [progress, setProgress] = React.useState<number>(0);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  // Monitor playback progress to feed the horizontal loading line
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [activeChapter]);

  // Synchronize Playback state
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {
        // Browsers block un-muted or non-interacted auto-playback occasionally
        setIsPlaying(false);
      });
    } else {
      video.pause();
    }
  }, [isPlaying, activeChapter]);

  // Synchronize Mute state
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted, activeChapter]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const handleChapterChange = (index: number) => {
    setActiveChapter(index);
    setIsPlaying(true);
    setProgress(0);
  };

  return (
    <div id="home-view" className="w-full bg-transparent text-[#1A1A1A]">
      {/* Cinematic Fullscreen Hero with Interactive Video Background */}
      <section className="relative h-screen w-full flex flex-col justify-between items-center text-center px-4 overflow-hidden ">
        {/* Immersive Background Looping Video */}
        <div className="absolute inset-0 w-full h-full -z-10 bg-black">
          <video
            ref={videoRef}
            key={activeChapter}
            src={heroVideos[activeChapter].url}
            className="w-full h-full object-cover opacity-55 transition-opacity duration-1000"
            loop
            muted={isMuted}
            playsInline
            autoPlay
          />
          {/* Deep luxury vignettes for incredible legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/25 to-black/90" />
        </div>

        {/* Top spacing to offset transparent header */}
        <div className="h-24"></div>

        {/* Central Brand Call Overlay */}
        <div className="z-10 flex flex-col items-center justify-center max-w-4xl px-4 mt-8 md:mt-12">
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ duration: 1.5 }}
            className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 mb-4 uppercase font-bold"
          >
            A LIFESTYLE ARCHITECTURE COLLECTIVE
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-7xl md:text-9xl font-bold tracking-tighter text-white uppercase leading-none mb-4"
          >
            THE RISE OF THE EAST
          </motion.h1>

          <motion.div
            key={activeChapter}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[9px] md:text-[11px] font-mono tracking-[0.2em] text-[#8c763f] mb-8 font-bold uppercase"
          >
            {heroVideos[activeChapter].title} — {heroVideos[activeChapter].subTitle}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xs md:text-sm text-zinc-300 font-sans tracking-wide max-w-xl font-light leading-relaxed mb-10"
          >
            Immersive sonic showcases, bespoke architectural spaces, high-density tailored garments, and a private members tier. Designed for sensory permanence.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              id="hero-explore-btn"
              onClick={() => onNavigate('experiences')}
              className="px-8 py-4 bg-white text-black text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-zinc-200 font-bold shadow-md cursor-pointer"
            >
              EXPLORE EXPERIENCES
            </button>
            <button
              id="hero-store-btn"
              onClick={() => onNavigate('store')}
              className="px-8 py-4 bg-transparent border border-white/20 text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-white/10 hover:border-white font-bold cursor-pointer"
            >
              BROWSE ATELIER
            </button>
          </motion.div>
        </div>

        {/* Lower Control Dashboard and Chapter Navigation */}
        <div className="w-full z-10 pb-8 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Interactive Chapter Selectors */}
          <div className="flex gap-4 items-center">
            {heroVideos.map((ch, idx) => {
              const active = activeChapter === idx;
              return (
                <button
                  key={ch.id}
                  id={`hero-chapter-${idx}`}
                  onClick={() => handleChapterChange(idx)}
                  className={`text-[9px] font-mono tracking-widest transition-all uppercase font-bold border-b pb-1 cursor-pointer ${
                    active 
                      ? 'border-white text-white font-extrabold' 
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  0{idx + 1} / {ch.category}
                </button>
              );
            })}
          </div>

          {/* Center: Scroll down dynamic signal */}
          <div className="hidden lg:flex flex-col items-center">
            <span className="text-[8px] font-mono tracking-[0.3em] text-zinc-400 uppercase mb-2 font-bold">SCROLL DOWN</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-zinc-400 to-transparent"></div>
          </div>

          {/* Right: Media Play/Pause & Mute/Unmute Controls */}
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mr-2 font-bold hidden sm:inline">
              SOUND: {isMuted ? 'OFF' : 'ON'}
            </span>

            <button
              id="hero-toggle-play"
              onClick={togglePlay}
              className="p-2.5 text-zinc-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full border border-white/10 cursor-pointer shadow-sm"
              title={isPlaying ? 'Pause Experience Loop' : 'Resume Experience Loop'}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            </button>
            <button
              id="hero-toggle-mute"
              onClick={toggleMute}
              className="p-2.5 text-zinc-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full border border-white/10 cursor-pointer shadow-sm"
              title={isMuted ? 'Unmute Ambient Sound' : 'Mute Ambient Sound'}
            >
              {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
            </button>
          </div>
        </div>

        {/* Thin Luxury Progress Line Indicator on bottom of screen */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20">
          <div 
            className="h-full bg-[#8c763f] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Featured Experience */}
      {featuredEvent && (
        <section id="featured-experience" className="w-full bg-[#F9F8F6] dark:bg-[#0E0E0E] py-24 md:py-32 px-6 md:px-12 border-b border-black/5 dark:border-white/5 transition-colors">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Header info */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-xs font-mono tracking-[0.3em] text-[#8c763f] mb-4 uppercase block font-bold">FEATURED EXPERIENCE</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-white mb-6 uppercase">
                {featuredEvent.title}
              </h2>
              <p className="text-sm text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-8">
                {featuredEvent.detailedDescription || featuredEvent.description}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-[#444444] dark:text-zinc-300 gap-3 text-xs font-mono">
                  <Calendar size={16} className="text-[#A0A0A0]" />
                  <span>{featuredEvent.date} — {featuredEvent.time}</span>
                </div>
                <div className="flex items-center text-[#444444] dark:text-zinc-300 gap-3 text-xs font-mono">
                  <MapPin size={16} className="text-[#A0A0A0]" />
                  <span>{featuredEvent.venue}</span>
                </div>
              </div>

              <button
                id="view-featured-experience"
                onClick={() => onNavigate('experiences', featuredEvent.id)}
                className="self-start group flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-black dark:text-white hover:opacity-80 transition-colors font-bold"
              >
                VIEW DETAIL SHEETS <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right Large Image */}
            <div className="lg:col-span-7 relative group overflow-hidden shadow-xl rounded-sm">
              <div className="absolute inset-0 bg-black/5 z-10 transition-opacity duration-500 group-hover:opacity-0" />
              <img
                src={featuredEvent.bannerImage || featuredEvent.image}
                alt={featuredEvent.title}
                className="w-full h-[350px] md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 z-20 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-black/5 dark:border-white/5 px-4 py-2 flex items-center gap-2 rounded-sm shadow-md">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] font-mono text-black dark:text-white uppercase tracking-widest font-bold">TICKETS NOW AVAILABLE</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Experiences */}
      {upcomingEvents.length > 0 && (
        <section id="upcoming-experiences" className="w-full bg-white dark:bg-[#121212] py-24 px-6 md:px-12 border-b border-black/5 dark:border-white/5 transition-colors">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
              <div>
                <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-2 uppercase block font-bold">CHAPTER RECORDS</span>
                <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white uppercase">UPCOMING SHOWCASES</h2>
              </div>
              <button
                id="view-all-experiences-btn"
                onClick={() => onNavigate('experiences')}
                className="text-xs font-mono tracking-widest text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors uppercase mt-4 md:mt-0 flex items-center gap-2 font-bold"
              >
                VIEW ALL RECORDS <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map(event => (
                <div
                  key={event.id}
                  id={`upcoming-${event.id}`}
                  onClick={() => onNavigate('experiences', event.id)}
                  className="group relative border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] p-6 flex flex-col md:flex-row gap-6 cursor-pointer hover:border-black/20 dark:hover:border-white/20 transition-all duration-300 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]"
                >
                  <div className="w-full md:w-1/3 h-48 overflow-hidden rounded-sm">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="w-full md:w-2/3 flex flex-col justify-between py-2">
                    <div>
                      <span className="text-[10px] font-mono text-[#8c763f] uppercase tracking-widest block mb-2 font-bold">{event.date}</span>
                      <h3 className="text-lg font-bold text-black dark:text-white uppercase mb-3 tracking-wide">{event.title}</h3>
                      <p className="text-xs text-[#555555] dark:text-zinc-300 font-light line-clamp-2">{event.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[10px] font-mono text-[#A0A0A0] uppercase font-bold">{event.venue}</span>
                      <span className="text-[10px] font-mono text-black dark:text-white tracking-widest uppercase underline group-hover:text-[#8c763f] transition-colors font-bold">ACCESS TICKETS</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Preview */}
      {galleryPreview.length > 0 && (
        <section id="gallery-preview" className="w-full bg-[#F9F8F6] dark:bg-[#0E0E0E] py-24 px-6 md:px-12 border-b border-black/5 dark:border-white/5 transition-colors">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
              <div>
                <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-2 uppercase block font-bold">VISUAL LOGS</span>
                <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white uppercase">EDITORIAL GALLERIES</h2>
              </div>
              <button
                id="view-all-gallery-btn"
                onClick={() => onNavigate('gallery')}
                className="text-xs font-mono tracking-widest text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors uppercase mt-4 md:mt-0 flex items-center gap-2 font-bold"
              >
                ENTER ARCHIVE <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {galleryPreview.map(album => (
                <div
                  key={album.id}
                  id={`gallery-preview-${album.id}`}
                  onClick={() => onNavigate('gallery', album.id)}
                  className="group cursor-pointer relative overflow-hidden rounded-sm shadow-xl"
                >
                  <div className="relative h-[300px] md:h-[450px] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-6 left-6 z-20">
                      <span className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest block mb-2 font-bold">{album.date}</span>
                      <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-1">{album.title}</h3>
                      <p className="text-xs text-zinc-300 font-light max-w-sm">{album.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Store Teaser */}
      {featuredProducts.length > 0 && (
        <section id="store-teaser" className="w-full bg-white dark:bg-[#121212] py-24 px-6 md:px-12 border-b border-black/5 dark:border-white/5 transition-colors">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
              <div>
                <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-2 uppercase block font-bold">ATELIER STORES</span>
                <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white uppercase">THE RISE OF THE EAST ATELIER DEBUTS</h2>
              </div>
              <button
                id="view-all-store-btn"
                onClick={() => onNavigate('store')}
                className="text-xs font-mono tracking-widest text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors uppercase mt-4 md:mt-0 flex items-center gap-2 font-bold"
              >
                BROWSE COLLECTION <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProducts.map(product => (
                <div
                  key={product.id}
                  id={`store-teaser-${product.id}`}
                  onClick={() => onNavigate('store', product.id)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-3/4 overflow-hidden bg-[#F9F8F6] dark:bg-[#0E0E0E] mb-4 border border-black/5 dark:border-white/5 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-black dark:bg-white text-white dark:text-black text-[9px] font-mono px-2 py-1 uppercase tracking-widest font-bold">Atelier Drop</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest group-hover:opacity-75 transition-opacity font-bold">{product.name}</h3>
                      <p className="text-[10px] text-[#707070] dark:text-zinc-400 font-mono uppercase mt-1 font-semibold">Available In Onyx & Alabaster</p>
                    </div>
                    <span className="text-xs font-mono text-black dark:text-white font-bold">R{product.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Membership CTA */}
      <section id="membership-cta" className="w-full bg-[#F9F8F6] dark:bg-[#0E0E0E] py-24 md:py-32 px-6 md:px-12 border-b border-black/5 dark:border-white/5 relative overflow-hidden transition-colors">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8c763f] mb-4 uppercase block font-bold">THE PRIVÉ REGISTER</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-white uppercase mb-6 leading-tight">
            BECOME A REGISTERED THE RISE OF THE EAST MEMBER
          </h2>
          <p className="text-xs md:text-sm text-[#555555] dark:text-zinc-300 font-sans tracking-wide max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Enjoy priority reservations for Chapter events, early access to atelier capsule drops, and custom guest profiles. Discover the THE RISE OF THE EAST Privé luxury tier.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              id="membership-cta-join"
              onClick={() => onNavigate('membership')}
              className="px-8 py-4 bg-black dark:bg-white text-white dark:text-black text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-black/90 dark:hover:bg-zinc-200 font-bold"
            >
              CHOOSE MEMBERSHIP PLAN
            </button>
            <button
              id="membership-cta-learn"
              onClick={() => onNavigate('about')}
              className="px-8 py-4 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-black dark:text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/5 hover:border-black dark:hover:border-white font-bold shadow-sm"
            >
              LEARN CORE PHILOSOPHY
            </button>
          </div>
        </div>
      </section>

      {/* Community Stats & Testimonials */}
      <section id="community-stats" className="w-full bg-white dark:bg-[#121212] py-24 px-6 md:px-12 border-b border-black/5 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24 text-center">
            <div className="border-r border-black/5 dark:border-white/5 last:border-0 pr-4">
              <span className="text-3xl md:text-5xl font-bold text-black dark:text-white block mb-2 font-mono">04</span>
              <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-widest font-bold">CHAPTER SHOWCASES</span>
            </div>
            <div className="border-r border-black/5 dark:border-white/5 last:border-0 pr-4">
              <span className="text-3xl md:text-5xl font-bold text-black dark:text-white block mb-2 font-mono">1.2K</span>
              <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-widest font-bold">PRIVÉ USERS</span>
            </div>
            <div className="border-r border-black/5 dark:border-white/5 last:border-0 pr-4">
              <span className="text-3xl md:text-5xl font-bold text-black dark:text-white block mb-2 font-mono">240P</span>
              <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-widest font-bold">ARCHIVAL PAPER JOURNAL</span>
            </div>
            <div>
              <span className="text-3xl md:text-5xl font-bold text-black dark:text-white block mb-2 font-mono">03</span>
              <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-widest font-bold">ATELIER CAPSULES</span>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="max-w-4xl mx-auto text-center border-t border-black/5 dark:border-white/5 pt-16">
            <span className="text-[#A0A0A0] text-6xl font-serif block leading-none h-6">“</span>
            <p className="text-lg md:text-xl font-sans font-light italic text-[#444444] dark:text-zinc-300 leading-relaxed mb-6">
              "THE RISE OF THE EAST doesn't just put on electronic music shows. They craft complete structural and visual moments. It felt more like a sensory art installation with live audio in a subterranean palace than a standard club night."
            </p>
            <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 tracking-widest uppercase font-bold">— RESIDENT ADVISOR REVIEW</span>
          </div>
        </div>
      </section>

      {/* Journal Preview */}
      {journalPreview.length > 0 && (
        <section id="journal-preview" className="w-full bg-[#F9F8F6] dark:bg-[#0E0E0E] py-24 px-6 md:px-12 border-b border-black/5 dark:border-white/5 transition-colors">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
              <div>
                <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-2 uppercase block font-bold">EDITORIAL DIALOGUE</span>
                <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white uppercase">THE RISE OF THE EAST CHRONICLES</h2>
              </div>
              <button
                id="view-all-journal-btn"
                onClick={() => onNavigate('journal')}
                className="text-xs font-mono tracking-widest text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors uppercase mt-4 md:mt-0 flex items-center gap-2 font-bold"
              >
                ENTER ARCHIVE <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {journalPreview.map(post => (
                <div
                  key={post.id}
                  id={`journal-preview-${post.id}`}
                  onClick={() => onNavigate('journal', post.id)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="h-[250px] md:h-[350px] overflow-hidden bg-white dark:bg-[#121212] mb-6 border border-black/5 dark:border-white/5 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-[#8c763f] uppercase tracking-widest block mb-3 font-bold">{post.date} / BY {post.author}</span>
                  <h3 className="text-lg md:text-xl font-bold text-black dark:text-white uppercase tracking-wide group-hover:text-[#8c763f] transition-colors mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="text-[10px] font-mono text-black dark:text-white uppercase group-hover:underline flex items-center gap-2 font-bold">
                    READ ESSAY <ArrowRight size={12} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section id="newsletter-signup" className="w-full bg-white dark:bg-[#121212] py-24 px-6 md:px-12 text-center relative overflow-hidden transition-colors">
        <div className="max-w-xl mx-auto relative z-10">
          <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-4 uppercase block font-bold">THE REVELATION DISPATCH</span>
          <h2 className="text-2xl md:text-4xl font-bold text-black dark:text-white uppercase tracking-wide mb-6">IMMEDIATE ALERTS</h2>
          <p className="text-xs text-[#707070] dark:text-zinc-400 font-light leading-relaxed mb-8">
            Provide your communication address below to receive notifications regarding subsequent Chapter announcements, private ticket releases, and high-street Atelier drops.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert('Address logged. Welcome to the THE RISE OF THE EAST network.'); }} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="ADDRESS@EMAIL.COM"
              required
              className="flex-1 px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 text-xs font-mono text-black dark:text-white placeholder-[#A0A0A0] uppercase focus:outline-none focus:border-black/20 dark:focus:border-white/20"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black text-xs font-mono tracking-widest uppercase hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors font-bold"
            >
              REGISTER
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
