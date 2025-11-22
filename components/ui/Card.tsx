
import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  noPadding?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', hover = false, noPadding = false }) => {
  return (
    <motion.div
      {...({
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        whileHover: hover ? { y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" } : {},
        transition: { duration: 0.3 }
      } as any)}
      className={`
        relative overflow-hidden
        bg-white dark:bg-[#1E293B]
        border border-slate-200 dark:border-slate-800 
        rounded-2xl 
        shadow-sm dark:shadow-xl
        transition-all duration-300
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;
