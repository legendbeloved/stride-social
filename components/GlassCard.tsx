import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  onClick,
  interactive = true
}) => {
  return (
    <div 
      onClick={onClick}
      className={`liquid-glass rounded-[2rem] p-6 ${onClick || interactive ? 'glass-interactive cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};