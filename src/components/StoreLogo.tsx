import React, { useState } from 'react';
import { Globe } from 'lucide-react';

interface StoreLogoProps {
  name: string;
  logo?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StoreLogo: React.FC<StoreLogoProps> = ({ name, logo, className = '', size = 'md' }) => {
  const [error, setError] = useState(false);

  const sizeClasses = {
    sm: 'w-6 h-6 rounded-lg',
    md: 'w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-[24px] sm:rounded-[32px]',
    lg: 'w-32 h-32 rounded-[40px]'
  };

  const fallbackUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=FF6200&color=fff&bold=true&font-size=0.33`;
  
  // Clearbit fallback for common stores if logo is missing or broken
  const getClearbitUrl = (storeName: string) => {
    const cleanName = storeName.toLowerCase().replace(/\s+/g, '');
    if (cleanName === 'amazon') return 'https://logo.clearbit.com/amazon.in';
    if (cleanName === 'flipkart') return 'https://logo.clearbit.com/flipkart.com';
    if (cleanName === 'reliancedigital' || cleanName === 'reliance') return 'https://logo.clearbit.com/reliancedigital.in';
    return `https://logo.clearbit.com/${cleanName}.com`;
  };

  const getLogoUrl = () => {
    if (error || !logo) {
      return getClearbitUrl(name);
    }
    return logo;
  };

  return (
    <div className={`bg-gray-50 dark:bg-[#252525] flex items-center justify-center border border-gray-100 dark:border-gray-800 overflow-hidden transition-all duration-300 ${sizeClasses[size]} ${className}`}>
      <img 
        src={getLogoUrl()} 
        alt={name} 
        className="w-full h-full object-contain p-2"
        referrerPolicy="no-referrer"
        onError={(e) => {
          if (!error) {
            setError(true);
          } else {
            // If clearbit also fails, use ui-avatars
            (e.target as HTMLImageElement).src = fallbackUrl;
          }
        }}
      />
    </div>
  );
};
