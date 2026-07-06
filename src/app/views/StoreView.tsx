/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ZoomIn, ArrowRight, X } from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface StoreViewProps {
  products: Product[];
  selectedProductId: string | null;
  onSelectProduct: (id: string | null) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
}

export default function StoreView({
  products,
  selectedProductId,
  onSelectProduct,
  onAddToCart,
  wishlist,
  onToggleWishlist
}: StoreViewProps) {
  const [activeCollection, setActiveCollection] = useState<string>('all');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [successAlert, setSuccessAlert] = useState<string | null>(null);

  const filteredProducts = products.filter(p => {
    if (activeCollection === 'all') return true;
    return p.collections.includes(activeCollection);
  });

  const selectedProduct = products.find(p => p.id === selectedProductId);

  // Auto select first variant when product changes
  React.useEffect(() => {
    if (selectedProduct && selectedProduct.variants.length > 0) {
      setSelectedVariantId(selectedProduct.variants[0].id);
      setQuantity(1);
    }
  }, [selectedProductId, selectedProduct]);

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    const variant = selectedProduct.variants.find(v => v.id === selectedVariantId);
    if (!variant) return;

    if (variant.stock < quantity) {
      alert('Insufficient inventory in stock for this selected variant.');
      return;
    }

    onAddToCart(selectedProduct, variant, quantity);
    setSuccessAlert(`ADDED ${quantity}x ${selectedProduct.name} (${variant.name}) TO CART.`);
    setTimeout(() => {
      setSuccessAlert(null);
    }, 4000);
  };

  return (
    <div id="store-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <AnimatePresence mode="wait">
        {!selectedProduct ? (
          /* PRODUCT LISTING VIEW */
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
              <span className="text-xs font-mono tracking-[0.3em] text-[#A0A0A0] mb-3 block uppercase font-bold">ATELIER RETAIL</span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6 text-black dark:text-white">THE RISE OF THE EAST ATELIER</h1>
              <p className="text-xs md:text-sm text-[#707070] dark:text-zinc-400 font-light leading-relaxed">
                Premium heavyweight garments, bespoke scent monolithic extractions, and archival book volumes. Crafted in limited quantities, designed for long-term permanence.
              </p>
            </div>

            {/* Collection Filters */}
            <div className="flex flex-wrap justify-center gap-4 border-b border-black/5 dark:border-white/5 mb-12">
              {[
                { label: 'ALL DEBUTS', value: 'all' },
                { label: 'NEW CAPSULES', value: 'new-releases' },
                { label: 'BEST SELLERS', value: 'best-sellers' },
                { label: 'EVENT MERCHANDISE', value: 'event-merchandise' }
              ].map(tab => (
                <button
                  key={tab.value}
                  onClick={() => setActiveCollection(tab.value)}
                  className={`px-6 py-4 text-xs font-mono tracking-widest uppercase transition-all relative font-bold cursor-pointer ${
                    activeCollection === tab.value ? 'text-black dark:text-white' : 'text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                  {activeCollection === tab.value && (
                    <motion.div layoutId="activeCollUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-black dark:bg-white" />
                  )}
                </button>
              ))}
            </div>

            {/* Success alert */}
            {successAlert && (
              <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400 text-xs font-mono uppercase tracking-widest text-center rounded-sm shadow-sm font-semibold">
                {successAlert}
              </div>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => {
                const isWished = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    id={`product-card-${product.id}`}
                    className="group flex flex-col bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 p-4 relative rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)] hover:border-black/15 dark:hover:border-white/15 transition-all duration-300"
                  >
                    {/* Wishlist toggle */}
                    <button
                      id={`wishlist-btn-${product.id}`}
                      onClick={() => onToggleWishlist(product.id)}
                      className="absolute top-6 right-6 z-20 p-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-full border border-black/5 dark:border-white/5 text-zinc-400 hover:text-rose-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <Heart size={14} fill={isWished ? '#f43f5e' : 'none'} className={isWished ? 'text-rose-500' : ''} />
                    </button>

                    {/* Image thumb */}
                    <div
                      onClick={() => onSelectProduct(product.id)}
                      className="relative aspect-3/4 overflow-hidden bg-[#F9F8F6] dark:bg-[#0E0E0E] mb-6 cursor-pointer border border-black/5 dark:border-white/5 rounded-sm shadow-sm"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="px-4 py-2 bg-white dark:bg-zinc-800 text-black dark:text-white text-[9px] font-mono tracking-widest uppercase flex items-center gap-1.5 rounded-sm shadow-md font-bold">
                          <ZoomIn size={10} /> DETAILS
                        </span>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div onClick={() => onSelectProduct(product.id)} className="cursor-pointer">
                        <span className="text-[9px] font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest block mb-1 font-bold">
                          {product.collections[0]}
                        </span>
                        <h3 className="text-xs font-mono text-black dark:text-white tracking-wider uppercase group-hover:opacity-75 transition-all leading-relaxed font-bold">
                          {product.name}
                        </h3>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t border-black/5 dark:border-white/5 mt-4">
                        <span className="text-xs font-mono text-black dark:text-white font-bold">R{product.price}</span>
                        <button
                          id={`quick-view-${product.id}`}
                          onClick={() => onSelectProduct(product.id)}
                          className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white uppercase tracking-widest flex items-center gap-1 font-bold cursor-pointer"
                        >
                          SELECT <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* PRODUCT DETAILED DETAIL SCREEN */
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >
            {/* Back Button */}
            <button
              id="back-to-store-btn"
              onClick={() => onSelectProduct(null)}
              className="flex items-center gap-2 text-xs font-mono text-[#707070] hover:text-black dark:hover:text-white transition-colors uppercase mb-12 font-bold"
            >
              <X size={16} /> CLOSE SPEC SHEET
            </button>

            {/* Success Alert inside Detail */}
            {successAlert && (
              <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400 text-xs font-mono uppercase tracking-widest text-center rounded-sm shadow-sm font-semibold">
                {successAlert}
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-6 md:p-12 rounded-sm">
              {/* Image Carousel/Display */}
              <div className="lg:col-span-7 space-y-4">
                <div className="aspect-3/4 overflow-hidden border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] rounded-sm shadow-sm">
                  <img
                    src={selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProduct.images.slice(1).map((img, i) => (
                      <div key={i} className="aspect-3/4 overflow-hidden border border-black/5 dark:border-white/5 bg-[#F9F8F6] dark:bg-[#0E0E0E] rounded-sm shadow-sm">
                        <img
                          src={img}
                          alt={`${selectedProduct.name} alt`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Purchase and Configuration Sidebar */}
              <div className="lg:col-span-5">
                <div className="border-b border-black/5 dark:border-white/5 pb-6 mb-6">
                  <span className="text-[10px] font-mono text-[#8c763f] uppercase tracking-widest block mb-2 font-bold font-bold">
                    {selectedProduct.collections.join(' / ')}
                  </span>
                  <h1 className="text-xl md:text-2xl font-bold text-black dark:text-white uppercase tracking-wider mb-3 leading-snug">
                    {selectedProduct.name}
                  </h1>
                  <span className="text-xl font-mono text-black dark:text-white block mt-2 font-bold">R{selectedProduct.price}</span>
                </div>

                {/* Short Specs */}
                <p className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Variants Selector */}
                {selectedProduct.variants.length > 0 && (
                  <div className="mb-6">
                    <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-widest block mb-3 font-bold font-bold">
                      CHOOSE ATELIER SPECIFICATION / SIZE
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedProduct.variants.map(variant => {
                        const isOut = variant.stock <= 0;
                        const isSelected = variant.id === selectedVariantId;
                        return (
                          <button
                            key={variant.id}
                            id={`variant-btn-${variant.id}`}
                            disabled={isOut}
                            onClick={() => setSelectedVariantId(variant.id)}
                            className={`p-3 border text-left flex flex-col justify-between transition-colors rounded-sm ${
                              isSelected
                                ? 'border-black dark:border-white bg-[#F9F8F6] dark:bg-[#0E0E0E] text-black dark:text-white font-bold shadow-sm'
                                : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#121212] text-[#707070] dark:text-zinc-400 hover:border-black/25 dark:hover:border-white/25'
                            } ${isOut ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                          >
                            <span className="text-xs font-mono">{variant.name}</span>
                            <span className="text-[9px] font-mono text-[#A0A0A0] dark:text-zinc-500 mt-1 uppercase font-bold">
                              {isOut ? 'SOLD OUT' : `${variant.stock} UNITS`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quantity Control */}
                <div className="mb-8 flex items-center justify-between border-t border-b border-black/5 dark:border-white/5 py-4">
                  <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase font-bold">QUANTITY</span>
                  <div className="flex items-center border border-black/10 dark:border-white/10 bg-[#F9F8F6] dark:bg-[#0E0E0E] rounded-sm shadow-sm">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="px-4 py-2 font-mono text-xs text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 font-mono text-xs text-black dark:text-white font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="px-4 py-2 font-mono text-xs text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add To Cart Trigger */}
                <button
                  id="add-to-cart-action-btn"
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors rounded-sm shadow-md cursor-pointer"
                >
                  ADD SPECIFICATION TO BAG
                </button>

                {/* Editorial Details Extra Accordion */}
                <div className="border-t border-black/5 dark:border-white/5 pt-8 mt-8 space-y-4">
                  <div>
                    <h4 className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest mb-1 font-bold">
                      CRAFTSMANSHIP SPEC SHEET
                    </h4>
                    <p className="text-[10px] text-[#555555] dark:text-zinc-300 font-light leading-relaxed">
                      {selectedProduct.detailedDescription || 'Engineered with custom fabrics sourced across high-end weavers, utilizing flatlock seamless seams and high-density branding.'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest mb-1 font-bold">
                      SHIPPING & CARRIER RECORDS
                    </h4>
                    <p className="text-[10px] text-[#555555] dark:text-zinc-300 font-light leading-relaxed">
                      Dispatched internationally via premium climate-neutral cargo. Secure double-box protective sleeve.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
