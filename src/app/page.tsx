/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, User as UserIcon, Menu, X, Heart, Sparkles, LogIn, Award, Sun, Moon } from 'lucide-react';

// Type Imports
import { Event, GalleryAlbum, Product, JournalPost, User, MembershipPlan, Order, ProductVariant, TicketType } from './types';

// Seed Mock Data Fallbacks
import { 
  INITIAL_USERS, 
  INITIAL_PRODUCTS, 
  INITIAL_EVENTS, 
  INITIAL_GALLERY, 
  INITIAL_JOURNAL, 
  MEMBERSHIP_PLANS 
} from '../data/mockData';

// View Components
import HomeView from './views/HomeView';
import ExperiencesView from './views/ExperiencesView';
import GalleryView from './views/GalleryView';
import MembershipView from './views/MembershipView';
import StoreView from './views/StoreView';
import JournalView from './views/JournalView';
import AccountView from './views/AccountView';
import CheckoutView from './views/CheckoutView';
import { AboutView, PartnersView, ContactView } from './views/StaticViews';

export default function App() {
// Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return (window.localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = window.document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      if (window.localStorage) {
        window.localStorage.setItem('theme', theme);
      }
    }
  }, [theme]);

  // Navigation State
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Core Data State
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [gallery, setGallery] = useState<GalleryAlbum[]>(INITIAL_GALLERY);
  const [journal, setJournal] = useState<JournalPost[]>(INITIAL_JOURNAL);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_USERS[1]); // Sophia Valerius as default logged-in member

  // E-Commerce & Favorites State
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Sync Data on Boot & Action Refreshes
  const fetchData = async () => {
    try {
      const [evsRes, prodsRes, galsRes, journsRes, ordsRes] = await Promise.all([
        fetch('/api/events').then(res => res.json()),
        fetch('/api/products').then(res => res.json()),
        fetch('/api/gallery').then(res => res.json()),
        fetch('/api/journal').then(res => res.json()),
        fetch('/api/orders').then(res => res.json())
      ]);

      if (Array.isArray(evsRes)) setEvents(evsRes);
      if (Array.isArray(prodsRes)) setProducts(prodsRes);
      if (Array.isArray(galsRes)) setGallery(galsRes);
      if (Array.isArray(journsRes)) setJournal(journsRes);
      if (Array.isArray(ordsRes)) {
        setOrders(ordsRes);
        // Sync current user's localized orders
        if (currentUser) {
          const userSpecific = ordsRes.filter((o: Order) => o.userEmail === currentUser.email);
          setOrders(userSpecific);
        }
      }
    } catch (err) {
      console.warn('Backend API offline or initial startup in progress, utilizing static mock data engine.', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentUser]);

  // Handle Role Transitions (e.g., subscribing to annual/monthly plans)
  const handleUpdateUserRole = (role: 'guest' | 'member' | 'admin', membershipType?: 'monthly' | 'annual' | 'none') => {
    if (!currentUser) return;
    const updated: User = {
      ...currentUser,
      role,
      membershipType: membershipType || 'none',
      membershipExpiry: membershipType !== 'none' ? '2027-07-01' : undefined
    };
    setCurrentUser(updated);

    // Save user update to server if backend exists
    fetch(`/api/users/${currentUser.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).catch(e => console.warn('Could not persist updated user profile on server.', e));
  };

  // E-Commerce Cart Logic
  const handleAddToCart = (product: Product, variant: ProductVariant, quantity: number) => {
    const existingIndex = cartItems.findIndex(
      item => item.productId === product.id && item.variantName === variant.name
    );

    if (existingIndex !== -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
      setCartItems(updated);
    } else {
      setCartItems(prev => [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          productId: product.id,
          productName: product.name,
          variantName: variant.name,
          quantity,
          price: product.price,
          type: 'merchandise'
        }
      ]);
    }
  };

  const handleUpdateCartQty = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(itemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Ticketing Purchase Integration
  const handlePurchaseTickets = (event: Event, ticketType: TicketType, quantity: number) => {
    // Add ticket entry immediately to shopping cart and redirect to Checkout view
    const newTicketItem = {
      id: `cart-t-${Date.now()}`,
      eventId: event.id,
      ticketTypeId: ticketType.id,
      ticketTypeName: `${event.title} — ${ticketType.name}`,
      quantity,
      price: ticketType.price,
      type: 'ticket'
    };

    setCartItems(prev => [...prev, newTicketItem]);
    setCurrentView('checkout');
  };

  // Wishlist Favorites Logic
  const handleToggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  // Central Router Handler
  const handleNavigate = (view: string, targetId?: string | null) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Handle nested record deep-link details
    if (view === 'experiences') {
      setSelectedEventId(targetId || null);
    } else if (view === 'gallery') {
      setSelectedAlbumId(targetId || null);
    } else if (view === 'store') {
      setSelectedProductId(targetId || null);
    } else if (view === 'journal') {
      setSelectedPostId(targetId || null);
    }
  };

  // Order Confirmed Success sync callback
  const handleOrderSuccess = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    fetchData(); // pull active database logs to refresh event ticket capacities and merchandise stocks
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] dark:bg-[#0E0E0E] text-[#1A1A1A] dark:text-[#F3F4F6] relative selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black font-sans transition-colors duration-300">
      {/* Decorative ambient gradient backdrop from Sleek theme */}
      <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#EAE9E4] dark:from-[#211E16] to-transparent opacity-40 dark:opacity-20 blur-3xl sm:h-[28rem] sm:w-[28rem] lg:h-[38rem] lg:w-[38rem] pointer-events-none" />

      {/* 1. STICKY LUXURY HEADER */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#F9F8F6]/85 dark:bg-[#0E0E0E]/85 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo Brand Title */}
          <div
            onClick={() => handleNavigate('home')}
            className="text-2xl font-bold tracking-tighter cursor-pointer select-none text-[#1A1A1A] dark:text-white hover:opacity-85 transition-opacity"
          >
            THE RISE OF THE EAST
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-mono tracking-widest text-[#707070] dark:text-zinc-400">
            {[
              { id: 'home', label: 'HOME' },
              { id: 'experiences', label: 'EVENTS' },
              { id: 'gallery', label: 'GALLERY' },
              { id: 'membership', label: 'MEMBERSHIP' },
              { id: 'store', label: 'STORE' },
              { id: 'journal', label: 'JOURNAL' },
              { id: 'about', label: 'ABOUT' },
              { id: 'partners', label: 'PARTNERS' },
              { id: 'contact', label: 'CONTACT' }
            ].map(link => {
              const active = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`transition-colors duration-300 cursor-pointer ${
                    active ? 'text-black dark:text-white font-semibold underline underline-offset-4' : 'hover:text-black dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Cart, Theme Toggle & Member Profile Buttons */}
          <div className="flex items-center gap-4 text-[#707070] dark:text-zinc-400">
            <button
              onClick={() => handleNavigate('checkout')}
              className="relative p-2 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
              title="Cart Checkout"
            >
              <ShoppingBag size={18} />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-black dark:bg-white text-white dark:text-black text-[8px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              )}
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
              className="p-2 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              id="theme-toggle-btn"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              id="header-account-btn"
              onClick={() => handleNavigate('account')}
              className="p-2 hover:text-black dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              title="Member Dashboard"
            >
              <UserIcon size={18} />
              {currentUser && currentUser.role === 'admin' && (
                <span className="text-[8px] font-mono text-black dark:text-white border border-black/15 dark:border-white/10 px-1.5 py-0.5 uppercase bg-white dark:bg-zinc-850 rounded-sm shadow-sm">
                  CMS
                </span>
              )}
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden w-full bg-[#F9F8F6] dark:bg-[#0E0E0E] border-b border-black/5 dark:border-white/5 absolute top-[61px] left-0 right-0 overflow-hidden shadow-lg"
            >
              <div className="px-6 py-6 flex flex-col gap-2 text-xs font-mono tracking-widest text-[#707070] dark:text-zinc-400">
                {[
                  { id: 'home', label: 'HOME' },
                  { id: 'experiences', label: 'EXPERIENCES' },
                  { id: 'gallery', label: 'GALLERY' },
                  { id: 'membership', label: 'MEMBERSHIP' },
                  { id: 'store', label: 'STORE' },
                  { id: 'journal', label: 'JOURNAL' },
                  { id: 'about', label: 'ABOUT' },
                  { id: 'partners', label: 'PARTNERS' },
                  { id: 'contact', label: 'CONTACT' }
                ].map(link => {
                  const active = currentView === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavigate(link.id)}
                      className={`text-left py-2.5 px-3 rounded-sm transition-all cursor-pointer ${
                        active 
                          ? 'text-black dark:text-white bg-black/5 dark:bg-white/5 font-extrabold border-l-2 border-black dark:border-white' 
                          : 'hover:text-black dark:hover:text-white hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. MAIN WORKSPACE */}
      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full"
          >
            {currentView === 'home' && (
              <HomeView
                events={events}
                products={products}
                gallery={gallery}
                journal={journal}
                onNavigate={handleNavigate}
              />
            )}
            {currentView === 'experiences' && (
              <ExperiencesView
                events={events}
                selectedEventId={selectedEventId}
                onSelectEvent={setSelectedEventId}
                currentUser={currentUser}
                onPurchaseTickets={handlePurchaseTickets}
              />
            )}
            {currentView === 'gallery' && (
              <GalleryView
                gallery={gallery}
                selectedAlbumId={selectedAlbumId}
                onSelectAlbum={setSelectedAlbumId}
              />
            )}
            {currentView === 'membership' && (
              <MembershipView
                plans={MEMBERSHIP_PLANS}
                currentUser={currentUser}
                onUpdateUserRole={handleUpdateUserRole}
              />
            )}
            {currentView === 'store' && (
              <StoreView
                products={products}
                selectedProductId={selectedProductId}
                onSelectProduct={setSelectedProductId}
                onAddToCart={handleAddToCart}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
              />
            )}
            {currentView === 'journal' && (
              <JournalView
                journal={journal}
                selectedPostId={selectedPostId}
                onSelectPost={setSelectedPostId}
              />
            )}
            {currentView === 'about' && <AboutView />}
            {currentView === 'partners' && <PartnersView />}
            {currentView === 'contact' && <ContactView />}
            {currentView === 'account' && (
              <AccountView
                currentUser={currentUser}
                orders={orders}
                onNavigate={handleNavigate}
                onRefreshData={fetchData}
              />
            )}
            {currentView === 'checkout' && (
              <CheckoutView
                cartItems={cartItems}
                onUpdateCartQty={handleUpdateCartQty}
                onRemoveCartItem={handleRemoveCartItem}
                currentUser={currentUser}
                onClearCart={handleClearCart}
                onNavigate={handleNavigate}
                onOrderSuccess={handleOrderSuccess}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. STUNNING EDITORIAL FOOTER */}
      <footer className="bg-[#F9F8F6] dark:bg-[#0E0E0E] border-t border-black/5 dark:border-white/5 py-16 px-6 md:px-12 text-[#707070] dark:text-zinc-400 text-xs transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo, address */}
          <div className="space-y-4">
            <span className="text-xl font-bold tracking-tighter text-[#1A1A1A] dark:text-white block">THE RISE OF THE EAST</span>
            <p className="font-light leading-relaxed max-w-xs text-[#555555] dark:text-zinc-300">
              A physical coordinates luxury system curating sound architecture showcases and high-density street-avant garments.
            </p>
          </div>

          {/* Explore columns */}
          <div className="flex flex-col gap-3 font-mono">
            <span className="text-[#1A1A1A] dark:text-white text-[10px] tracking-wider block mb-2 uppercase font-semibold">REVEAL CORE INDEX</span>
            <button onClick={() => handleNavigate('experiences')} className="text-left hover:text-black dark:hover:text-white transition-colors text-xs font-medium">CHAPTER EVENTS</button>
            <button onClick={() => handleNavigate('store')} className="text-left hover:text-black dark:hover:text-white transition-colors text-xs font-medium">ATELIER STORES</button>
            <button onClick={() => handleNavigate('membership')} className="text-left hover:text-black dark:hover:text-white transition-colors text-xs font-medium">REGISTER PLANS</button>
          </div>

          {/* Legal columns */}
          <div className="flex flex-col gap-3 font-mono">
            <span className="text-[#1A1A1A] dark:text-white text-[10px] tracking-wider block mb-2 uppercase font-semibold">LITERARY COORDINATES</span>
            <button onClick={() => handleNavigate('journal')} className="text-left hover:text-black dark:hover:text-white transition-colors text-xs font-medium">THE RISE OF THE EAST ESSAYS</button>
            <button onClick={() => handleNavigate('about')} className="text-left hover:text-black dark:hover:text-white transition-colors text-xs font-medium">MANIFESTO PHILOSOPHY</button>
            <button onClick={() => handleNavigate('partners')} className="text-left hover:text-black dark:hover:text-white transition-colors text-xs font-medium">NETWORK PROVIDERS</button>
          </div>

          {/* Admin concierge */}
          <div className="space-y-4 font-mono">
            <div>
              <span className="text-[#1A1A1A] dark:text-white text-[10px] tracking-wider block mb-2 uppercase font-semibold">CONCIERGE COMMUNICATIONS</span>
              <p className="font-light leading-relaxed text-[#555555] dark:text-zinc-300">HEADQUARTERS:<br />8 SWIE, BIRCH ACRES, JOHANNESBURG</p>
              <span className="text-[#1a1a1a] dark:text-white block font-semibold mt-1">SUPPORT@ROTE.LUXURY</span>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1A1A1A] dark:text-white">Available for Q3 Projects</span>
            </div>
          </div>
        </div>

        {/* Signature & Disclaimer */}
        <div className="max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4 font-mono text-[10px]">
          <span>© 2026 THE RISE OF THE EAST WORLDWIDE LTD. ALL RIGHTS SECURED.</span>
          <span className="text-[#A0A0A0] dark:text-zinc-500">DESIGN INSPIRED BY SPM DIGITAL</span>
        </div>
      </footer>
    </div>
  );
}
