import React, { useState } from 'react';
import { Heart, Share2, ExternalLink, Clock, Zap, ShoppingBag, Sparkles, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Deal } from '../types';
import { useSavedDeals } from '../lib/SavedDealsContext';
import { useAuth } from '../lib/AuthContext';
import { useDeals } from '../lib/DealsContext';
import { Link, useNavigate } from 'react-router-dom';

interface DealCardProps {
  deal: Deal;
}

import { StoreLogo } from './StoreLogo';

export const DealCard = React.memo(({ deal }: DealCardProps) => {
  const { savedDeals, toggleSaveDeal } = useSavedDeals();
  const { user } = useAuth();
  const { trackClick, trackSavings } = useDeals();
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [showHeartPop, setShowHeartPop] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isSaved = savedDeals.some(d => d.id === deal.id);

  const handleDealClick = () => {
    trackClick(deal.id);
    const savings = deal.originalPrice - deal.currentPrice;
    if (savings > 0) {
      trackSavings(savings);
    }
  };

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    toggleSaveDeal(deal);
    if (!isSaved) {
      setShowHeartPop(true);
      setTimeout(() => setShowHeartPop(false), 1000);
    }
  };

  const discountValue = deal.discount || Math.round(((deal.originalPrice - deal.currentPrice) / deal.originalPrice) * 100);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group bg-white dark:bg-[#1E1E1E] rounded-[32px] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full relative"
    >
      {/* Subtle Glow Effect on Hover */}
      <div className={`absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

      {/* Badge Overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {deal.isHot && (
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-red-500/20 uppercase tracking-wider"
          >
            <Zap className="w-3 h-3 fill-current" />
            Hot Deal
          </motion.div>
        )}
        {discountValue >= 50 && (
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-primary/20 uppercase tracking-wider"
          >
            <Sparkles className="w-3 h-3" />
            Super Saver
          </motion.div>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-white dark:bg-white p-6">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-100 dark:bg-[#252525] animate-pulse" />
        )}
        <motion.img 
          animate={{ 
            scale: isHovered ? 1.08 : 1,
            opacity: imageLoaded ? 1 : 0
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={deal.image} 
          alt={deal.title}
          onLoad={() => setImageLoaded(true)}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
          <button 
            onClick={handleToggleSave}
            className={`p-3.5 rounded-2xl shadow-xl backdrop-blur-md transition-all relative active:scale-90 ${
              isSaved 
                ? 'bg-primary text-white' 
                : 'bg-white/90 dark:bg-black/50 text-gray-600 dark:text-gray-300 hover:text-primary'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            <AnimatePresence>
              {showHeartPop && (
                <motion.div
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <Heart className="w-5 h-5 fill-primary text-primary" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          <button className="p-3.5 bg-white/90 dark:bg-black/50 backdrop-blur-md text-gray-600 dark:text-gray-300 rounded-2xl shadow-xl hover:text-primary transition-all active:scale-90">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3">
          <Link 
            to={`/store/${encodeURIComponent(deal.store)}`}
            className="flex items-center gap-2 group/store"
          >
            <StoreLogo name={deal.store} logo={deal.storeLogo} size="sm" />
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest group-hover/store:text-primary transition-colors">
              {deal.store}
            </span>
          </Link>
          <div className="flex items-center gap-1 text-[10px] font-medium text-gray-400 dark:text-gray-500">
            <Clock className="w-3 h-3" />
            {deal.expiresAt ? (
              <span className="text-orange-500 font-bold">
                Exp: {new Date(deal.expiresAt).toLocaleDateString()}
              </span>
            ) : (
              deal.timestamp || 'Just now'
            )}
          </div>
        </div>

        <h3 className="font-bold text-gray-900 dark:text-white line-clamp-2 mb-3 group-hover:text-primary transition-colors leading-tight text-[15px]">
          {deal.title}
        </h3>

        <div className="mt-auto">
          <div className="flex items-end gap-3 mb-4">
            <div>
              <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none mb-1.5">Current Price</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">₹{deal.currentPrice.toLocaleString()}</span>
                <span className="text-sm font-medium text-gray-400 dark:text-gray-500 line-through">₹{deal.originalPrice.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg mb-1 shadow-lg shadow-green-500/20">
              {discountValue}% OFF
            </div>
          </div>

          <a 
            href={deal.affiliateUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={handleDealClick}
            className="w-full bg-gray-900 dark:bg-white dark:text-gray-900 text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-xl shadow-gray-900/10 hover:shadow-primary/30 active:scale-[0.98]"
          >
            Get Deal
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
});

export const SkeletonDealCard: React.FC = () => (
  <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm animate-pulse">
    <div className="aspect-square bg-gray-100 dark:bg-[#252525]" />
    <div className="p-5 space-y-4">
      <div className="flex justify-between">
        <div className="w-20 h-4 bg-gray-100 dark:bg-[#252525] rounded" />
        <div className="w-12 h-4 bg-gray-100 dark:bg-[#252525] rounded" />
      </div>
      <div className="space-y-2">
        <div className="w-full h-4 bg-gray-100 dark:bg-[#252525] rounded" />
        <div className="w-2/3 h-4 bg-gray-100 dark:bg-[#252525] rounded" />
      </div>
      <div className="flex items-end gap-3">
        <div className="w-24 h-8 bg-gray-100 dark:bg-[#252525] rounded" />
        <div className="w-12 h-6 bg-gray-100 dark:bg-[#252525] rounded" />
      </div>
      <div className="w-full h-12 bg-gray-100 dark:bg-[#252525] rounded-2xl" />
    </div>
  </div>
);
