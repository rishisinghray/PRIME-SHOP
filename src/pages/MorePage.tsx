import React from 'react';
import { Header, LiveTicker } from '../components/Header';
import { BottomNav, Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { 
  MoreHorizontal, 
  Info, 
  Mail, 
  Shield, 
  FileText, 
  AlertTriangle, 
  ChevronRight, 
  Send, 
  MessageCircle, 
  Settings, 
  User, 
  Bookmark, 
  Sparkles,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Moon,
  Sun
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { useDeals } from '../lib/DealsContext';
import { useTheme } from '../lib/ThemeContext';
import { PageTransition } from '../components/PageTransition';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { x: -20, opacity: 0 },
  show: { x: 0, opacity: 1 }
};

export const MorePage: React.FC = () => {
  const { user, logout } = useAuth();
  const { isAdmin } = useDeals();
  const { theme, toggleTheme } = useTheme();

  const menuItems = [
    { icon: <Info className="w-5 h-5" />, label: 'About Us', path: '/about', color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { icon: <Mail className="w-5 h-5" />, label: 'Contact Us', path: '/contact', color: 'text-green-500', bg: 'bg-green-500/10' },
    { icon: <Shield className="w-5 h-5" />, label: 'Privacy Policy', path: '/privacy', color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { icon: <FileText className="w-5 h-5" />, label: 'Terms & Conditions', path: '/terms', color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { icon: <AlertTriangle className="w-5 h-5" />, label: 'Affiliate Disclosure', path: '/affiliate-disclosure', color: 'text-red-500', bg: 'bg-red-500/10' },
  ];

  const socialItems = [
    { icon: <Send className="w-5 h-5" />, label: 'Join Telegram', path: 'https://t.me/PrimeAffiliateHub', color: 'text-[#0088cc]', bg: 'bg-[#0088cc]/10' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Join WhatsApp', path: 'https://whatsapp.com/channel/0029Vb7dCWCHrDZdffosDM44', color: 'text-[#25D366]', bg: 'bg-[#25D366]/10' },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        <Header />
        <LiveTicker />

        <main className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-gray-900 dark:text-white">More</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Settings, support, and community links.</p>
          </div>

          {/* User Profile Section */}
          <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-sm mb-8">
            {user ? (
              <div className="flex items-center gap-4">
                <img 
                  src={user.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} 
                  alt="Avatar" 
                  className="w-16 h-16 rounded-2xl border-2 border-primary/20 shadow-lg"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white">{user.displayName}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-[200px]">{user.email}</p>
                </div>
                <button 
                  onClick={logout}
                  className="p-3 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 dark:bg-[#252525] rounded-2xl flex items-center justify-center text-gray-300">
                    <User className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white">Guest User</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Sign in to save deals and get alerts.</p>
                  </div>
                </div>
                <Link 
                  to="/login"
                  className="bg-primary text-white px-6 py-2.5 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Login
                </Link>
              </div>
            )}
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            {/* Theme Toggle */}
            <motion.div variants={item} className="space-y-3">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Appearance</h4>
              <div className="space-y-3">
                <button 
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between p-4 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/20 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl transition-colors ${theme === 'dark' ? 'bg-blue-500/10 text-blue-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                      {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </div>
                    <span className="font-bold text-gray-700 dark:text-gray-200">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                  </div>
                  <div className="w-12 h-6 bg-gray-100 dark:bg-[#252525] rounded-full relative p-1 transition-colors group-hover:bg-primary/20">
                    <motion.div 
                      animate={{ x: theme === 'dark' ? 24 : 0 }}
                      className="w-4 h-4 bg-white dark:bg-primary rounded-full shadow-sm"
                    />
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Admin Dashboard */}
            {isAdmin && (
              <motion.div variants={item} className="space-y-3">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Administration</h4>
                <Link to="/admin">
                  <div className="w-full flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10 shadow-sm hover:bg-primary/10 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-primary/10 text-primary rounded-xl">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-primary">Admin Dashboard</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Main Menu */}
            <motion.div variants={item} className="space-y-3">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Information</h4>
              <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                {menuItems.map((menu, idx) => (
                  <Link 
                    key={menu.label} 
                    to={menu.path}
                    className={`flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-[#252525] transition-colors ${idx !== menuItems.length - 1 ? 'border-b border-gray-50 dark:border-gray-800' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-xl ${menu.bg} ${menu.color}`}>
                        {menu.icon}
                      </div>
                      <span className="font-bold text-gray-700 dark:text-gray-200">{menu.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={item} className="space-y-3">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Community</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialItems.map((social) => (
                  <a 
                    key={social.label} 
                    href={social.path} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/20 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-xl ${social.bg} ${social.color}`}>
                        {social.icon}
                      </div>
                      <span className="font-bold text-gray-700 dark:text-gray-200">{social.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </motion.div>

            <div className="text-center pt-8 pb-12">
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">PRIME STORE v2.0.0</p>
              <p className="text-[10px] text-gray-400 mt-1">Made with ❤️ for Indian Shoppers</p>
            </div>
          </motion.div>
        </main>

        <Footer />
        <BottomNav />
      </div>
    </PageTransition>
  );
};
