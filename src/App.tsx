import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { Header, LiveTicker } from './components/Header';
import { BottomNav, Footer } from './components/Footer';
import { TopProgressBar } from './components/AdminComponents';
import { Filter, Sparkles, PlusCircle, Loader2, RefreshCw, MessageCircle, Send, ChevronRight, AlertCircle } from 'lucide-react';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { SavedDealsProvider } from './lib/SavedDealsContext';
import { DealsProvider, useDeals } from './lib/DealsContext';
import { ThemeProvider, useTheme } from './lib/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleOAuthProvider } from '@react-oauth/google';

// Lazy load pages for better initial load performance
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const AllDealsPage = lazy(() => import('./pages/AllDeals').then(m => ({ default: m.AllDealsPage })));
const CategoryDetailPage = lazy(() => import('./pages/CategoryDetail').then(m => ({ default: m.CategoryDetailPage })));
const StoreDetailPage = lazy(() => import('./pages/StoreDetail').then(m => ({ default: m.StoreDetailPage })));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage').then(m => ({ default: m.CategoriesPage })));
const StoresPage = lazy(() => import('./pages/StoresPage').then(m => ({ default: m.StoresPage })));
const MorePage = lazy(() => import('./pages/MorePage').then(m => ({ default: m.MorePage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));

// Static pages
const StaticPages = import('./pages/StaticPages');
const AboutPage = lazy(() => StaticPages.then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => StaticPages.then(m => ({ default: m.ContactPage })));
const PrivacyPage = lazy(() => StaticPages.then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => StaticPages.then(m => ({ default: m.TermsPage })));
const AffiliateDisclosurePage = lazy(() => StaticPages.then(m => ({ default: m.AffiliateDisclosurePage })));

// Components that are needed immediately
import { HeroSlider } from './components/HeroSlider';
import { CategoryPills } from './components/CategoryPills';
import { DealCard } from './components/DealCard';
import { SkeletonDealCard } from './components/SkeletonDealCard';
import { PageTransition } from './components/PageTransition';

const SplashScreen = ({ message = "Loading latest offers..." }: { message?: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white dark:bg-[#121212]"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.4,
        ease: "easeOut"
      }}
      className="flex flex-col items-center mb-10"
    >
      <motion.img 
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        src="https://i.ibb.co/bg0kPdsv/59339-removebg-preview.png" 
        alt="PRIME STORE" 
        className="w-24 h-24 mb-6 object-contain"
        referrerPolicy="no-referrer"
      />
      <div className="flex items-center gap-2">
        <span className="text-primary font-black text-5xl tracking-tighter">PRIME</span>
        <span className="text-gray-900 dark:text-white font-black text-5xl tracking-tighter">STORE</span>
      </div>
    </motion.div>
    <div className="w-64 h-1.5 bg-gray-100 dark:bg-[#1E1E1E] rounded-full overflow-hidden relative">
      <motion.div 
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ 
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 bg-primary w-1/2 rounded-full shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]"
      />
    </div>
    <p className="mt-6 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] animate-pulse">
      {message}
    </p>
  </motion.div>
);

const PageLoader = () => (
  <div className="fixed inset-0 z-[50] flex flex-col items-center justify-center bg-white/50 dark:bg-[#121212]/50 backdrop-blur-sm">
    <div className="relative">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
      </div>
    </div>
    <p className="mt-4 text-[10px] font-black text-primary uppercase tracking-widest">Loading Content...</p>
  </div>
);

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { 
    y: 0, 
    opacity: 1,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 100
    }
  }
};

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) {
  const { user, loading } = useAuth();
  const { isAdmin } = useDeals();
  const location = useLocation();

  if (loading) {
    return <SplashScreen message="Verifying access..." />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

import { StoreLogo } from './components/StoreLogo';

function HomePage() {
  const { deals, loading, refreshDeals, stores } = useDeals();

  const displayStores = stores.length > 0 ? stores : [
    { name: 'Amazon', logo: 'https://logo.clearbit.com/amazon.in' },
    { name: 'Flipkart', logo: 'https://logo.clearbit.com/flipkart.com' },
    { name: 'Myntra', logo: 'https://logo.clearbit.com/myntra.com' },
    { name: 'Ajio', logo: 'https://logo.clearbit.com/ajio.com' },
    { name: 'Croma', logo: 'https://logo.clearbit.com/croma.com' },
    { name: 'Reliance', logo: 'https://logo.clearbit.com/reliancedigital.in' },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col transition-colors duration-300 relative">
        <Header />
        <LiveTicker />
        
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 md:space-y-20">
          {/* Hero Section */}
          <HeroSlider />

          {/* Categories */}
          <section className="relative">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-primary rounded-full" />
                <h2 className="text-xl md:text-3xl font-black text-gray-900 dark:text-white tracking-tight">Explore Categories</h2>
              </div>
              <Link to="/categories" className="text-xs md:text-sm font-bold text-primary hover:underline flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <CategoryPills />
          </section>

          {/* Featured Stores */}
          <section className="bg-white dark:bg-[#1E1E1E] rounded-[40px] p-6 md:p-12 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="text-center mb-12 relative z-10">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">Shop by Store</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Find the best deals from your favorite retailers</p>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-10 relative z-10">
              {displayStores.map((store) => (
                <Link 
                  key={store.name} 
                  to={`/store/${encodeURIComponent(store.name)}`}
                  className="flex flex-col items-center gap-4 group/store"
                >
                  <motion.div 
                    whileHover={{ y: -5, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group-hover/store:shadow-2xl group-hover/store:shadow-primary/10 transition-all duration-300"
                  >
                    <StoreLogo 
                      name={store.name} 
                      logo={store.logo} 
                      className="filter grayscale group-hover/store:grayscale-0 transition-all duration-500"
                    />
                  </motion.div>
                  <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest group-hover/store:text-primary transition-colors">{store.name}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Deals Section */}
          <section>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-red-500/10 rounded-[22px] flex items-center justify-center text-red-500 shadow-inner">
                  <RefreshCw className="w-7 h-7 animate-spin-slow" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white tracking-tight">Latest Loot Deals</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">Updated just a few seconds ago</p>
                  </div>
                </div>
              </div>
              <Link to="/deals" className="hidden md:flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-3 rounded-2xl text-sm font-bold hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-xl shadow-gray-900/10 active:scale-95">
                Explore All Deals
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                {[...Array(10)].map((_, i) => (
                  <SkeletonDealCard key={i} />
                ))}
              </div>
            ) : deals.length === 0 ? (
              <div className="text-center py-24 bg-white dark:bg-[#1E1E1E] rounded-[48px] border border-dashed border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="w-24 h-24 bg-gray-50 dark:bg-[#252525] rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
                  <PlusCircle className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">No Deals Found</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mt-3 mb-10">Check back later for the hottest deals or try refreshing the feed!</p>
                <button 
                  onClick={refreshDeals}
                  className="bg-primary text-white px-12 py-4 rounded-2xl font-black shadow-2xl shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
                >
                  Refresh Feed
                </button>
              </div>
            ) : (
              <motion.div 
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6"
              >
                {deals.slice(0, 10).map((deal) => (
                  <motion.div 
                    key={deal.id} 
                    variants={item}
                    style={{ willChange: "transform, opacity" }}
                  >
                    <DealCard deal={deal} />
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Load More */}
            {!loading && deals.length > 0 && (
              <div className="mt-20 text-center">
                <Link to="/deals" className="inline-flex items-center gap-4 bg-white dark:bg-[#1E1E1E] border-2 border-gray-100 dark:border-gray-800 px-14 py-5 rounded-[32px] font-black text-gray-900 dark:text-white hover:border-primary hover:text-primary transition-all shadow-2xl shadow-primary/5 group active:scale-95">
                  View All Loot Deals
                  <Filter className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                </Link>
              </div>
            )}
          </section>

          {/* Join Community Section */}
          <section className="relative overflow-hidden rounded-[48px] bg-gray-900 dark:bg-primary p-8 md:p-16 text-center text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/30">
                <Sparkles className="w-4 h-4" />
                Community First
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">Never Miss a Loot Deal Again!</h2>
              <p className="text-white/80 text-lg">Join 50,000+ smart shoppers and get instant alerts on Telegram & WhatsApp.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a 
                  href="https://t.me/PrimeAffiliateHub" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#0088cc] text-white px-10 py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-[#0077b5] transition-all shadow-xl shadow-black/20"
                >
                  <Send className="w-5 h-5" />
                  Join Telegram
                </a>
                <a 
                  href="https://whatsapp.com/channel/0029Vb7dCWCHrDZdffosDM44" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-white text-gray-900 px-10 py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-gray-100 transition-all shadow-xl shadow-black/20"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  Join WhatsApp
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <BottomNav />
      </div>
    </PageTransition>
  );
}

function AppRoutes() {
  const location = useLocation();
  const { loading: dealsLoading, appSettings, users } = useDeals();
  const { user, loading: authLoading } = useAuth();

  const isAppLoading = dealsLoading || authLoading;
  const currentUserData = users.find(u => u.id === user?.uid);
  const isBlocked = currentUserData?.blocked === true;

  const getAnimationVariants = () => {
    switch (appSettings.appAnimation) {
      case 'smooth':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 }
        };
      case 'bouncy':
        return {
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } },
          exit: { opacity: 0, scale: 0.8 }
        };
      case 'minimal':
        return {
          initial: { opacity: 1 },
          animate: { opacity: 1 },
          exit: { opacity: 1 }
        };
      default:
        return {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -20 }
        };
    }
  };

  const variants = getAnimationVariants();

  useEffect(() => {
    if (appSettings.adsenseClientId) {
      const script = document.createElement('script');
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${appSettings.adsenseClientId}`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
      return () => {
        document.head.removeChild(script);
      };
    }
  }, [appSettings.adsenseClientId]);

  if (isBlocked) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md space-y-6"
        >
          <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500">
            <AlertCircle className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">Account Blocked</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Your account has been blacklisted due to a violation of our terms of service. 
            If you believe this is a mistake, please contact support.
          </p>
          <div className="pt-6">
            <span className="text-[10px] font-black px-4 py-2 rounded-lg bg-red-500/10 text-red-500 border border-red-500/20 uppercase tracking-widest">
              BLACKLISTED USER
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {isAppLoading && <SplashScreen />}
      </AnimatePresence>
      
      <AnimatePresence mode="wait">
        {!isAppLoading && (
          <motion.div 
            key={user ? 'authenticated' : 'unauthenticated'}
            {...variants}
            transition={{ duration: 0.3 }}
            className="min-h-screen"
          >
            <Suspense fallback={<PageLoader />}>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={location.pathname}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 1 }}
                  className="flex-1 flex flex-col"
                >
                  <Routes location={location}>
                    {user ? (
                      <>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/deals" element={<AllDealsPage />} />
                        <Route path="/categories" element={<CategoriesPage />} />
                        <Route path="/stores" element={<StoresPage />} />
                        <Route path="/more" element={<MorePage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/category/:categoryName" element={<CategoryDetailPage />} />
                        <Route path="/store/:storeName" element={<StoreDetailPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/privacy" element={<PrivacyPage />} />
                        <Route path="/terms" element={<TermsPage />} />
                        <Route path="/affiliate-disclosure" element={<AffiliateDisclosurePage />} />
                        <Route 
                          path="/admin" 
                          element={
                            <ProtectedRoute adminOnly>
                              <AdminDashboard />
                            </ProtectedRoute>
                          } 
                        />
                        <Route path="/login" element={<Navigate to="/" replace />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </>
                    ) : (
                      <>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="*" element={<Navigate to="/login" replace />} />
                      </>
                    )}
                  </Routes>
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "677891932982-j5aqitdq2r7b6hr3pr9ir7bqi6si0pu9.apps.googleusercontent.com";

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <SavedDealsProvider>
              <DealsProvider>
                <TopProgressBar />
                <AppRoutes />
              </DealsProvider>
            </SavedDealsProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}
