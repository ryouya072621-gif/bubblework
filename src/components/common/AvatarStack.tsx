import React from 'react';
import { Avatar } from './Avatar';
import type { UserPresence } from '../../constants/demoUsers';

export interface AvatarStackProps {
  users: UserPresence[];
  maxDisplay?: number;
  size?: 'sm' | 'md' | 'lg';
  showOnlineIndicator?: boolean;
  className?: string;
}

const overlapOffsets = {
  sm: '-ml-2',
  md: '-ml-3',
  lg: '-ml-4',
};

export const AvatarStack: React.FC<AvatarStackProps> = ({
  users,
  maxDisplay = 3,
  size = 'sm',
  showOnlineIndicator = false,
  className = '',
}) => {
  const displayUsers = users.slice(0, maxDisplay);
  const remainingCount = users.length - maxDisplay;

  return (
    <div className={`flex items-center ${className}`}>
      {displayUsers.map((user, index) => (
        <Avatar
          key={user.id}
          name={user.name}
          color={user.avatarColor}
          size={size}
          isOnline={user.isOnline}
          showOnlineIndicator={showOnlineIndicator && index === 0}
          className={index > 0 ? overlapOffsets[size] : ''}
        />
      ))}

      {remainingCount > 0 && (
        <div
          className={`${overlapOffsets[size]} flex items-center justify-center rounded-full bg-slate-700 text-white/70 font-medium ring-2 ring-slate-900/50 ${
            size === 'sm' ? 'w-6 h-6 text-[9px]' :
            size === 'md' ? 'w-8 h-8 text-[10px]' :
            'w-12 h-12 text-sm'
          }`}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};
