/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Key, BadgePercent, Flame } from 'lucide-react';
import { MembershipPlan, User } from '../types';

interface MembershipViewProps {
  plans: MembershipPlan[];
  currentUser: User | null;
  onUpdateUserRole: (role: 'guest' | 'member' | 'admin', membershipType?: 'monthly' | 'annual' | 'none') => void;
}

export default function MembershipView({ plans, currentUser, onUpdateUserRole }: MembershipViewProps) {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubscribe = (planId: string) => {
    const isAnnual = planId === 'plan-annual';
    const roleType = isAnnual ? 'admin' : 'member'; // Admin gets full capabilities, including Keystone CMS!
    const membershipType = isAnnual ? 'annual' : 'monthly';
    
    onUpdateUserRole(roleType, membershipType);
    setSuccessMessage(`CONGRATULATIONS. YOU ARE NOW REGISTERED UNDER THE ${isAnnual ? 'THE RISE OF THE EAST PRIVÉ (ANNUAL)' : 'THE RISE OF THE EAST ESSENTIAL (MONTHLY)'} TIER.`);
    
    setTimeout(() => {
      setSuccessMessage(null);
    }, 5000);
  };

  const handleCancelSubscription = () => {
    onUpdateUserRole('guest', 'none');
    setSuccessMessage('YOUR MEMBERSHIP PROFILE HAS BEEN RESTORED TO GUEST STATUS.');
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  return (
    <div id="membership-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-3 block uppercase font-bold">THE REGISTER TIER</span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6 text-black dark:text-white">THE RISE OF THE EAST MEMBERSHIP</h1>
          <p className="text-xs md:text-sm text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
            The THE RISE OF THE EAST membership registry is designed to lock in priority event reservations, establish direct channels to customized garments, and build a cohesive community of sound & architectural pursuers.
          </p>
        </div>

        {/* Dynamic Success Alert */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400 text-xs font-mono uppercase tracking-widest text-center rounded-sm shadow-sm font-semibold"
          >
            {successMessage}
          </motion.div>
        )}

        {/* User Dashboard Mini-Widget */}
        <div className="mb-20 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-8 rounded-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className="text-[10px] font-mono text-[#A0A0A0] uppercase block mb-1 font-bold">NETWORK REGISTER STATE</span>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <h3 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">
                  {currentUser?.name || 'GUEST EXPLORER'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 border border-black/10 dark:border-white/10 text-[#707070] dark:text-zinc-300 bg-[#F9F8F6] dark:bg-[#0E0E0E] uppercase font-bold rounded-sm">
                  {currentUser?.role || 'GUEST'}
                </span>
              </div>
              <p className="text-xs text-[#555555] dark:text-zinc-300 font-light mt-2 max-w-xl">
                {currentUser?.role === 'guest'
                  ? 'Currently logged in as a guest. Review plans below to secure priority event ticketing and 10% merchandise discounts.'
                  : `Active ${currentUser?.membershipType} member registered under ${currentUser?.email}. Enjoy priority ticketing, discounts, and custom CMS administrative triggers.`}
              </p>
            </div>

            {currentUser?.role !== 'guest' && (
              <button
                id="cancel-sub-btn"
                onClick={handleCancelSubscription}
                className="px-6 py-2 border border-black/15 dark:border-white/15 text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white hover:border-black/40 dark:hover:border-white/40 text-[10px] font-mono tracking-widest uppercase transition-colors rounded-sm bg-white dark:bg-[#121212] font-bold cursor-pointer"
              >
                RESTORE GUEST STATUS
              </button>
            )}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto mb-24">
          {plans.map(plan => {
            const isAnnual = plan.interval === 'year';
            const isActive = (plan.interval === 'month' && currentUser?.membershipType === 'monthly') || (plan.interval === 'year' && currentUser?.membershipType === 'annual');

            return (
              <div
                key={plan.id}
                id={`membership-plan-${plan.id}`}
                className={`relative bg-white dark:bg-[#121212] p-8 md:p-12 border flex flex-col justify-between transition-all duration-500 rounded-sm ${
                  isActive 
                    ? 'border-black dark:border-white shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(255,255,255,0.05)]' 
                    : 'border-black/5 dark:border-white/5 hover:border-black/15 dark:hover:border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]'
                }`}
              >
                {isAnnual && (
                  <div className="absolute -top-3 left-6 bg-black dark:bg-white text-white dark:text-black text-[8px] font-mono px-3 py-1 uppercase tracking-widest font-bold rounded-sm shadow-sm">
                    RECOMMENDED VALUE
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-baseline mb-6 border-b border-black/5 dark:border-white/5 pb-6">
                    <div>
                      <h3 className="text-lg font-mono text-black dark:text-white tracking-widest uppercase mb-1 font-bold">{plan.name}</h3>
                      <p className="text-[10px] text-[#A0A0A0] dark:text-zinc-400 uppercase font-mono font-semibold">
                        {isAnnual ? 'COMPLETE CHRONICLE COVERAGE' : 'ESSENTIAL CHRONICLE ENTRY'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-black dark:text-white block font-mono leading-none">{plan.price}</span>
                      <span className="text-[9px] font-mono text-[#707070] dark:text-zinc-500 uppercase font-semibold">/ {plan.interval}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-12">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={14} className="text-black/80 dark:text-white/80 mt-0.5 shrink-0" />
                        <span className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  id={`subscribe-btn-${plan.id}`}
                  onClick={() => handleSubscribe(plan.id)}
                  className={`w-full py-4 text-xs font-mono tracking-widest uppercase transition-colors font-bold rounded-sm cursor-pointer ${
                    isActive
                      ? 'bg-[#F9F8F6] dark:bg-[#0E0E0E] text-[#707070] dark:text-zinc-400 border border-black/10 dark:border-white/10 cursor-default'
                      : isAnnual
                        ? 'bg-black dark:bg-white text-white dark:text-black hover:bg-black/90 dark:hover:bg-zinc-200'
                        : 'bg-white dark:bg-[#121212] border border-black/15 dark:border-white/15 text-black dark:text-white hover:bg-[#F9F8F6] dark:hover:bg-[#0E0E0E]'
                  }`}
                >
                  {isActive ? 'CURRENT ACTIVE PLAN' : isAnnual ? 'UPGRADE TO PRIVÉ' : 'SELECT ESSENTIAL ENTRY'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Benefits Detail Grid */}
        <div className="border-t border-black/5 dark:border-white/5 pt-20">
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-2 uppercase block font-bold">THE PRIVÉ ADVANTAGE</span>
            <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white uppercase tracking-wider">EXCLUSIVE AMENITIES</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#121212] p-6 border border-black/5 dark:border-white/5 shadow-md rounded-sm hover:border-black/15 dark:hover:border-white/15 transition-all duration-300">
              <Key className="text-black/80 dark:text-white/80 mb-4" size={24} />
              <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider mb-2 font-bold font-bold">PRIORITY TICKETING LOCK</h4>
              <p className="text-[11px] text-[#555555] dark:text-zinc-300 font-light leading-relaxed">
                Receive private sms/email ticketing channels 48 hours prior to public releases. Secure reservations before capacities are closed out.
              </p>
            </div>
            <div className="bg-white dark:bg-[#121212] p-6 border border-black/5 dark:border-white/5 shadow-md rounded-sm hover:border-black/15 dark:hover:border-white/15 transition-all duration-300">
              <BadgePercent className="text-black/80 dark:text-white/80 mb-4" size={24} />
              <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider mb-2 font-bold font-bold">ATELIER CAPSULE DISCOUNTS</h4>
              <p className="text-[11px] text-[#555555] dark:text-zinc-300 font-light leading-relaxed">
                Active registration auto-injects a 10% premium discount token directly into your shopping cart checkout flows.
              </p>
            </div>
            <div className="bg-white dark:bg-[#121212] p-6 border border-black/5 dark:border-white/5 shadow-md rounded-sm hover:border-black/15 dark:hover:border-white/15 transition-all duration-300">
              <Flame className="text-black/80 dark:text-white/80 mb-4" size={24} />
              <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider mb-2 font-bold font-bold">VIP RESERVED BACKSTAGE</h4>
              <p className="text-[11px] text-[#555555] dark:text-zinc-300 font-light leading-relaxed">
                Annual Privé registries include access codes to upper mezzanine balconies, private lounges, and customized sensory spaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
