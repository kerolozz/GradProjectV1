import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '',
  hoverable = false,
  onClick,
  noPadding = false,
}) => {
  return (
    <motion.div
      whileHover={hoverable ? { scale: 1.02, y: -5 } : {}}
      whileTap={hoverable ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`
        backdrop-blur-lg bg-gradient-to-br from-white/5 to-white/[0.02] 
        border border-[#ff6b35]/20 rounded-2xl 
        ${hoverable ? 'hover:border-[#ff6b35]/40 cursor-pointer' : ''}
        ${noPadding ? '' : 'p-6'}
        transition-all
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;

