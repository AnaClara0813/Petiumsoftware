import React from 'react';

interface PetiumLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'text';
  className?: string;
}

export function PetiumLogo({ size = 'md', variant = 'full', className = '' }: PetiumLogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
    xl: 'h-16'
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl'
  };

  if (variant === 'text') {
    return (
      <div className={`font-heading font-bold ${textSizes[size]} ${className}`}>
        <span className="bg-gradient-to-r from-primary via-secondary to-accent-copper bg-clip-text text-transparent">
          PETIUM
        </span>
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <div className={`${sizeClasses[size]} aspect-square ${className}`}>
        <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg petium-shadow">
          <span className="text-white font-heading font-bold text-sm">P</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Ícone */}
      <div className={`${sizeClasses[size]} aspect-square`}>
        <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary via-secondary to-accent-copper flex items-center justify-center shadow-lg petium-shadow relative overflow-hidden">
          {/* Padrão de patas sutis */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-2 left-2 w-2 h-2 bg-white rounded-full" />
            <div className="absolute bottom-2 right-2 w-2 h-2 bg-white rounded-full" />
            <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-white rounded-full" />
            <div className="absolute bottom-3 left-3 w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <span className="text-white font-heading font-bold relative z-10">
            {size === 'sm' ? 'P' : size === 'md' ? 'Pe' : 'Pet'}
          </span>
        </div>
      </div>
      
      {/* Texto */}
      <div className={`font-heading font-bold ${textSizes[size]}`}>
        <span className="bg-gradient-to-r from-primary via-secondary to-accent-copper bg-clip-text text-transparent">
          PETIUM
        </span>
      </div>
    </div>
  );
}