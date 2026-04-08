import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Calendar, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileOverlay: React.FC<Props> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  
  if (!user) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-gray-50 dark:bg-[#0A0A0A] z-[110] shadow-2xl flex flex-col"
          >
            <div className="p-6 bg-white dark:bg-[#121212] border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">My Profile</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-[#1E1E1E] rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Profile Header */}
              <div className="bg-white dark:bg-[#121212] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-primary/10 to-transparent" />
                <div className="relative mb-6">
                  <img 
                    src={user.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} 
                    alt="Avatar" 
                    className="w-28 h-28 rounded-full border-4 border-white dark:border-[#1E1E1E] shadow-2xl relative z-10"
                  />
                  <div className="absolute bottom-1 right-1 w-7 h-7 bg-green-500 border-4 border-white dark:border-[#1E1E1E] rounded-full z-20 shadow-lg"></div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{user.displayName}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{user.email}</p>
                <div className="mt-6 inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-primary/20">
                  <Shield className="w-3.5 h-3.5" />
                  Verified Member
                </div>
              </div>

              {/* Account Details */}
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-4">Account Details</p>
                <div className="bg-white dark:bg-[#121212] rounded-[32px] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
                  <div className="flex items-center gap-4 p-5 border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-[#1E1E1E] transition-colors">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-0.5">Full Name</p>
                      <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{user.displayName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-5 border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-[#1E1E1E] transition-colors">
                    <div className="w-12 h-12 bg-purple-50 dark:bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-0.5">Email Address</p>
                      <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-5 hover:bg-gray-50 dark:hover:bg-[#1E1E1E] transition-colors">
                    <div className="w-12 h-12 bg-orange-50 dark:bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-0.5">Member Since</p>
                      <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                        {user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : 'April 2026'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="pt-4">
                <button 
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="w-full flex items-center justify-center gap-3 p-5 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-[24px] font-bold hover:bg-red-100 dark:hover:bg-red-500/20 transition-all border border-red-100 dark:border-red-500/20 active:scale-[0.98]"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out from Account
                </button>
              </div>
            </div>

            <div className="p-8 bg-white dark:bg-[#121212] border-t border-gray-100 dark:border-gray-800">
              <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 font-medium leading-relaxed">
                Your data is managed securely via Google OAuth. <br />
                <a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a> | <a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
