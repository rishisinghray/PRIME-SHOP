import React from 'react';
import { motion } from 'motion/react';

export const DealCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-4 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col h-full relative overflow-hidden">
      {/* Shimmer Effect */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/50 dark:via-gray-800/50 to-transparent z-10 pointer-events-none"
      />
      
      <div className="relative aspect-square rounded-2xl bg-gray-100 dark:bg-[#252525] mb-4 overflow-hidden" />
      
      <div className="space-y-3 flex-1">
        <div className="h-4 bg-gray-100 dark:bg-[#252525] rounded-full w-3/4" />
        <div className="h-4 bg-gray-100 dark:bg-[#252525] rounded-full w-1/2" />
        
        <div className="flex items-center gap-2 pt-2">
          <div className="h-6 bg-gray-100 dark:bg-[#252525] rounded-full w-20" />
          <div className="h-4 bg-gray-100 dark:bg-[#252525] rounded-full w-12" />
        </div>
      </div>
      
      <div className="mt-4 h-12 bg-gray-100 dark:bg-[#252525] rounded-2xl w-full" />
    </div>
  );
};

export const CategorySkeleton: React.FC = () => {
  return (
    <div className="h-10 w-24 bg-gray-100 dark:bg-[#1E1E1E] rounded-full shrink-0 animate-pulse" />
  );
};
