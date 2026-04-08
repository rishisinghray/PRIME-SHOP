import React, { useState, useMemo } from 'react';
import { Header, LiveTicker } from '../components/Header';
import { BottomNav, Footer } from '../components/Footer';
import { DealCard, SkeletonDealCard } from '../components/DealCard';
import { useDeals } from '../lib/DealsContext';
import { CATEGORIES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Search, SlidersHorizontal, X, Sparkles, PlusCircle } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export const AllDealsPage: React.FC = () => {
  const { deals, loading, refreshDeals } = useDeals();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'latest' | 'price-low' | 'price-high' | 'discount'>('latest');

  const filteredDeals = useMemo(() => {
    let result = deals.filter(d => 
      (searchQuery === '' || d.title.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedCategory === null || d.category === selectedCategory)
    );

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.currentPrice - b.currentPrice); break;
      case 'price-high': result.sort((a, b) => b.currentPrice - a.currentPrice); break;
      case 'discount': result.sort((a, b) => (b.discount || 0) - (a.discount || 0)); break;
      default: result.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());
    }

    return result;
  }, [deals, searchQuery, selectedCategory, sortBy]);

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        <Header />
        <LiveTicker />

        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                All Deals
                <Sparkles className="w-8 h-8 text-primary" />
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Browse our entire collection of handpicked offers.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search deals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white dark:bg-[#1E1E1E] border border-gray-100 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-primary transition-all shadow-sm text-sm dark:text-white"
                />
              </div>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white dark:bg-[#1E1E1E] border border-gray-100 dark:border-gray-800 px-4 py-3 rounded-2xl text-sm font-bold text-gray-600 dark:text-gray-300 focus:ring-2 focus:ring-primary outline-none shadow-sm cursor-pointer"
              >
                <option value="latest">Latest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 space-y-6 shrink-0">
              <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-primary" />
                    Categories
                  </h3>
                  {selectedCategory && (
                    <button 
                      onClick={() => setSelectedCategory(null)}
                      className="text-[10px] font-bold text-primary hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name === selectedCategory ? null : cat.name)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-medium transition-all ${
                        selectedCategory === cat.name 
                          ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#252525]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{cat.emoji}</span>
                        {cat.name}
                      </span>
                      {selectedCategory === cat.name && <X className="w-3 h-3" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-3xl border border-primary/10">
                <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-2">Pro Tip</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Save your favorite deals to your profile to track price drops and get notified!
                </p>
              </div>
            </aside>

            {/* Deals Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(8)].map((_, i) => <SkeletonDealCard key={i} />)}
                </div>
              ) : filteredDeals.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-20 bg-white dark:bg-[#1E1E1E] rounded-[40px] border border-dashed border-gray-200 dark:border-gray-800"
                >
                  <div className="w-20 h-20 bg-gray-50 dark:bg-[#252525] rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                    <PlusCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">No matching deals</h3>
                  <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8 max-w-xs mx-auto">Try adjusting your filters or search query.</p>
                  <button 
                    onClick={refreshDeals}
                    className="bg-primary text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                  >
                    Refresh Deals
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {filteredDeals.map((deal) => (
                    <motion.div key={deal.id} variants={item}>
                      <DealCard deal={deal} />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </main>

        <Footer />
        <BottomNav />
      </div>
    </PageTransition>
  );
};
