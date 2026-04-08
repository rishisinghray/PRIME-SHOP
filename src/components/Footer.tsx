import React from 'react';
import { Home, Grid, Zap, Heart, MoreHorizontal, Clock, LayoutGrid, ShoppingBag, Send, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, NavLink } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const navItems = [
    { icon: <Home className="w-5 h-5" />, label: 'Home', path: '/' },
    { icon: <LayoutGrid className="w-5 h-5" />, label: 'Category', path: '/categories' },
    { icon: <ShoppingBag className="w-5 h-5" />, label: 'Store', path: '/stores' },
    { icon: <MoreHorizontal className="w-5 h-5" />, label: 'More', path: '/more' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 px-4 py-3 z-50 flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.08)] transition-colors duration-300">
      {navItems.map((item) => (
        <NavLink 
          key={item.path}
          to={item.path}
          className={({ isActive }) => 
            `flex-1 flex flex-col items-center gap-1 transition-all duration-300 ${
              isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'
            }`
          }
        >
          {({ isActive }) => (
            <motion.div 
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center gap-1 relative"
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-2 -inset-x-4 h-1 bg-primary rounded-full"
                    transition={{ type: "spring", bounce: 0.5, duration: 0.6 }}
                  />
                )}
              </AnimatePresence>
              <motion.div
                animate={isActive ? { y: -2, scale: 1.1 } : { y: 0, scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="relative z-10"
              >
                {item.icon}
              </motion.div>
              <span className={`text-[10px] tracking-tight relative z-10 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </motion.div>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121212] text-gray-400 pt-16 pb-24 md:pb-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center">
              <img 
                src="https://i.ibb.co/bg0kPdsv/59339-removebg-preview.png" 
                alt="PRIME STORE" 
                className="w-10 h-10 mr-3 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-primary font-extrabold text-2xl">PRIME</span>
              <span className="text-white font-extrabold text-2xl ml-2">STORE</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Your best friend for finding the hottest deals and offers from top Indian e-commerce stores. Save money on every purchase!
            </p>
            <div className="flex gap-4 pt-2">
              <motion.a 
                href="https://t.me/PrimeAffiliateHub" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#0088cc] hover:text-white transition-all group"
              >
                <Send className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="https://whatsapp.com/channel/0029Vb7dCWCHrDZdffosDM44" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all group"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Top Stores</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/store/Amazon" className="hover:text-primary transition-colors">Amazon</Link></li>
              <li><Link to="/store/Flipkart" className="hover:text-primary transition-colors">Flipkart</Link></li>
              <li><Link to="/store/Myntra" className="hover:text-primary transition-colors">Myntra</Link></li>
              <li><Link to="/store/Ajio" className="hover:text-primary transition-colors">Ajio</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Categories</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/category/Electronics" className="hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/category/Fashion" className="hover:text-primary transition-colors">Fashion</Link></li>
              <li><Link to="/category/Mobiles" className="hover:text-primary transition-colors">Mobiles</Link></li>
              <li><Link to="/category/Beauty" className="hover:text-primary transition-colors">Beauty</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/deals" className="hover:text-primary transition-colors">All Deals</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/affiliate-disclosure" className="hover:text-primary transition-colors">Affiliate Disclosure</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-xs">
          <p>© 2026 PRIME STORE. All rights reserved. | Affiliate Disclosure: We may earn commissions from qualifying purchases.</p>
        </div>
      </div>
    </footer>
  );
};

