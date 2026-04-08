import React, { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User as UserIcon, Mail, ShieldCheck, LogOut, Camera, 
  Settings, Bell, CreditCard, Heart, ChevronRight, 
  CheckCircle2, AlertCircle, Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'info' | 'settings'>('info');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto">
            <UserIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h1 className="text-xl font-bold">Please log in to view your profile</h1>
          <button 
            onClick={() => navigate('/login')}
            className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        {/* Header Section */}
        <div className="relative bg-white dark:bg-[#1E1E1E] rounded-[40px] p-8 md:p-12 border border-gray-100 dark:border-gray-800 shadow-xl shadow-black/5 overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <UserIcon className="w-64 h-64 text-primary" />
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="relative group">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-[40px] overflow-hidden border-4 border-white dark:border-[#121212] shadow-2xl">
                <img 
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'User')}&background=FF6200&color=fff`} 
                  alt={user.displayName || 'User'} 
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-2 right-2 p-3 bg-primary text-white rounded-2xl shadow-lg hover:scale-110 active:scale-95 transition-all">
                <Camera className="w-5 h-5" />
              </button>
            </div>
            
            <div className="text-center md:text-left space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                  {user.displayName || 'PRIME User'}
                </h1>
                {user.emailVerified && (
                  <ShieldCheck className="w-6 h-6 text-blue-500" />
                )}
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                {user.email}
              </p>
              <div className="flex items-center justify-center md:justify-start gap-2 pt-2">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">
                  Elite Member
                </span>
                <span className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest rounded-full">
                  Status: Active
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar Menu */}
          <div className="space-y-4">
            <ProfileMenuItem 
              icon={UserIcon} 
              label="Personal Info" 
              active={activeView === 'info'} 
              onClick={() => setActiveView('info')} 
            />
            <ProfileMenuItem 
              icon={Heart} 
              label="Saved Deals" 
              onClick={() => navigate('/deals')} 
            />
            <ProfileMenuItem 
              icon={Bell} 
              label="Notifications" 
              badge="2"
            />
            <ProfileMenuItem 
              icon={CreditCard} 
              label="Payment Methods" 
            />
            <ProfileMenuItem 
              icon={Settings} 
              label="Settings" 
              active={activeView === 'settings'}
              onClick={() => setActiveView('settings')}
            />
            <div className="pt-4">
              <button 
                onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center gap-3 px-6 py-4 text-red-500 font-bold hover:bg-red-500/5 rounded-2xl transition-all"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="md:col-span-2 space-y-6">
            {activeView === 'info' ? (
              <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="text-xl font-black mb-8">Account Details</h3>
                <div className="space-y-6">
                  <DetailField label="Full Name" value={user.displayName || 'Not set'} />
                  <DetailField label="Email Address" value={user.email || 'Not set'} />
                  <DetailField label="Member Since" value="April 2026" />
                  <DetailField label="Account ID" value={user.uid.substring(0, 12) + '...'} />
                </div>
                
                <div className="pt-8 border-t border-gray-100 dark:border-gray-800 mt-8">
                  <button 
                    className="w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white py-4 rounded-2xl font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
                <h3 className="text-xl font-black">App Settings</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                        <Bell className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Push Notifications</p>
                        <p className="text-[10px] text-gray-500">Get notified about loot deals.</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Two-Factor Auth</p>
                        <p className="text-[10px] text-gray-500">Add an extra layer of security.</p>
                      </div>
                    </div>
                    <button className="text-[10px] font-black text-primary hover:underline">ENABLE</button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500">
                        <Settings className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Language</p>
                        <p className="text-[10px] text-gray-500">Choose your preferred language.</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-400">English (US)</span>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-primary to-orange-600 rounded-[32px] p-8 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldCheck className="w-24 h-24" />
              </div>
              <div className="relative z-10 space-y-4">
                <h3 className="text-xl font-black">Prime Security</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Your account is protected with enterprise-grade encryption and Cloudflare Turnstile bot protection.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1.5 rounded-full backdrop-blur-md">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified Secure
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

const ProfileMenuItem = ({ icon: Icon, label, active, onClick, badge }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all group ${
      active 
        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
        : 'bg-white dark:bg-[#1E1E1E] text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800'
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-gray-400 group-hover:text-primary'}`} />
      <span className="font-bold text-sm">{label}</span>
    </div>
    <div className="flex items-center gap-2">
      {badge && (
        <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
      <ChevronRight className={`w-4 h-4 ${active ? 'text-white/50' : 'text-gray-300'}`} />
    </div>
  </button>
);

const DetailField = ({ label, value }: any) => (
  <div className="flex flex-col gap-1">
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
    <span className="text-sm font-bold text-gray-900 dark:text-white">{value}</span>
  </div>
);
