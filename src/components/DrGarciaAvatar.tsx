import React from 'react';

interface DrGarciaAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showBadge?: boolean;
}

export const DrGarciaAvatar: React.FC<DrGarciaAvatarProps> = ({
  size = 'md',
  className = '',
  showBadge = true,
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6 text-[9px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-13 h-13 text-sm',
    xl: 'w-16 h-16 text-base',
  }[size];

  const badgeSizeClasses = {
    sm: 'w-3 h-3 text-[7px] -bottom-0.5 -right-0.5',
    md: 'w-4 h-4 text-[8px] -bottom-0.5 -right-0.5',
    lg: 'w-5 h-5 text-[9px] -bottom-1 -right-1',
    xl: 'w-6 h-6 text-[10px] -bottom-1 -right-1',
  }[size];

  return (
    <div className={`relative shrink-0 select-none ${className}`}>
      <div
        className={`${sizeClasses} rounded-full overflow-hidden border-2 border-acid shadow-md bg-white flex items-center justify-center`}
      >
        <img
          src="/lone-star-college-north-harris.png"
          alt="Lone Star College–North Harris"
          className="w-full h-full object-contain p-1"
        />
      </div>

      {showBadge && (
        <div
          aria-hidden="true"
          className={`absolute ${badgeSizeClasses} bg-night text-paper font-mono font-bold shadow flex items-center justify-center rounded-full`}
        >
          ✓
        </div>
      )}
    </div>
  );
};
