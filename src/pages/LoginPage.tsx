import React, { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ShoppingBag, Sparkles, ArrowLeft, Loader2, Mail, Lock, User as UserIcon, Facebook } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Turnstile } from '@marsidev/react-turnstile';
import { PageTransition } from '../components/PageTransition';

export const LoginPage: React.FC = () => {
  const { loginWithGoogle, loginWithFacebook, loginWithEmail, registerWithEmail, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showTroubleshoot, setShowTroubleshoot] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAC2FxrM4UzQaR87r";

  // Redirect if already logged in
  React.useEffect(() => {
    if (user && !authLoading) {
      const from = (location.state as any)?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [user, authLoading, navigate, location]);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!turnstileToken) {
      setError('Please complete the security check.');
      return;
    }

    setIsLoggingIn(true);
    setError(null);
    setShowTroubleshoot(false);
    try {
      // Server-side Turnstile verification
      const verifyRes = await fetch('/api/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken })
      });
      
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        throw new Error('Security verification failed. Please try again.');
      }

      if (authMode === 'login') {
        await loginWithEmail(email, password);
      } else {
        await registerWithEmail(email, password, name);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      if (err.code === 'auth/unauthorized-domain') setShowTroubleshoot(true);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSocialLogin = async (method: 'google' | 'facebook') => {
    if (!turnstileToken) {
      setError('Please complete the security check.');
      return;
    }

    setIsLoggingIn(true);
    setError(null);
    setShowTroubleshoot(false);
    try {
      // Server-side Turnstile verification
      const verifyRes = await fetch('/api/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken })
      });
      
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        throw new Error('Security verification failed. Please try again.');
      }

      if (method === 'google') {
        await loginWithGoogle();
      } else {
        await loginWithFacebook();
      }
    } catch (err: any) {
      // Handle user cancellation gracefully
      if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        setIsLoggingIn(false);
        return;
      }

      setError(err.message || 'Social login failed');
      if (err.code?.includes('unauthorized-domain') || err.message?.includes('unauthorized-domain')) {
        setShowTroubleshoot(true);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <PageTransition>
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-gray-50 dark:bg-[#0A0A0A]">
      {/* Troubleshooting Modal */}
      <AnimatePresence>
        {showTroubleshoot && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-[#151515] w-full max-w-lg rounded-[40px] p-8 shadow-2xl border border-primary/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black">Domain Not Authorized</h3>
                  <p className="text-xs text-gray-500">Action required in Firebase Console</p>
                </div>
              </div>
              
              <div className="space-y-4 text-sm">
                <p className="text-gray-600 dark:text-gray-400">
                  Firebase is blocking this login because the current domain is not in your allowlist.
                </p>
                
                <div className="bg-gray-50 dark:bg-[#1E1E1E] p-6 rounded-3xl space-y-3">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Domains to add:</p>
                  <code className="block p-3 bg-white dark:bg-[#0A0A0A] rounded-xl text-primary font-mono text-xs break-all">
                    ais-dev-63judjzgqpb7juf5eeqc4j-183713203115.asia-east1.run.app
                  </code>
                  <code className="block p-3 bg-white dark:bg-[#0A0A0A] rounded-xl text-primary font-mono text-xs break-all">
                    ais-pre-63judjzgqpb7juf5eeqc4j-183713203115.asia-east1.run.app
                  </code>
                </div>

                <div className="space-y-2">
                  <p className="font-bold">How to fix:</p>
                  <ol className="list-decimal list-inside space-y-1 text-gray-500 text-xs">
                    <li>Go to <a href="https://console.firebase.google.com/" target="_blank" className="text-primary underline">Firebase Console</a></li>
                    <li>Select project: <b>officialrishistudios</b></li>
                    <li>Go to <b>Authentication</b> &gt; <b>Settings</b> &gt; <b>Authorized domains</b></li>
                    <li>Add the domains listed above</li>
                  </ol>
                  <div className="mt-4 p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                    <p className="text-[10px] font-black text-blue-500 uppercase mb-1">For Facebook Login:</p>
                    <p className="text-[10px] text-gray-500">
                      Also ensure <b>https://officialrishistudios.firebaseapp.com/__/auth/handler</b> is added to "Valid OAuth Redirect URIs" in your Facebook App settings.
                    </p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowTroubleshoot(false)}
                className="w-full mt-8 bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20"
              >
                Got it, I'll fix it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-primary transition-all font-bold group">
        <div className="p-2 rounded-xl bg-white dark:bg-[#1E1E1E] shadow-sm group-hover:shadow-md transition-all">
          <ArrowLeft className="w-5 h-5" />
        </div>
        <span className="hidden sm:inline">Back to Home</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-[#151515] rounded-[48px] shadow-2xl shadow-primary/5 p-8 md:p-12 space-y-8 border border-gray-100 dark:border-gray-800 relative z-10"
      >
        <div className="text-center space-y-4">
          <div className="flex flex-col items-center justify-center mb-6">
            <motion.div
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="relative"
            >
              <img 
                src="https://i.ibb.co/bg0kPdsv/59339-removebg-preview.png" 
                alt="PRIME STORE" 
                className="w-20 h-20 mb-4 object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-3 h-3" />
              </div>
            </motion.div>
            <div className="flex items-center gap-2">
              <span className="text-primary font-black text-3xl tracking-tight">PRIME</span>
              <span className="text-gray-900 dark:text-white font-black text-3xl tracking-tight">STORE</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {authMode === 'login' ? 'Welcome Back!' : 'Create Account'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {authMode === 'login' 
              ? 'Sign in to save deals, track prices, and access exclusive offers.' 
              : 'Join us to get the best deals delivered straight to you.'}
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            {error}
          </div>
        )}

        <form onSubmit={handleEmailAuth} className="space-y-4">
          {authMode === 'register' && (
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text"
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-[#1E1E1E] focus:ring-2 focus:ring-primary transition-all text-sm"
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-[#1E1E1E] focus:ring-2 focus:ring-primary transition-all text-sm"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-[#1E1E1E] focus:ring-2 focus:ring-primary transition-all text-sm"
            />
          </div>

          <div className="flex justify-center py-2">
            <Turnstile 
              siteKey={SITE_KEY} 
              onSuccess={(token) => setTurnstileToken(token)}
              onError={() => setTurnstileToken(null)}
              onExpire={() => setTurnstileToken(null)}
              options={{
                theme: 'auto',
                size: 'normal',
              }}
            />
          </div>

          <button 
            type="submit"
            disabled={isLoggingIn || !turnstileToken}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoggingIn ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
            {authMode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="relative flex items-center gap-4 py-2">
          <div className="flex-1 h-[1px] bg-gray-100 dark:bg-gray-800" />
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Or continue with</span>
          <div className="flex-1 h-[1px] bg-gray-100 dark:bg-gray-800" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => handleSocialLogin('google')}
            disabled={isLoggingIn || !turnstileToken}
            className="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-[#1E1E1E] transition-all disabled:opacity-50"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
            <span className="text-xs font-bold">Google</span>
          </button>
          <button 
            onClick={() => handleSocialLogin('facebook')}
            disabled={isLoggingIn || !turnstileToken}
            className="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-[#1E1E1E] transition-all disabled:opacity-50"
          >
            <Facebook className="w-5 h-5 text-[#1877F2]" fill="currentColor" />
            <span className="text-xs font-bold">Facebook</span>
          </button>
        </div>

        <div className="text-center">
          <button 
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="text-sm font-bold text-gray-500 hover:text-primary transition-colors"
          >
            {authMode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>

        <div className="pt-6 border-t border-gray-50 dark:border-gray-800 text-center">
          <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            Secure & Encrypted Login
          </div>
        </div>
      </motion.div>

      <p className="mt-8 text-sm text-gray-400 dark:text-gray-500 font-medium">
        By continuing, you agree to our <a href="#" className="text-primary hover:underline">Terms</a> & <a href="#" className="text-primary hover:underline">Privacy Policy</a>
      </p>
    </div>
    </PageTransition>
  );
};
