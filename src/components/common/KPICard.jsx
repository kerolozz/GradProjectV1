import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

const KPICard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendValue, 
  onClick,
  className = '' 
}) => {
  const isPositiveTrend = trend === 'up';

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative p-6 rounded-2xl backdrop-blur-lg bg-gradient-to-br from-white/5 to-white/[0.02] border border-[#ff6b35]/20 hover:border-[#ff6b35]/40 transition-all cursor-pointer group overflow-hidden ${className}`}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b35]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#ff6b35]/20 to-[#ff8c42]/20 border border-[#ff6b35]/30">
            <Icon className="w-6 h-6 text-[#ff6b35]" />
          </div>
          
          {trendValue && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
              isPositiveTrend 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {isPositiveTrend ? (
                <ArrowUpIcon className="w-4 h-4" />
              ) : (
                <ArrowDownIcon className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">{trendValue}</span>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
          <p className="text-gray-400 text-sm">{title}</p>
        </div>
      </div>

      {/* Bottom shine effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ff6b35] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

export default KPICard;

