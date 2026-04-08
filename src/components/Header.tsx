import React, { useState, useEffect } from 'react';
import { Search, Heart, Sun, Moon, Menu, X, ChevronRight, Send, MessageCircle, User as UserIcon, LogOut, Settings, Bookmark, ShieldCheck, Home, Zap, Grid, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../lib/AuthContext';
import { useDeals } from '../lib/DealsContext';
import { useTheme } from '../lib/ThemeContext';
import { SavedDealsOverlay } from './SavedDealsOverlay';
import { ProfileOverlay } from './ProfileOverlay';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSavedDealsOpen, setIsSavedDealsOpen] = useState(false);
  const [isProfileOverlayOpen, setIsProfileOverlayOpen] = useState(false);
  const { user, logout } = useAuth();
  const { isAdmin, searchQuery, setSearchQuery, searchResults } = useDeals();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Deals', path: '/deals' },
    { name: 'Categories', path: '/categories' },
    { name: 'Stores', path: '/stores' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-[#121212]/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
      <SavedDealsOverlay 
        isOpen={isSavedDealsOpen} 
        onClose={() => setIsSavedDealsOpen(false)} 
      />
      <ProfileOverlay 
        isOpen={isProfileOverlayOpen} 
        onClose={() => setIsProfileOverlayOpen(false)} 
      />
      
      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[100] bg-white dark:bg-[#121212] p-6 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  autoFocus
                  type="text"
                  placeholder="Search for loot deals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-[#1E1E1E] border border-gray-100 dark:border-gray-800 focus:ring-2 focus:ring-primary outline-none font-bold"
                />
              </div>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-4 bg-gray-50 dark:bg-[#1E1E1E] rounded-2xl text-gray-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto mt-8 custom-scrollbar">
              {searchQuery.trim() ? (
                <div className="space-y-6">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Search Results ({searchResults.length})</h3>
                  {searchResults.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {searchResults.map(deal => (
                        <Link 
                          key={deal.id} 
                          to={`/deals`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-[#1E1E1E] rounded-2xl hover:bg-gray-100 dark:hover:bg-[#252525] transition-all group"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800">
                            <img src={deal.image} className="w-full h-full object-cover" alt="" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{deal.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs font-black text-primary">₹{deal.currentPrice}</span>
                              <span className="text-[10px] text-gray-400 line-through">₹{deal.originalPrice}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-300" />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 font-medium">No deals found for "{searchQuery}"</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Recent Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {['iPhone 15', 'boAt Headphones', 'Laptops', 'Shoes'].map(tag => (
                      <button 
                        key={tag} 
                        onClick={() => setSearchQuery(tag)}
                        className="px-4 py-2 bg-gray-50 dark:bg-[#1E1E1E] rounded-full text-xs font-bold text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-800 hover:bg-primary hover:text-white transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden p-2 bg-gray-50 dark:bg-[#1E1E1E] rounded-xl text-gray-700 dark:text-gray-300 active:scale-90 transition-transform"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link to="/">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center cursor-pointer"
            >
              <img 
                src="https://i.ibb.co/bg0kPdsv/59339-removebg-preview.png" 
                alt="PRIME STORE" 
                className="w-8 h-8 md:w-10 md:h-10 mr-2 md:mr-3 object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col leading-none">
                <span className="text-primary font-black text-lg md:text-2xl tracking-tighter">PRIME</span>
                <span className="text-gray-900 dark:text-white font-black text-lg md:text-2xl tracking-tighter">STORE</span>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10 text-[14px] font-bold text-gray-600 dark:text-gray-400">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`hover:text-primary transition-all relative py-1 group ${location.pathname === link.path ? 'text-primary' : ''}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin">
              <motion.span 
                whileHover={{ y: -2 }}
                className="text-primary font-black flex items-center gap-1.5 bg-primary/5 px-3 py-1.5 rounded-xl border border-primary/10"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin
              </motion.span>
            </Link>
          )}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-1 md:gap-3">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2.5 md:p-3 text-gray-500 dark:text-gray-400 hover:text-primary transition-colors bg-gray-50 dark:bg-[#1E1E1E] md:bg-transparent rounded-xl md:rounded-full"
          >
            <Search className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button 
            onClick={toggleTheme}
            className="hidden md:flex p-3 text-gray-500 dark:text-gray-400 hover:text-primary transition-colors bg-gray-50 dark:bg-[#1E1E1E] md:bg-transparent rounded-full"
          >
            {theme === 'dark' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
          </button>
          <button 
            onClick={() => setIsSavedDealsOpen(true)}
            className="p-2.5 md:p-3 text-gray-500 dark:text-gray-400 hover:text-primary transition-colors bg-gray-50 dark:bg-[#1E1E1E] md:bg-transparent rounded-xl md:rounded-full"
          >
            <Heart className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* User Profile Desktop */}
          <div className="relative ml-2">
            {user ? (
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1 pl-1 pr-3 rounded-full hover:bg-gray-100 dark:hover:bg-[#1E1E1E] transition-all border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#121212]"
              >
                <img 
                  src={user.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} 
                  alt="Avatar" 
                  className="w-8 h-8 md:w-9 md:h-9 rounded-full shadow-sm"
                />
                <span className="hidden md:block text-[13px] font-bold text-gray-700 dark:text-gray-300 max-w-[100px] truncate">
                  {user.displayName?.split(' ')[0]}
                </span>
              </button>
            ) : (
              <Link 
                to="/login"
                className="hidden md:flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-2xl font-black text-[14px] shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
              >
                <UserIcon className="w-4 h-4" />
                Login
              </Link>
            )}

            {/* Profile Dropdown */}
            <AnimatePresence>
              {isProfileOpen && user && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 py-2 z-20 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-800 mb-1">
                      <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.displayName}</p>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                    </div>
                    <Link 
                      to="/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252525] transition-colors"
                    >
                      <UserIcon className="w-4 h-4" />
                      My Profile
                    </Link>
                    <button 
                      onClick={() => {
                        setIsSavedDealsOpen(true);
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252525] transition-colors"
                    >
                      <Bookmark className="w-4 h-4" />
                      Saved Deals
                    </button>
                    <button 
                      onClick={() => {
                        console.log('Settings clicked');
                        navigate('/profile');
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252525] transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                    <div className="border-t border-gray-50 dark:border-gray-800 mt-1 pt-1">
                      <button 
                        onClick={() => {
                          logout();
                          setIsProfileOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[300px] bg-white dark:bg-[#121212] z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-[#1E1E1E]/50">
                <div className="flex items-center">
                  <img 
                    src="https://i.ibb.co/bg0kPdsv/59339-removebg-preview.png" 
                    alt="PRIME STORE" 
                    className="w-8 h-8 mr-2 object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col leading-none">
                    <span className="text-primary font-black text-lg tracking-tighter">PRIME</span>
                    <span className="text-gray-900 dark:text-white font-black text-lg tracking-tighter">STORE</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 bg-white dark:bg-[#121212] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4 space-y-1 no-scrollbar">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    to={link.path} 
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-[#1E1E1E] text-gray-700 dark:text-gray-200 font-bold transition-all ${location.pathname === link.path ? 'bg-primary/10 text-primary border border-primary/10' : 'border border-transparent'}`}
                  >
                    <span className="flex items-center gap-3">
                      {link.name === 'Home' && <Home className="w-4 h-4" />}
                      {link.name === 'All Deals' && <Zap className="w-4 h-4" />}
                      {link.name === 'Categories' && <Grid className="w-4 h-4" />}
                      {link.name === 'Stores' && <ShoppingBag className="w-4 h-4" />}
                      {link.name}
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${location.pathname === link.path ? 'translate-x-1' : 'text-gray-300'}`} />
                  </Link>
                ))}
                
                <div className="my-4 border-t border-gray-100 dark:border-gray-800 mx-2"></div>
                
                <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Your Account</p>
                
                {isAdmin && (
                  <Link 
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between p-4 rounded-2xl bg-primary/5 text-primary font-black transition-all border border-primary/10 mb-2"
                  >
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-4 h-4" />
                      Admin Dashboard
                    </div>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
                
                {user && (
                  <button 
                    onClick={() => {
                      setIsProfileOverlayOpen(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-[#1E1E1E] text-gray-700 dark:text-gray-200 font-bold transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <UserIcon className="w-4 h-4 text-gray-400" />
                      My Profile
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                )}
                <button 
                  onClick={() => {
                    setIsSavedDealsOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-[#1E1E1E] text-gray-700 dark:text-gray-200 font-bold transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="w-4 h-4 text-gray-400" />
                    Saved Deals
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>

                <div className="pt-6 pb-2 px-4">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Join Community</p>
                  <div className="grid grid-cols-2 gap-3">
                    <a 
                      href="https://t.me/PrimeAffiliateHub" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#0088cc]/5 text-[#0088cc] font-bold text-xs border border-[#0088cc]/10 hover:bg-[#0088cc]/10 transition-all"
                    >
                      <div className="w-10 h-10 bg-[#0088cc] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#0088cc]/20">
                        <Send className="w-5 h-5" />
                      </div>
                      Telegram
                    </a>
                    <a 
                      href="https://whatsapp.com/channel/0029Vb7dCWCHrDZdffosDM44" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#25D366]/5 text-[#25D366] font-bold text-xs border border-[#25D366]/10 hover:bg-[#25D366]/10 transition-all"
                    >
                      <div className="w-10 h-10 bg-[#25D366] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#25D366]/20">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </nav>
              <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#1E1E1E]/50">
                {user ? (
                  <div className="space-y-4">
                    <Link 
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-4 p-3 bg-white dark:bg-[#121212] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/30 transition-all"
                    >
                      <img 
                        src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'User')}&background=FF6200&color=fff`} 
                        alt="Avatar" 
                        className="w-12 h-12 rounded-full border-2 border-primary/20 p-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-black text-gray-900 dark:text-white truncate">{user.displayName}</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">View Profile</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </Link>
                    <button 
                      onClick={logout}
                      className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-500 py-4 rounded-2xl font-black text-sm hover:bg-red-500 hover:text-white transition-all active:scale-95"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout Account
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
                  >
                    <UserIcon className="w-5 h-5" />
                    Login / Sign Up
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export const LiveTicker: React.FC = () => {
  const tickerItems = [
    { icon: "🔥", text: "boAt Rockerz 450 at ₹1299" },
    { icon: "⚡", text: "Redmi Note 13 just ₹14,999" },
    { icon: "💥", text: "Air Fryer 60% off ₹2399" },
    { icon: "🎁", text: "Free Gift on orders above ₹999" },
    { icon: "💳", text: "10% Instant Discount on HDFC Cards" },
  ];

  return (
    <div className="bg-white dark:bg-[#121212] border-b border-gray-100 dark:border-gray-800 py-2 overflow-hidden whitespace-nowrap relative transition-colors duration-300">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          duration: 20, 
          ease: 'linear' 
        }}
        whileHover={{ animationPlayState: 'paused' }}
        className="inline-flex items-center"
      >
        {/* Duplicate items for seamless loop */}
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <span key={i} className="mx-8 text-[12px] font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
            <motion.span 
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            ></motion.span>
            <span className="flex items-center gap-1">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

