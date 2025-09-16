import React, { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PetiumMascotProps {
  mood?: 'happy' | 'excited' | 'helpful' | 'celebration' | 'warning';
  message?: string;
  showBubble?: boolean;
  size?: 'sm' | 'md' | 'lg';
  customizations?: {
    bandanaColor?: string;
    bowTieColor?: string;
    name?: string;
  };
}

export function PetiumMascot({ 
  mood = 'happy', 
  message, 
  showBubble = false, 
  size = 'md',
  customizations = {}
}: PetiumMascotProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(message);
  
  useEffect(() => {
    setIsVisible(true);
    if (message) {
      setCurrentMessage(message);
    }
  }, [message]);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  const getMoodClasses = () => {
    switch (mood) {
      case 'excited':
        return 'petium-bounce';
      case 'celebration':
        return 'petium-glow petium-bounce';
      case 'warning':
        return 'animate-pulse';
      default:
        return '';
    }
  };

  return (
    <div className={`relative inline-block ${isVisible ? 'animate-in fade-in duration-500' : ''}`}>
      {/* Mascote principal */}
      <div className={`${sizeClasses[size]} relative ${getMoodClasses()}`}>
        <div className="relative w-full h-full rounded-full overflow-hidden petium-shadow">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1754250498938-b184e40237b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d28lMjBjdXRlJTIwZG9ncyUyMG1hc2NvdCUyMGJhbmRhbmElMjBib3clMjB0aWV8ZW58MXx8fHwxNzU3OTg5NTIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="PETIUM Mascot"
            className="w-full h-full object-cover"
          />
          
          {/* Overlay de personalização */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5" />
          
          {/* Indicador de humor */}
          {mood === 'celebration' && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center animate-ping">
              <span className="text-xs">🎉</span>
            </div>
          )}
          
          {mood === 'warning' && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-destructive rounded-full flex items-center justify-center">
              <span className="text-xs text-white">!</span>
            </div>
          )}
        </div>
      </div>

      {/* Balão de fala */}
      {showBubble && currentMessage && (
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-white dark:bg-card border border-border rounded-xl px-4 py-2 shadow-lg petium-shadow animate-in slide-in-from-bottom-2 duration-300">
          <p className="text-sm whitespace-nowrap max-w-48 truncate font-medium">
            {currentMessage}
          </p>
          {/* Seta do balão */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-card" />
        </div>
      )}
      
      {/* Nome personalizado */}
      {customizations.name && size !== 'sm' && (
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
          <span className="text-xs font-heading font-semibold text-primary bg-accent px-2 py-1 rounded-full">
            {customizations.name}
          </span>
        </div>
      )}
    </div>
  );
}