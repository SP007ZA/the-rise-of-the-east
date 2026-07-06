/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, Building, Globe } from 'lucide-react';

export function AboutView() {
  return (
    <div id="about-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-4 block uppercase font-semibold">THE CORE PHILOSOPHY</span>
        <h1 className="text-5xl md:text-7xl font-light uppercase tracking-tight mb-16 text-black dark:text-white">THE THE RISE OF THE EAST MANIFESTO</h1>
        
        <div className="space-y-12 text-left font-light leading-relaxed text-sm md:text-base text-[#444444] dark:text-zinc-300">
          <p>
            THE RISE OF THE EAST represents a refusal of transience. We build physical, visual, and acoustic coordinates designed to elicit absolute presence. Our showcases do not serve as distractions; they serve as structural consolidations of sound and architectural truth.
          </p>
          <p>
            Born from the intersection of monolithic architectural brutalism and high-fidelity melodic techno acoustics, THE RISE OF THE EAST curates complete sensory spaces. By sealing phone cameras upon entrance, establishing strict monochromatic color schemes, and limiting capacity tiers, we preserve the purity of shared sonic experiences.
          </p>
          <div className="border border-black/5 dark:border-white/5 p-8 bg-white dark:bg-[#121212] shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-sm grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div>
              <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider mb-3 font-bold">01. ARCHITECTURAL TRUTH</h3>
              <p className="text-xs text-[#707070] dark:text-zinc-400 leading-relaxed">
                Materials must speak for themselves. We seek raw concrete, hard iron beams, and underground chambers that interact naturally with low frequencies.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider mb-3 font-bold">02. SEPARATED PRESENCE</h3>
              <p className="text-xs text-[#707070] dark:text-zinc-400 leading-relaxed">
                We remove digital replication. Cellular lenses are physically sealed to establish absolute connection with the material and sonic present.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartnersView() {
  const partners = [
    { name: 'K-PROJECT CONCRETE', role: 'Structural Engineering', desc: 'Pre-cast monolithic spatial constructors.' },
    { name: 'L-ACOUSTICS ARCHITECTURE', role: 'Sound Curation Systems', desc: 'Ultra-high fidelity acoustic resonators.' },
    { name: 'OKAYAMA TEXTILE MILLS', role: 'Garment Manufacture', desc: 'Custom heavyweight weavers and organic cotton dyers.' },
    { name: 'ANIMA COLLECTIVE STUDIO', role: 'Spatial Optical Projections', desc: 'Laser geometry and responsive concrete projection systems.' }
  ];

  return (
    <div id="partners-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-4 block uppercase font-semibold">COLLABORATIVE COORDINATES</span>
          <h1 className="text-4xl md:text-5xl font-light uppercase tracking-tight mb-6 text-black dark:text-white">THE RISE OF THE EAST PARTNERS</h1>
          <p className="text-xs text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
            We operate in concert with elite structural engineers, acoustic pioneers, and high-density weavers who share our devotion to material truth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {partners.map((partner, idx) => (
            <div key={idx} className="p-8 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-sm hover:border-[#1A1A1A]/25 dark:hover:border-white/25 transition-all">
              <Building className="text-black/80 dark:text-white/80 mb-4" size={24} />
              <span className="text-[10px] font-mono text-[#A0A0A0] uppercase block mb-1 font-semibold">{partner.role}</span>
              <h3 className="text-lg font-mono text-black dark:text-white uppercase tracking-wider mb-2 font-medium">{partner.name}</h3>
              <p className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed">{partner.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactView() {
  return (
    <div id="contact-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-4 block uppercase font-semibold">THE CONCIERGE CHANNELS</span>
          <h1 className="text-4xl md:text-5xl font-light uppercase tracking-tight mb-6 text-black dark:text-white">REACH THE RISE OF THE EAST</h1>
          <p className="text-xs text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
            For registry questions, booking requests, or wholesale Atelier orders, contact our administrative concierge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-sm p-8 space-y-6">
            <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest border-b border-black/5 dark:border-white/5 pb-3 font-bold">DIRECT CHANNELS</h3>
            
            <div className="flex items-start gap-4">
              <Mail className="text-black/80 dark:text-white/80 mt-1" size={16} />
              <div>
                <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">EMAIL OUTLET</span>
                <span className="text-xs font-mono text-black dark:text-white font-medium">CONCIERGE@THE RISE OF THE EAST.LUXURY</span>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <Phone className="text-black/80 dark:text-white/80 mt-1" size={16} />
              <div>
                <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">TELEPHONE REGISTRY</span>
                <span className="text-xs font-mono text-black dark:text-white font-medium">+27 (0) 20 7946 0192</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-black/80 dark:text-white/80 mt-1" size={16} />
              <div>
                <span className="text-[10px] font-mono text-[#A0A0A0] block font-semibold">HEADQUARTERS</span>
                <span className="text-xs text-[#444444] dark:text-zinc-300 font-light">8 SWIE, BIRCH ACRES, JOHANNESBURG</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-sm p-8">
            <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest border-b border-black/5 dark:border-white/5 pb-3 mb-6 font-bold">TRANSMIT AN INQUIRY</h3>
            
            <form onSubmit={(e) => { e.preventDefault(); alert('Inquiry recorded. Concierge will reply within 24 hours.'); }} className="space-y-6">
              <div>
                <label className="text-[9px] font-mono text-[#A0A0A0] uppercase block mb-1 font-semibold">YOUR IDENTIFICATION NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MARCUS VANE"
                  className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/20 dark:focus:border-white/20"
                />
              </div>
              <div>
                <label className="text-[9px] font-mono text-[#A0A0A0] uppercase block mb-1 font-semibold">YOUR EMAIL OUTLET</label>
                <input
                  type="email"
                  required
                  placeholder="ADDRESS@DOMAIN.COM"
                  className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/20 dark:focus:border-white/20"
                />
              </div>
              <div>
                <label className="text-[9px] font-mono text-[#A0A0A0] uppercase block mb-1 font-semibold">INQUIRY SPECS</label>
                <textarea
                  rows={4}
                  required
                  placeholder="PROVIDE TRANSACTION DETAILS OR SPECIFIC REQUESTS HERE..."
                  className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 text-xs font-sans font-light text-black dark:text-white focus:outline-none focus:border-black/20 dark:focus:border-white/20"
                />
              </div>
              <button type="submit" className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase tracking-widest font-bold hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors">
                TRANSMIT MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
