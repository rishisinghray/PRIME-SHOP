import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Header, LiveTicker } from '../components/Header';
import { DealCard, SkeletonDealCard } from '../components/DealCard';
import { BottomNav, Footer } from '../components/Footer';
import { useDeals } from '../lib/DealsContext';
import { motion } from 'motion/react';
import { ArrowLeft, Sparkles, ShoppingBag, ExternalLink, PlusCircle } from 'lucide-react';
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

import { StoreLogo } from '../components/StoreLogo';

export const StoreDetailPage: React.FC = () => {
  const { storeName } = useParams<{ storeName: string }>();
  const { deals, loading, refreshDeals } = useDeals();
  
  const filteredDeals = useMemo(() => {
    return deals.filter(d => d.store.toLowerCase() === storeName?.toLowerCase());
  }, [deals, storeName]);

  const storeLogo = filteredDeals[0]?.storeLogo;

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        <Header />
        <LiveTicker />

        <main className="flex-1 container mx-auto px-4 py-8">
          <Link 
            to="/stores" 
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Stores
          </Link>

          <div className="bg-white dark:bg-[#1E1E1E] p-8 md:p-12 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-xl shadow-primary/5 mb-12 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <StoreLogo name={storeName as string} logo={storeLogo} size="lg" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="bg-primary/10 text-primary text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Official Store</span>
                <span className="bg-green-500/10 text-green-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Verified Merchant</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">{storeName}</h1>
              <p className="text-gray-500 dark:text-gray-400 max-w-xl">
                Discover the best handpicked deals and offers from {storeName}. Updated every hour.
              </p>
              <div className="pt-4">
                <a 
                  href={`https://www.${storeName?.toLowerCase()}.com`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
                >
                  Visit Official Store
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-[#252525] p-6 rounded-3xl border border-gray-100 dark:border-gray-800 text-center min-w-[160px]">
              <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Total Deals</p>
              <h3 className="text-3xl font-black text-primary">{filteredDeals.length}</h3>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-primary" />
                Latest from {storeName}
              </h2>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {[...Array(5)].map((_, i) => <SkeletonDealCard key={i} />)}
              </div>
            ) : filteredDeals.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24 bg-white dark:bg-[#1E1E1E] rounded-[40px] border border-dashed border-gray-200 dark:border-gray-800"
              >
                <div className="w-20 h-20 bg-gray-50 dark:bg-[#252525] rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                  <PlusCircle className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">No deals found from this store</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8 max-w-xs mx-auto">We couldn't find any deals for this store right now. Try refreshing or check back later.</p>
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
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6"
              >
                {filteredDeals.map((deal) => (
                  <motion.div key={deal.id} variants={item}>
                    <DealCard deal={deal} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
        <BottomNav />
      </div>
    </PageTransition>
  );
};
