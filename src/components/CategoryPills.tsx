import React from 'react';
import { CATEGORIES } from '../constants';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const item = {
  hidden: { scale: 0.8, opacity: 0 },
  show: { scale: 1, opacity: 1 }
};

export const CategoryPills: React.FC = () => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2">
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="flex gap-8 px-4 min-w-max"
      >
        {CATEGORIES.map((cat) => (
          <Link key={cat.id} to={`/category/${encodeURIComponent(cat.name)}`}>
            <motion.button 
              variants={item}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-[24px] bg-white dark:bg-[#1E1E1E] border border-gray-100 dark:border-gray-800 shadow-sm flex items-center justify-center text-2xl md:text-3xl group-hover:border-primary/50 group-hover:shadow-xl group-hover:shadow-primary/10 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">{cat.emoji}</span>
              </div>
              <span className="text-[10px] md:text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </motion.button>
          </Link>
        ))}
      </motion.div>
    </div>
  );
};

