import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bookmark, Trash2, ExternalLink } from 'lucide-react';
import { useSavedDeals } from '../lib/SavedDealsContext';
import { Deal } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SavedDealsOverlay: React.FC<Props> = ({ isOpen, onClose }) => {
  const { savedDeals, toggleSaveDeal } = useSavedDeals();
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-gray-50 dark:bg-[#0A0A0A] z-[110] shadow-2xl flex flex-col"
          >
            <div className="p-6 bg-white dark:bg-[#121212] border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Saved Deals</h2>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">{savedDeals.length} items saved</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-[#1E1E1E] rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {savedDeals.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-60">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-[#1E1E1E] rounded-full flex items-center justify-center">
                    <Bookmark className="w-10 h-10 text-gray-300 dark:text-gray-600" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-black text-gray-900 dark:text-white">Your list is empty</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto font-medium">Tap the heart icon on any deal to save it for later.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-2">Your Collection</p>
                  {savedDeals.map((deal) => (
                    <motion.div 
                      layout
                      key={deal.id}
                      className="bg-white dark:bg-[#121212] p-4 rounded-[32px] border border-gray-100 dark:border-gray-800 flex gap-4 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                    >
                      <div className="w-20 h-20 bg-gray-50 dark:bg-white rounded-2xl p-2 flex-shrink-0 border border-gray-100 dark:border-gray-800">
                        <img 
                          src={deal.image} 
                          alt={deal.title} 
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                        <div>
                          <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1 mb-1 group-hover:text-primary transition-colors">{deal.title}</h4>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-gray-900 dark:text-white">₹{deal.currentPrice.toLocaleString()}</span>
                            <span className="text-[10px] text-gray-400 dark:text-gray-500 line-through font-medium">₹{deal.originalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <a 
                            href={deal.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-bold text-primary flex items-center gap-1 hover:underline transition-all"
                          >
                            View Deal <ExternalLink className="w-3 h-3" />
                          </a>
                          <button 
                            onClick={() => toggleSaveDeal(deal)}
                            className="p-2 text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-8 bg-white dark:bg-[#121212] border-t border-gray-100 dark:border-gray-800">
              <button 
                onClick={onClose}
                className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-4 rounded-[24px] font-black text-sm hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-xl shadow-gray-900/10 active:scale-[0.98]"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
