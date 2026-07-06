/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User as UserIcon, Database, Calendar, ShoppingBag, BookOpen, Layers, Users, Sliders, Loader2, Trash, CheckCircle, QrCode } from 'lucide-react';
import { User, Event, Product, Order, JournalPost, GalleryAlbum, SystemSettings } from '../types';

interface AccountViewProps {
  currentUser: User | null;
  orders: Order[];
  onNavigate: (view: string) => void;
  onRefreshData: () => void;
}

export default function AccountView({
  currentUser,
  orders,
  onNavigate,
  onRefreshData
}: AccountViewProps) {
  const [isAdmin, setIsAdmin] = useState<boolean>(currentUser?.role === 'admin');
  const [cmsTab, setCmsTab] = useState<'events' | 'products' | 'orders' | 'journal' | 'gallery' | 'users' | 'settings'>('events');
  
  // CMS lists state
  const [cmsEvents, setCmsEvents] = useState<Event[]>([]);
  const [cmsProducts, setCmsProducts] = useState<Product[]>([]);
  const [cmsOrders, setCmsOrders] = useState<Order[]>([]);
  const [cmsJournal, setCmsJournal] = useState<JournalPost[]>([]);
  const [cmsGallery, setCmsGallery] = useState<GalleryAlbum[]>([]);
  const [cmsUsers, setCmsUsers] = useState<User[]>([]);
  const [cmsSettings, setCmsSettings] = useState<SystemSettings | null>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Edit/Add Forms State
  const [newEventTitle, setNewEventTitle] = useState<string>('');
  const [newEventVenue, setNewEventVenue] = useState<string>('');
  const [newEventDate, setNewEventDate] = useState<string>('');
  const [newProdName, setNewProdName] = useState<string>('');
  const [newProdPrice, setNewProdPrice] = useState<number>(100);
  const [newPostTitle, setNewPostTitle] = useState<string>('');
  const [newPostExcerpt, setNewPostExcerpt] = useState<string>('');

  // Sync state
  useEffect(() => {
    setIsAdmin(currentUser?.role === 'admin');
  }, [currentUser]);

  // Load CMS Data
  const loadCmsData = async () => {
    setLoading(true);
    try {
      const [evs, prods, ords, journs, gals, usrs, sets] = await Promise.all([
        fetch('/api/events').then(res => res.json()),
        fetch('/api/products').then(res => res.json()),
        fetch('/api/orders').then(res => res.json()),
        fetch('/api/journal').then(res => res.json()),
        fetch('/api/gallery').then(res => res.json()),
        fetch('/api/users').then(res => res.json()),
        fetch('/api/settings').then(res => res.json())
      ]);
      setCmsEvents(evs);
      setCmsProducts(prods);
      setCmsOrders(ords);
      setCmsJournal(journs);
      setCmsGallery(gals);
      setCmsUsers(usrs);
      setCmsSettings(sets);
    } catch (err) {
      console.error('Failed to load database schemas', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadCmsData();
    }
  }, [isAdmin]);

  // Handle Event Creates
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventVenue) return;
    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newEventTitle,
          venue: newEventVenue,
          date: newEventDate || '2026-09-01',
          time: '22:00 - 05:00',
          description: 'A newly added premium spatial narrative.',
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800',
          ticketTypes: [
            { id: `t-${Date.now()}-gen`, name: 'GENERAL RELEASE', price: 65, description: 'Standard Entry.', available: 100, maxCapacity: 100 }
          ]
        })
      });
      if (response.ok) {
        setNewEventTitle('');
        setNewEventVenue('');
        setNewEventDate('');
        setSaveStatus('EVENT CREATED SUCCESSFULLY');
        setTimeout(() => setSaveStatus(null), 3000);
        loadCmsData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Product Creates
  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) return;
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProdName,
          price: newProdPrice,
          description: 'A premium, structural Atelier collection item.',
          images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800'],
          variants: [
            { id: `v-${Date.now()}-std`, name: 'S / Onyx', priceOffset: 0, stock: 20 },
            { id: `v-${Date.now()}-std2`, name: 'M / Onyx', priceOffset: 0, stock: 20 }
          ]
        })
      });
      if (response.ok) {
        setNewProdName('');
        setNewProdPrice(100);
        setSaveStatus('PRODUCT ADDED TO COLLECTION');
        setTimeout(() => setSaveStatus(null), 3000);
        loadCmsData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Journal Creates
  const handleCreateJournal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle) return;
    try {
      const response = await fetch('/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newPostTitle,
          excerpt: newPostExcerpt || 'A newly recorded commentary essay.',
          content: 'A high-end narrative detailing design materials and brutalist settings.',
          coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
          author: 'CONCIERGE',
          tags: ['Retrospective', 'Philosophy']
        })
      });
      if (response.ok) {
        setNewPostTitle('');
        setNewPostExcerpt('');
        setSaveStatus('CHRONICLE DISPATCH PUBLISHED');
        setTimeout(() => setSaveStatus(null), 3000);
        loadCmsData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Record Deletes
  const handleDeleteRecord = async (endpoint: string, id: string) => {
    if (!confirm('Are you absolutely sure you want to delete this database entry?')) return;
    try {
      const res = await fetch(`/api/${endpoint}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSaveStatus('ENTRY REMOVED FROM DATABASE');
        setTimeout(() => setSaveStatus(null), 3000);
        loadCmsData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Direct Settings Save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsSettings) return;
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cmsSettings)
      });
      if (res.ok) {
        setSaveStatus('SYSTEM CONFIGURATION SAVED');
        setTimeout(() => setSaveStatus(null), 3000);
        loadCmsData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="account-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <div className="max-w-7xl mx-auto">
        {/* Header section with toggle for Demo Admins */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16 border-b border-black/5 dark:border-white/5 pb-8">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-2 block uppercase font-bold">REGISTER PROFILE</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase text-black dark:text-white">MY ROTE ACCOUNT</h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              id="role-toggle-btn"
              onClick={() => setIsAdmin(!isAdmin)}
              className="px-6 py-2 bg-white dark:bg-[#121212] hover:bg-[#F9F8F6] dark:hover:bg-[#0E0E0E] text-black dark:text-white border border-black/10 dark:border-white/10 text-[10px] font-mono tracking-widest uppercase transition-all rounded-sm shadow-sm font-bold cursor-pointer"
            >
              TOGGLE CONSOLE ROLE: {isAdmin ? 'ADMIN (KEYSTONE)' : 'MEMBER/GUEST'}
            </button>
          </div>
        </div>

        {/* Global Save Success Banner */}
        {saveStatus && (
          <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400 text-xs font-mono uppercase tracking-widest text-center flex items-center justify-center gap-2 rounded-sm shadow-sm font-semibold">
            <CheckCircle size={16} /> {saveStatus}
          </div>
        )}

        {/* ADMIN CMS CONSOLE VIEW (KEYSTONEJS BACKEND) */}
        {isAdmin ? (
          <div className="space-y-12">
            {/* Console Banner */}
            <div className="p-6 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 rounded-sm flex items-center gap-4 shadow-inner-sm">
              <Database className="text-black/80 dark:text-white/80 shrink-0 animate-pulse" size={28} />
              <div>
                <h3 className="text-sm font-mono text-black dark:text-white uppercase tracking-wider font-bold">KEYSTONEJS ADMINISTRATIVE SCHEMAS</h3>
                <p className="text-[11px] text-[#555555] dark:text-zinc-300 font-light mt-1">
                  Access direct server-side read, write, and delete triggers over active SQLite/JSON database registers. Keep models in sync.
                </p>
              </div>
            </div>

            {/* Bento-grid Tabs Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {[
                { id: 'events', label: 'Events', icon: Calendar },
                { id: 'products', label: 'Products', icon: ShoppingBag },
                { id: 'orders', label: 'Orders', icon: Database },
                { id: 'journal', label: 'Journal', icon: BookOpen },
                { id: 'gallery', label: 'Gallery', icon: Layers },
                { id: 'users', label: 'Users', icon: Users },
                { id: 'settings', label: 'Settings', icon: Sliders }
              ].map(tab => {
                const Icon = tab.icon;
                const active = cmsTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`cms-tab-${tab.id}`}
                    onClick={() => setCmsTab(tab.id as any)}
                    className={`p-4 border text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer rounded-sm ${
                      active
                        ? 'border-black dark:border-white bg-[#F9F8F6] dark:bg-[#0E0E0E] text-black dark:text-white shadow-sm font-bold'
                        : 'border-black/5 dark:border-white/5 bg-white dark:bg-[#121212] text-[#707070] dark:text-zinc-400 hover:border-black/15 dark:hover:border-white/15'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {loading ? (
              <div className="text-center py-24 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 rounded-sm shadow-md">
                <Loader2 size={36} className="animate-spin text-black/80 dark:text-white/80 mx-auto mb-4" />
                <span className="text-xs font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest font-bold font-bold">LOADING SYSTEM SCHEMAS...</span>
              </div>
            ) : (
              <div className="bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 p-6 md:p-10 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
                {/* 1. EVENTS SCHEMA MANAGEMENT */}
                {cmsTab === 'events' && (
                  <div className="space-y-8">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">EVENTS REGISTER LIST</h4>
                      <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 font-bold font-bold">{cmsEvents.length} RECORDS TOTAL</span>
                    </div>

                    {/* Simple Event Creation Form */}
                    <form onSubmit={handleCreateEvent} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F9F8F6] dark:bg-[#0E0E0E] p-6 border border-black/5 dark:border-white/5 rounded-sm items-end">
                      <div>
                        <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">EVENT TITLE</label>
                        <input
                          type="text"
                          required
                          value={newEventTitle}
                          onChange={(e) => setNewEventTitle(e.target.value)}
                          placeholder="e.g. CHAPTER V: CHRONOS"
                          className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">VENUE</label>
                        <input
                          type="text"
                          required
                          value={newEventVenue}
                          onChange={(e) => setNewEventVenue(e.target.value)}
                          placeholder="e.g. THE VAULTS"
                          className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                        />
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">DATE</label>
                          <input
                            type="date"
                            value={newEventDate}
                            onChange={(e) => setNewEventDate(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none rounded-sm"
                          />
                        </div>
                        <button type="submit" className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase tracking-widest hover:opacity-90 rounded-sm font-bold cursor-pointer">
                          ADD
                        </button>
                      </div>
                    </form>

                    {/* Event Table list */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-mono font-bold">
                            <th className="py-3 px-4 uppercase">TITLE</th>
                            <th className="py-3 px-4 uppercase">VENUE</th>
                            <th className="py-3 px-4 uppercase">DATE</th>
                            <th className="py-3 px-4 uppercase">STATUS</th>
                            <th className="py-3 px-4 text-right uppercase">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                          {cmsEvents.map(ev => (
                            <tr key={ev.id} className="hover:bg-[#F9F8F6]/50 dark:hover:bg-[#0E0E0E]/50">
                              <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">{ev.title}</td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{ev.venue}</td>
                              <td className="py-4 px-4 font-mono text-[#555555] dark:text-zinc-300">{ev.date}</td>
                              <td className="py-4 px-4">
                                <span className={`px-2 py-0.5 text-[9px] font-mono rounded ${
                                  ev.status === 'upcoming' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                                }`}>
                                  {ev.status}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <button
                                  id={`delete-ev-${ev.id}`}
                                  onClick={() => handleDeleteRecord('events', ev.id)}
                                  className="text-red-500 hover:text-red-400 p-1 cursor-pointer"
                                >
                                  <Trash size={12} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 2. PRODUCTS SCHEMA MANAGEMENT */}
                {cmsTab === 'products' && (
                  <div className="space-y-8">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">PRODUCTS & APPAREL CATALOG</h4>
                      <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 font-bold font-bold">{cmsProducts.length} RECORDS TOTAL</span>
                    </div>

                    {/* Simple Product Creation Form */}
                    <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F9F8F6] dark:bg-[#0E0E0E] p-6 border border-black/5 dark:border-white/5 rounded-sm items-end">
                      <div>
                        <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">PRODUCT CATALOG NAME</label>
                        <input
                          type="text"
                          required
                          value={newProdName}
                          onChange={(e) => setNewProdName(e.target.value)}
                          placeholder="e.g. M02 CROPPED PARKA"
                          className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">BASE RETAIL PRICE (USD)</label>
                        <input
                          type="number"
                          required
                          value={newProdPrice}
                          onChange={(e) => setNewProdPrice(Number(e.target.value))}
                          placeholder="120"
                          className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none rounded-sm"
                        />
                      </div>
                      <button type="submit" className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase tracking-widest hover:opacity-90 rounded-sm font-bold cursor-pointer">
                        ADD TO CATALOG
                      </button>
                    </form>

                    {/* Product Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-mono font-bold">
                            <th className="py-3 px-4 uppercase">NAME</th>
                            <th className="py-3 px-4 uppercase">PRICE</th>
                            <th className="py-3 px-4 uppercase">STOCK UNITS</th>
                            <th className="py-3 px-4 uppercase">FEATURED</th>
                            <th className="py-3 px-4 text-right uppercase">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                          {cmsProducts.map(p => (
                            <tr key={p.id} className="hover:bg-[#F9F8F6]/50 dark:hover:bg-[#0E0E0E]/50">
                              <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">{p.name}</td>
                              <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">${p.price}</td>
                              <td className="py-4 px-4 font-mono text-[#555555] dark:text-zinc-300">{p.stock}</td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{p.featured ? 'Yes' : 'No'}</td>
                              <td className="py-4 px-4 text-right">
                                <button
                                  id={`delete-prod-${p.id}`}
                                  onClick={() => handleDeleteRecord('products', p.id)}
                                  className="text-red-500 hover:text-red-400 p-1 cursor-pointer"
                                >
                                  <Trash size={12} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 3. ORDERS TRANSACTION LOGGER */}
                {cmsTab === 'orders' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">TRANSACTION ORDERS LOG</h4>
                      <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 font-bold font-bold">{cmsOrders.length} ENTRIES REGISTERED</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-mono font-bold">
                            <th className="py-3 px-4 uppercase">ORDER ID</th>
                            <th className="py-3 px-4 uppercase">BUYER EMAIL</th>
                            <th className="py-3 px-4 uppercase">TOTAL VALUE</th>
                            <th className="py-3 px-4 uppercase">PAYMENT CHANNEL</th>
                            <th className="py-3 px-4 uppercase">TIMESTAMP</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                          {cmsOrders.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="py-12 text-center text-[#707070] dark:text-zinc-500 font-mono uppercase font-bold">
                                NO ORDERS YET COMMITTED TO DISK REGISTER.
                              </td>
                            </tr>
                          ) : (
                            cmsOrders.map(ord => (
                              <tr key={ord.id} className="hover:bg-[#F9F8F6]/50 dark:hover:bg-[#0E0E0E]/50">
                                <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">{ord.id}</td>
                                <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{ord.userEmail}</td>
                                <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">${ord.total}</td>
                                <td className="py-4 px-4 text-[#555555] dark:text-zinc-300 uppercase font-mono">{ord.paymentMethod}</td>
                                <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{ord.createdAt.slice(0, 16).replace('T', ' ')}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. JOURNAL PUBLISHER */}
                {cmsTab === 'journal' && (
                  <div className="space-y-8">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">JOURNAL ESSAYS SCHEMAS</h4>
                      <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 font-bold font-bold">{cmsJournal.length} POSTS TOTAL</span>
                    </div>

                    {/* Simple post addition form */}
                    <form onSubmit={handleCreateJournal} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F9F8F6] dark:bg-[#0E0E0E] p-6 border border-black/5 dark:border-white/5 rounded-sm items-end">
                      <div className="md:col-span-2">
                        <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">CHRONICLE ESSAY TITLE</label>
                        <input
                          type="text"
                          required
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="e.g. TEXTILE REFLECTION: SUBSTANCE"
                          className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                        />
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="text-[8px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">EXCERPT DESCRIPTION</label>
                          <input
                            type="text"
                            value={newPostExcerpt}
                            onChange={(e) => setNewPostExcerpt(e.target.value)}
                            placeholder="Brief description preview"
                            className="w-full px-3 py-2 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none rounded-sm"
                          />
                        </div>
                        <button type="submit" className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase tracking-widest hover:opacity-90 rounded-sm font-bold cursor-pointer">
                          PUBLISH
                        </button>
                      </div>
                    </form>

                    {/* Journal Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-mono font-bold">
                            <th className="py-3 px-4 uppercase">TITLE</th>
                            <th className="py-3 px-4 uppercase">AUTHOR</th>
                            <th className="py-3 px-4 uppercase">DATE CREATED</th>
                            <th className="py-3 px-4 text-right uppercase">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                          {cmsJournal.map(post => (
                            <tr key={post.id} className="hover:bg-[#F9F8F6]/50 dark:hover:bg-[#0E0E0E]/50">
                              <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">{post.title}</td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{post.author}</td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{post.date}</td>
                              <td className="py-4 px-4 text-right">
                                <button
                                  id={`delete-post-${post.id}`}
                                  onClick={() => handleDeleteRecord('journal', post.id)}
                                  className="text-red-500 hover:text-red-400 p-1 cursor-pointer"
                                >
                                  <Trash size={12} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 5. GALLERY ARCHIVES */}
                {cmsTab === 'gallery' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">GALLERIES LOG LIST</h4>
                      <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 font-bold font-bold">{cmsGallery.length} ALBUMS TOTAL</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-mono font-bold">
                            <th className="py-3 px-4 uppercase">ALBUM TITLE</th>
                            <th className="py-3 px-4 uppercase">COVER IMAGE URL</th>
                            <th className="py-3 px-4 uppercase">MEDIA ITEMS count</th>
                            <th className="py-3 px-4 text-right uppercase">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                          {cmsGallery.map(album => (
                            <tr key={album.id} className="hover:bg-[#F9F8F6]/50 dark:hover:bg-[#0E0E0E]/50">
                              <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">{album.title}</td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300 truncate max-w-[200px]">{album.coverImage}</td>
                              <td className="py-4 px-4 font-mono text-[#555555] dark:text-zinc-300">{album.media.length} items</td>
                              <td className="py-4 px-4 text-right">
                                <button
                                  id={`delete-gal-${album.id}`}
                                  onClick={() => handleDeleteRecord('gallery', album.id)}
                                  className="text-red-500 hover:text-red-400 p-1 cursor-pointer"
                                >
                                  <Trash size={12} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 6. SYSTEM USERS LIST */}
                {cmsTab === 'users' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">USER REGISTER LIST</h4>
                      <span className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 font-bold font-bold">{cmsUsers.length} MEMBERS REGISTERED</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-mono font-bold">
                            <th className="py-3 px-4 uppercase">NAME</th>
                            <th className="py-3 px-4 uppercase">EMAIL</th>
                            <th className="py-3 px-4 uppercase">ROLE</th>
                            <th className="py-3 px-4 uppercase">MEMBERSHIP PLAN</th>
                            <th className="py-3 px-4 uppercase">TIMESTAMP</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                          {cmsUsers.map(usr => (
                            <tr key={usr.id} className="hover:bg-[#F9F8F6]/50 dark:hover:bg-[#0E0E0E]/50">
                              <td className="py-4 px-4 font-mono text-black dark:text-white font-bold">{usr.name}</td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300">{usr.email}</td>
                              <td className="py-4 px-4 text-[#707070] dark:text-zinc-400">
                                <span className="px-2 py-0.5 text-[9px] font-mono border border-black/15 dark:border-white/15 bg-[#F9F8F6] dark:bg-[#0E0E0E] text-black dark:text-white font-bold rounded-sm">
                                  {usr.role}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-[#555555] dark:text-zinc-300 font-mono uppercase">{usr.membershipType || 'none'}</td>
                              <td className="py-4 px-4 text-[#707070] dark:text-zinc-400">{usr.createdAt}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 7. GENERAL SETTINGS */}
                {cmsTab === 'settings' && cmsSettings && (
                  <form onSubmit={handleSaveSettings} className="space-y-6">
                    <div className="flex justify-between items-baseline border-b border-black/5 dark:border-white/5 pb-4">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest font-bold">SYSTEM SETTINGS</h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">PLATFORM SITE NAME</label>
                        <input
                          type="text"
                          required
                          value={cmsSettings.siteName}
                          onChange={(e) => setCmsSettings({ ...cmsSettings, siteName: e.target.value })}
                          className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">CONTACT EMAIL</label>
                        <input
                          type="email"
                          required
                          value={cmsSettings.contactEmail}
                          onChange={(e) => setCmsSettings({ ...cmsSettings, contactEmail: e.target.value })}
                          className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mb-1 font-bold">CURRENCY SIGN</label>
                        <input
                          type="text"
                          required
                          value={cmsSettings.currency}
                          onChange={(e) => setCmsSettings({ ...cmsSettings, currency: e.target.value })}
                          className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none rounded-sm"
                        />
                      </div>
                      <div className="flex items-center gap-6 pt-4">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-[#707070] dark:text-zinc-400 font-bold">
                          <input
                            type="checkbox"
                            checked={cmsSettings.enableTicketSales}
                            onChange={(e) => setCmsSettings({ ...cmsSettings, enableTicketSales: e.target.checked })}
                            className="bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 text-black dark:text-white focus:ring-0 rounded"
                          />
                          ENABLE ACTIVE TICKET RESERVATIONS
                        </label>
                      </div>
                    </div>

                    <button type="submit" className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase tracking-widest hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors rounded-sm shadow-sm font-bold cursor-pointer">
                      SAVE SYSTEM SETTINGS
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        ) : (
          /* STANDARD REGISTERED CUSTOMER PORTAL */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Card: Customer detail profile summary */}
            <div className="lg:col-span-4 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)] p-8 text-center rounded-sm">
              <div className="w-24 h-24 rounded-full border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] mx-auto mb-6 overflow-hidden flex items-center justify-center shadow-inner-sm">
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                ) : (
                  <UserIcon className="text-black/30 dark:text-white/30" size={36} />
                )}
              </div>

              <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider mb-2">
                {currentUser?.name || 'GUEST MEMBER'}
              </h2>
              <span className="text-[10px] font-mono px-3 py-1 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-[#707070] dark:text-zinc-300 uppercase tracking-widest rounded-sm font-bold">
                {currentUser?.role || 'GUEST USER'}
              </span>

              <div className="border-t border-black/5 dark:border-white/5 mt-8 pt-6 text-left space-y-4">
                <div>
                  <span className="text-[9px] font-mono text-[#A0A0A0] uppercase block font-bold">COMMUNICATION OUTLET</span>
                  <p className="text-xs text-black dark:text-white font-mono mt-0.5">{currentUser?.email || 'Not verified'}</p>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-[#A0A0A0] uppercase block font-bold">MEMBERSHIP CATEGORY</span>
                  <p className="text-xs text-[#8c763f] font-mono mt-0.5 uppercase font-semibold">
                    {currentUser?.membershipType === 'annual' ? 'ROTE PRIVÉ (ANNUAL)' : currentUser?.membershipType === 'monthly' ? 'ROTE ESSENTIAL (MONTHLY)' : 'GUEST STATUS'}
                  </p>
                </div>
                {currentUser?.membershipExpiry && (
                  <div>
                    <span className="text-[9px] font-mono text-[#A0A0A0] uppercase block font-bold">RENEWAL WINDOW</span>
                    <p className="text-xs text-[#555555] dark:text-zinc-300 font-mono mt-0.5">{currentUser.membershipExpiry}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Card: Registered Tickets and Orders history */}
            <div className="lg:col-span-8 space-y-8">
              {/* My Event Access Passes */}
              <div className="bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)] p-6 md:p-8 rounded-sm">
                <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest mb-6 border-b border-black/5 dark:border-white/5 pb-3 flex items-center gap-2 font-bold font-bold">
                  <Database size={14} className="text-black/80 dark:text-white/80" /> ACTIVE DIGITAL RESERVATION PASSES
                </h3>

                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="text-xs font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest block mb-4 font-bold font-bold">
                      NO ACTIVE TICKETS REGISTERED.
                    </span>
                    <button
                      id="account-explore-events"
                      onClick={() => onNavigate('experiences')}
                      className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black text-[10px] font-mono uppercase tracking-widest hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors rounded-sm shadow-sm font-bold cursor-pointer"
                    >
                      SECURE ENTRY RESERVATIONS
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map(ord => {
                      const ticketItems = ord.items.filter(i => i.type === 'ticket');
                      if (ticketItems.length === 0) return null;

                      return ticketItems.map((item, idx) => (
                        <div key={`${ord.id}-${idx}`} className="p-4 border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 rounded-sm">
                          <div>
                            <span className="text-[9px] font-mono text-[#8c763f] uppercase tracking-widest block mb-1 font-bold">
                              DIGITAL ENTRANCE CODE
                            </span>
                            <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider font-bold">
                              {item.productName || item.ticketTypeName}
                            </h4>
                            <span className="text-[10px] text-[#707070] dark:text-zinc-400 font-light block mt-1">
                              SECURE ID: {ord.id} / SCAN CODE ON MOBILE AT VENUES
                            </span>
                          </div>

                          <div className="flex items-center gap-4 border-t border-black/5 dark:border-white/5 sm:border-t-0 pt-4 sm:pt-0 w-full sm:w-auto justify-between">
                            <span className="text-xs font-mono text-[#555555] dark:text-zinc-300 font-bold">QTY: {item.quantity}</span>
                            
                            {/* Embedded mini QR simulation code printable */}
                            <div className="bg-white dark:bg-zinc-800 p-2 border border-black/10 dark:border-white/10 rounded-sm shadow-sm">
                              <QrCode size={40} className="text-black dark:text-white" />
                            </div>
                          </div>
                        </div>
                      ));
                    })}
                  </div>
                )}
              </div>

              {/* Transactions History log */}
              <div className="bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)] p-6 md:p-8 rounded-sm">
                <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest mb-6 border-b border-black/5 dark:border-white/5 pb-3 font-bold">
                  TRANSACTION CHRONICLES HISTORY
                </h3>

                {orders.length === 0 ? (
                  <p className="text-xs font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase text-center py-6 font-bold font-bold">
                    NO ORDER HISTORIES DETECTED IN ACCOUNT FILE.
                  </p>
                ) : (
                  <div className="divide-y divide-black/5 dark:divide-white/5 text-xs">
                    {orders.map(ord => (
                      <div key={ord.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-500 font-bold font-bold">{ord.createdAt.slice(0, 10)}</span>
                          <h4 className="text-xs font-mono text-black dark:text-white uppercase mt-1 font-semibold">
                            {ord.items.map(i => `${i.quantity}x ${i.productName || i.ticketTypeName}`).join(', ')}
                          </h4>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono text-black dark:text-white block font-bold">${ord.total} USD</span>
                          <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-bold">TRANSACTION CONFIRMED</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
