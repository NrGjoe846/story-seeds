import React, { useState } from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
  text: string;
}

export const Tooltip: React.FC<TooltipProps> = ({ text }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block ml-2 group">
      <button 
        type="button"
        className="text-gray-400 hover:text-accent transition-colors focus:outline-none"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
      >
        <Info size={16} />
      </button>
      
      <div 
        className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2 bg-charcoal text-white text-xs rounded-lg shadow-lg text-center transition-opacity duration-200 z-50 pointer-events-none ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {text}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-charcoal"></div>
      </div>
    </div>
  );
};