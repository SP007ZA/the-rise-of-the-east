/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, ArrowLeft, Clock, ShieldCheck, Ticket, HelpCircle } from 'lucide-react';
import { Event, TicketType, User } from '../types';

interface ExperiencesViewProps {
  events: Event[];
  selectedEventId: string | null;
  onSelectEvent: (id: string | null) => void;
  currentUser: User | null;
  onPurchaseTickets: (event: Event, ticketType: TicketType, quantity: number) => void;
}

export default function ExperiencesView({
  events,
  selectedEventId,
  onSelectEvent,
  currentUser,
  onPurchaseTickets
}: ExperiencesViewProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [ticketQuantities, setTicketQuantities] = useState<{ [key: string]: number }>({});

  const filteredEvents = events.filter(event => {
    if (activeTab === 'upcoming') return event.status === 'upcoming';
    return event.status === 'past';
  });

  const selectedEvent = events.find(e => e.id === selectedEventId);

  const handleQtyChange = (ticketTypeId: string, value: number) => {
    setTicketQuantities(prev => ({
      ...prev,
      [ticketTypeId]: Math.max(1, value)
    }));
  };

  return (
    <div id="experiences-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <AnimatePresence mode="wait">
        {!selectedEvent ? (
          /* EVENT LISTING VIEW */
          <motion.div
            key="listing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-3 block uppercase font-bold">CHAPTER RECORDS</span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6 text-black dark:text-white">THE RISE OF THE EAST EXPERIENCES</h1>
              <p className="text-xs md:text-sm text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
                A chronology of physical spatial encounters, sensory architectures, and immersive audio curation. Select a chapter to reveal details and reservation tokens.
              </p>
            </div>

            {/* Tabs Selector */}
            <div className="flex justify-center border-b border-black/5 dark:border-white/5 mb-12">
              <button
                id="tab-upcoming-btn"
                onClick={() => setActiveTab('upcoming')}
                className={`px-8 py-4 text-xs font-mono tracking-widest uppercase transition-all relative font-bold ${
                  activeTab === 'upcoming' ? 'text-black dark:text-white' : 'text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
                }`}
              >
                UPCOMING SHOWCASES
                {activeTab === 'upcoming' && (
                  <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-black dark:bg-white" />
                )}
              </button>
              <button
                id="tab-past-btn"
                onClick={() => setActiveTab('past')}
                className={`px-8 py-4 text-xs font-mono tracking-widest uppercase transition-all relative font-bold ${
                  activeTab === 'past' ? 'text-black dark:text-white' : 'text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
                }`}
              >
                PAST ARCHIVES
                {activeTab === 'past' && (
                  <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-black dark:bg-white" />
                )}
              </button>
            </div>

            {/* Grid */}
            {filteredEvents.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-black/10 dark:border-white/10 bg-white dark:bg-[#121212] rounded-sm shadow-sm">
                <span className="text-xs font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest font-bold">No matching chapters logged in the ROTE archives.</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {filteredEvents.map(event => (
                  <div
                    key={event.id}
                    id={`event-card-${event.id}`}
                    onClick={() => onSelectEvent(event.id)}
                    className="group cursor-pointer flex flex-col bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 hover:border-black/15 dark:hover:border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)] transition-all duration-500 overflow-hidden rounded-sm"
                  >
                    {/* Cover Photo */}
                    <div className="relative h-64 md:h-80 w-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent z-10 opacity-60" />
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 z-20">
                        <span className={`text-[10px] font-mono px-2 py-1 uppercase tracking-widest font-bold ${
                          event.status === 'upcoming' 
                            ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900/50' 
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                    </div>

                    {/* Meta & Info */}
                    <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 text-xs font-mono text-[#8c763f] mb-3 font-bold">
                          <Calendar size={14} />
                          <span>{event.date}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-black dark:text-white uppercase mb-4 tracking-wide group-hover:text-[#8c763f] transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-6">
                          {event.description}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 border-t border-black/5 dark:border-white/5 gap-4">
                        <div className="flex items-center gap-2 text-[#A0A0A0] text-xs font-mono font-bold">
                          <MapPin size={14} />
                          <span>{event.venue}</span>
                        </div>
                        <span className="text-xs font-mono tracking-widest text-black dark:text-white underline uppercase group-hover:text-[#8c763f] transition-colors font-bold">
                          {event.status === 'upcoming' ? 'RESERVE ENTRY' : 'VIEW GALLERY'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          /* EVENT DETAIL VIEW */
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >
            {/* Back Button */}
            <button
              id="back-to-listing-btn"
              onClick={() => onSelectEvent(null)}
              className="flex items-center gap-2 text-xs font-mono text-[#707070] hover:text-black dark:hover:text-white transition-colors uppercase mb-12 font-bold"
            >
              <ArrowLeft size={16} /> BACK TO LISTING
            </button>

            {/* Grid Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
              {/* Image banner */}
              <div className="lg:col-span-7 overflow-hidden border border-black/5 dark:border-white/5 shadow-xl rounded-sm">
                <img
                  src={selectedEvent.bannerImage || selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-[300px] md:h-[500px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* High level Quick card */}
              <div className="lg:col-span-5 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] rounded-sm">
                <span className="text-[10px] font-mono text-[#8c763f] tracking-widest uppercase block mb-4 font-bold">
                  CHAPTER SPECIFICATION SHEET
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white uppercase tracking-tight mb-6">
                  {selectedEvent.title}
                </h1>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Calendar size={16} className="text-[#A0A0A0] mt-1" />
                    <div>
                      <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">DATE</span>
                      <span className="text-xs font-mono text-black dark:text-white font-semibold">{selectedEvent.date}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={16} className="text-[#A0A0A0] mt-1" />
                    <div>
                      <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">CHRONOLOGY WINDOW</span>
                      <span className="text-xs font-mono text-black dark:text-white font-semibold">{selectedEvent.time}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-[#A0A0A0] mt-1" />
                    <div>
                      <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">RESONANCE VENUE</span>
                      <span className="text-xs font-mono text-black dark:text-white font-semibold">{selectedEvent.venue}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck size={16} className="text-[#A0A0A0] mt-1" />
                    <div>
                      <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">DRESS CODE SPEC</span>
                      <span className="text-xs font-mono text-[#8c763f] font-semibold">{selectedEvent.dressCode}</span>
                    </div>
                  </div>
                </div>

                {selectedEvent.status === 'upcoming' && (
                  <a
                    href="#ticket-reservation-anchor"
                    className="w-full py-4 bg-black dark:bg-white text-white dark:text-black text-center text-xs font-mono tracking-widest uppercase font-bold block transition-colors hover:bg-black/90 dark:hover:bg-zinc-200 rounded-sm"
                  >
                    GO TO RESERVATIONS
                  </a>
                )}
              </div>
            </div>

            {/* Detailed Description */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
              <div className="lg:col-span-8">
                <h2 className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-4 uppercase font-bold">
                  PHILOSOPHICAL NARRATIVE
                </h2>
                <p className="text-sm md:text-base text-[#444444] dark:text-zinc-300 font-light leading-relaxed mb-8">
                  {selectedEvent.detailedDescription || selectedEvent.description}
                </p>

                {/* Artists Sub-section */}
                {selectedEvent.artists.length > 0 && (
                  <div className="mb-12">
                    <h2 className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-6 uppercase font-bold">
                      SOUND ARCHITECTS & VISUAL DIRECTORS
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {selectedEvent.artists.map(art => (
                        <div key={art.id} className="bg-white dark:bg-[#121212] p-4 border border-black/5 dark:border-white/5 shadow-md flex items-center gap-4 rounded-sm">
                          <img
                            src={art.image}
                            alt={art.name}
                            className="w-16 h-16 rounded-full object-cover border border-black/5"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider font-bold">{art.name}</h4>
                            <p className="text-[10px] text-[#A0A0A0] uppercase font-mono mb-1 font-semibold">{art.role}</p>
                            <p className="text-[10px] text-[#707070] dark:text-zinc-400 font-light line-clamp-2 leading-relaxed">{art.bio}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Schedule Sub-section */}
                {selectedEvent.schedules.length > 0 && (
                  <div className="mb-12">
                    <h2 className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-6 uppercase font-bold">
                      CHRONOLOGICAL FLOW SCHEDULING
                    </h2>
                    <div className="border border-black/5 dark:border-white/5 bg-white dark:bg-[#121212] divide-y divide-black/5 dark:divide-white/5 shadow-md rounded-sm">
                      {selectedEvent.schedules.map(sch => (
                        <div key={sch.id} className="p-4 flex flex-col sm:flex-row gap-4 items-baseline">
                          <span className="text-xs font-mono text-[#8c763f] tracking-widest min-w-[80px] font-bold">{sch.time}</span>
                          <div>
                            <h4 className="text-xs font-mono text-[#1A1A1A] dark:text-white uppercase font-bold">{sch.activity}</h4>
                            {sch.description && <p className="text-[10px] text-[#707070] dark:text-zinc-400 mt-1 font-light">{sch.description}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* FAQ and Map Sidebar */}
              <div className="lg:col-span-4 space-y-8">
                {/* Visual Map */}
                <div className="bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-md p-6 rounded-sm">
                  <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2 font-bold">
                    <MapPin size={14} /> VENUE NAVIGATION
                  </h3>
                  <div className="aspect-video bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 rounded-sm flex flex-col justify-center items-center p-4 text-center mb-4 shadow-inner">
                    <MapPin size={24} className="text-[#8c763f] mb-2" />
                    <span className="text-[10px] font-mono text-black dark:text-white uppercase tracking-wider block font-bold">{selectedEvent.venue}</span>
                    <span className="text-[8px] font-mono text-[#A0A0A0] dark:text-zinc-500 mt-1">LAT: 51.5033 / LNG: 0.0244</span>
                  </div>
                  <a
                    href={selectedEvent.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 bg-black dark:bg-white text-white dark:text-black hover:opacity-95 text-center text-[10px] font-mono tracking-widest uppercase block transition-colors border border-black/5 dark:border-white/5 rounded-sm font-bold"
                  >
                    LAUNCH GOOGLE MAPS
                  </a>
                </div>

                {/* FAQs */}
                {selectedEvent.faqs.length > 0 && (
                  <div className="bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-md p-6 rounded-sm">
                    <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2 font-bold">
                      <HelpCircle size={14} /> REVELATION FAQS
                    </h3>
                    <div className="space-y-4">
                      {selectedEvent.faqs.map((faq, idx) => (
                        <div key={idx} className="space-y-1">
                          <h4 className="text-[10px] font-mono text-[#1A1A1A] dark:text-white uppercase tracking-wide font-bold">Q: {faq.question}</h4>
                          <p className="text-[10px] text-[#707070] dark:text-zinc-400 font-light leading-relaxed">A: {faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RESERVATION STATION */}
            {selectedEvent.status === 'upcoming' && (
              <section id="ticket-reservation-anchor" className="border border-black/5 dark:border-white/5 bg-white dark:bg-[#121212] shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-8 md:p-12 mb-16 rounded-sm">
                <div className="max-w-3xl mx-auto">
                  <div className="text-center mb-10">
                    <Ticket className="mx-auto text-black/80 dark:text-white/80 mb-4" size={32} />
                    <h3 className="text-2xl font-bold text-black dark:text-white uppercase tracking-wide">TICKET RESERVATION STATION</h3>
                    <p className="text-xs text-[#707070] dark:text-zinc-400 font-light mt-2">
                      Active members enjoy priority discounted tickets. Choose your tier below.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {selectedEvent.ticketTypes.map(ticket => {
                      const qty = ticketQuantities[ticket.id] || 1;
                      return (
                        <div
                          key={ticket.id}
                          id={`ticket-type-${ticket.id}`}
                          className="p-6 border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm"
                        >
                          <div className="flex-1">
                            <div className="flex items-baseline gap-2">
                              <h4 className="text-sm font-mono text-black dark:text-white uppercase tracking-wider font-bold">{ticket.name}</h4>
                              <span className="text-xs font-mono text-[#8c763f] font-bold">${ticket.price}</span>
                            </div>
                            <p className="text-[11px] text-[#555555] dark:text-zinc-300 font-light mt-1 max-w-lg leading-relaxed">{ticket.description}</p>
                            <span className="text-[9px] font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase block mt-2 font-bold">
                              REMAINING POOL: {ticket.available} / {ticket.maxCapacity} CHANNELS
                            </span>
                          </div>

                          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t border-black/5 dark:border-white/5 md:border-0 pt-4 md:pt-0">
                            <div className="flex items-center border border-black/10 dark:border-white/10 bg-white dark:bg-[#121212] rounded-sm">
                              <button
                                onClick={() => handleQtyChange(ticket.id, qty - 1)}
                                className="px-3 py-1 text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white font-mono text-xs font-bold"
                              >
                                -
                              </button>
                              <span className="px-3 py-1 text-xs font-mono text-black dark:text-white font-bold">{qty}</span>
                              <button
                                onClick={() => handleQtyChange(ticket.id, qty + 1)}
                                className="px-3 py-1 text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white font-mono text-xs font-bold"
                              >
                                +
                              </button>
                            </div>

                            <button
                              id={`purchase-btn-${ticket.id}`}
                              disabled={ticket.available <= 0}
                              onClick={() => onPurchaseTickets(selectedEvent, ticket, qty)}
                              className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black text-[10px] font-mono tracking-widest uppercase font-bold disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 rounded-sm hover:bg-black/90 dark:hover:bg-zinc-100 transition-colors shadow-sm"
                            >
                              {ticket.available <= 0 ? 'SOLD OUT' : 'RESERVE NOW'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
