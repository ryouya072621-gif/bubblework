import React from 'react';
import { motion } from 'framer-motion';
import { getInitials } from '../../constants/demoUsers';

export interface AvatarProps {
  name: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
  isOnline?: boolean;
  showOnlineIndicator?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'w-6 h-6 text-[10px]',
  md: 'w-8 h-8 text-xs',
  lg: 'w-12 h-12 text-lg',
};

const onlineDotSizes = {
  sm: 'w-2 h-2 -right-0.5 -bottom-0.5',
  md: 'w-2.5 h-2.5 -right-0.5 -bottom-0.5',
  lg: 'w-3 h-3 -right-0 -bottom-0',
};

export const Avatar: React.FC<AvatarProps> = ({
  name,
  color,
  size = 'md',
  isOnline = false,
  showOnlineIndicator = false,
  className = '',
}) => {
  const initials = getInitials(name);

  return (
    <div className={`relative inline-flex ${className}`}>
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-medium text-white/90 ring-2 ring-slate-900/50`}
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>

      {showOnlineIndicator && (
        <motion.div
          className={`absolute ${onlineDotSizes[size]} rounded-full ring-2 ring-slate-900 ${
            isOnline ? 'bg-emerald-400' : 'bg-slate-500'
          }`}
          animate={isOnline ? {
            scale: [1, 1.2, 1],
            opacity: [1, 0.8, 1],
          } : {}}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}
    </div>
  );
};
