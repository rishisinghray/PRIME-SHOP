import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface StatCounterProps {
  value: number | string;
  duration?: number;
}

export const StatCounter: React.FC<StatCounterProps> = ({ value, duration = 2 }) => {
  const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.]/g, '')) : value;
  const suffix = typeof value === 'string' ? value.replace(/[0-9.]/g, '') : '';
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (suffix === '%') return latest.toFixed(1);
    if (numericValue > 1000) return (latest / 1000).toFixed(1);
    return Math.round(latest);
  });

  useEffect(() => {
    const animation = animate(count, numericValue, { duration, ease: "easeOut" });
    return animation.stop;
  }, [numericValue, duration, count]);

  return (
    <motion.span>
      <motion.span>{rounded}</motion.span>
      {numericValue > 1000 && suffix !== '%' && 'k'}
      {suffix === '%' && '%'}
    </motion.span>
  );
};

export const StatSkeleton = () => (
  <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
    <div className="w-12 h-12 bg-gray-100 dark:bg-[#252525] rounded-2xl mb-4 animate-pulse" />
    <div className="w-24 h-3 bg-gray-100 dark:bg-[#252525] rounded mb-2 animate-pulse" />
    <div className="w-16 h-8 bg-gray-100 dark:bg-[#252525] rounded animate-pulse" />
  </div>
);

export const RecentDealsSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-[#252525] rounded-2xl animate-pulse">
        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="w-3/4 h-3 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="w-1/2 h-2 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      </div>
    ))}
  </div>
);

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export const SuccessToast: React.FC<ToastProps> = ({ message, isVisible, onClose }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-green-500/20 min-w-[300px]"
      >
        <CheckCircle2 className="w-6 h-6" />
        <span className="font-bold flex-1">{message}</span>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    )}
  </AnimatePresence>
);

export const TopProgressBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setIsVisible(false), 800);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed top-0 left-0 h-1 bg-primary z-[9999] shadow-[0_0_10px_rgba(255,107,0,0.5)]"
        />
      )}
    </AnimatePresence>
  );
};
