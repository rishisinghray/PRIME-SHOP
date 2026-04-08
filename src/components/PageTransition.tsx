import React from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';

const variants = {
  initial: { 
    opacity: 0, 
    x: 30,
    scale: 0.98
  },
  animate: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.32, 0.72, 0, 1],
      opacity: { duration: 0.3 }
    }
  },
  exit: { 
    opacity: 0, 
    x: -30,
    scale: 0.98,
    transition: {
      duration: 0.4,
      ease: [0.32, 0.72, 0, 1],
      opacity: { duration: 0.2 }
    }
  },
};

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 flex flex-col will-change-transform"
    >
      {children}
    </motion.div>
  );
};
