import React from 'react';
import { Header, LiveTicker } from '../components/Header';
import { BottomNav, Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, ArrowRight, ExternalLink } from 'lucide-react';
import { useDeals } from '../lib/DealsContext';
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

import { StoreLogo } from '../components/StoreLogo';

export const StoresPage: React.FC = () => {
  const { deals } = useDeals();
  
  // Extract unique stores from deals
  const stores = Array.from(new Set(deals.map(d => d.store))).map(storeName => {
    const deal = deals.find(d => d.store === storeName);
    return {
      name: storeName,
      logo: deal?.storeLogo,
      count: deals.filter(d => d.store === storeName).length
    };
  });

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        <Header />
        <LiveTicker />

        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="mb-12 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Partner Stores</h1>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl">
              Browse deals from India's most trusted e-commerce platforms. We bring you the best offers from across the web.
            </p>
          </div>

          {stores.length === 0 ? (
            <div className="text-center py-24 bg-white dark:bg-[#1E1E1E] rounded-[40px] border border-dashed border-gray-200 dark:border-gray-800">
              <div className="w-20 h-20 bg-gray-50 dark:bg-[#252525] rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">No stores found</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Check back later or browse other sections.</p>
            </div>
          ) : (
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {stores.map((store) => (
                <Link key={store.name} to={`/store/${encodeURIComponent(store.name as string)}`}>
                  <motion.div 
                    variants={item}
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white dark:bg-[#1E1E1E] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group relative overflow-hidden flex items-center gap-6"
                  >
                    <StoreLogo name={store.name as string} logo={store.logo} />
                    <div className="flex-1">
                      <h3 className="text-xl font-black text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                        {store.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {store.count} active deals
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-[#252525] rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}
        </main>

        <Footer />
        <BottomNav />
      </div>
    </PageTransition>
  );
};
