import React from 'react';
import { Header, LiveTicker } from '../components/Header';
import { CategoryPills } from '../components/CategoryPills';
import { BottomNav, Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { LayoutGrid, Sparkles, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { scale: 0.9, opacity: 0 },
  show: { scale: 1, opacity: 1 }
};

export const CategoriesPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        <Header />
        <LiveTicker />

        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="mb-12 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Categories</h1>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl">
              Explore deals across all your favorite niches. From high-end electronics to the latest fashion trends.
            </p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6"
          >
            {CATEGORIES.map((cat) => (
              <Link key={cat.id} to={`/category/${encodeURIComponent(cat.name)}`}>
                <motion.div 
                  variants={item}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white dark:bg-[#1E1E1E] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all text-center group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                  <div className="w-20 h-20 bg-gray-50 dark:bg-[#252525] rounded-[30px] flex items-center justify-center text-4xl mx-auto mb-4 shadow-inner group-hover:bg-primary/10 transition-colors">
                    {cat.emoji}
                  </div>
                  <h3 className="font-black text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                    {cat.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-center gap-1 text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                    <Sparkles className="w-3 h-3" />
                    View Deals
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </main>

        <Footer />
        <BottomNav />
      </div>
    </PageTransition>
  );
};
