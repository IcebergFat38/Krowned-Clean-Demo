import React from 'react';
import logoImg from '../assets/images/krowned_clean_logo_1785015088845.jpg';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', showTagline = false, size = 'md' }) => {
  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <a href="#" className={`inline-flex items-center gap-3 group ${className}`}>
      <div className={`relative overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#1A1A1A] p-1 shadow-lg shadow-[#D4AF37]/5 transition-all duration-300 group-hover:border-[#D4AF37] group-hover:shadow-[#D4AF37]/20 ${iconSizes[size]}`}>
        <img
          src={logoImg}
          alt="Krowned Clean Crown Logo"
          className="h-full w-full object-cover rounded-lg"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex flex-col">
        <div className={`font-bold tracking-tight text-white flex items-center font-montserrat ${textSizes[size]}`}>
          <span>KROWNE</span>
          <span className="text-[#D4AF37] ml-0.5">D</span>
          <span className="ml-1.5 font-light text-[#EAEAEA]">CLEAN</span>
        </div>
        {showTagline && (
          <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-medium">
            Cleaning Fit for Royalty
          </span>
        )}
      </div>
    </a>
  );
};
