import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Send, Sparkles } from 'lucide-react';

const SLIDES = [
  {
    id: '1',
    title: 'Join us on TELEGRAM',
    subtitle: 'Get the hottest deals first!',
    buttonText: 'Join Now',
    color: '#0088cc',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg',
    link: 'https://t.me/PrimeAffiliateHub'
  },
  {
    id: '2',
    title: 'Join us on WHATSAPP',
    subtitle: 'Never miss a loot deal again',
    buttonText: 'Join Channel',
    color: '#25D366',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
    link: 'https://whatsapp.com/channel/0029Vb7dCWCHrDZdffosDM44'
  }
];

export const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  const handleJoin = (link: string) => {
    window.open(link, '_blank');
  };

  return (
    <div className="relative w-full h-[220px] sm:h-[280px] md:h-[400px] overflow-hidden rounded-[40px] shadow-2xl shadow-primary/10 group">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.22, 1, 0.36, 1]
          }}
          className="absolute inset-0 flex items-center justify-between px-6 sm:px-12 md:px-24"
          style={{ 
            background: `linear-gradient(135deg, ${SLIDES[current].color} 0%, ${SLIDES[current].color}dd 100%)`,
            willChange: "transform, opacity"
          }}
        >
          {/* Decorative Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          
          <div className="text-white z-10 max-w-xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-3 md:mb-4 border border-white/30"
            >
              <Sparkles className="w-3 h-3" />
              Featured Offer
            </motion.div>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-2xl sm:text-3xl md:text-6xl font-black mb-2 md:mb-4 tracking-tight leading-tight"
            >
              {SLIDES[current].title}
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xs sm:text-sm md:text-xl text-white/80 mb-6 md:mb-10 font-medium max-w-[200px] sm:max-w-md"
            >
              {SLIDES[current].subtitle}
            </motion.p>
            <motion.button 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleJoin(SLIDES[current].link)}
              className="bg-white text-gray-900 px-6 py-3 md:px-12 md:py-4 rounded-2xl font-black text-xs md:text-base flex items-center gap-3 hover:bg-gray-100 transition-all shadow-xl shadow-black/10 active:scale-95"
            >
              {SLIDES[current].buttonText}
              <Send className="w-4 h-4" />
            </motion.button>
          </div>
          <div className="hidden sm:block relative">
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              <img 
                src={SLIDES[current].image} 
                alt="Social Logo"
                className="w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                decoding="async"
              />
            </motion.div>
            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-white/10 rounded-full blur-3xl -z-10" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 backdrop-blur-sm p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 backdrop-blur-sm p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${current === i ? 'bg-white w-6' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
};

