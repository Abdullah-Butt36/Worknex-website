


import React from 'react';

const Logo = ({ className = "h-8", variant = "default" }) => {
  // Agar variant "white" pass karenge toh LogoWhite use hoga warna normal Logo
  const logoSrc = variant === "white" ? "/LogoWhite.png" : "/Logo.svg";

  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src={logoSrc} 
        alt="WORKNEX" 
        className="h-full w-auto object-contain"
        // Security check: agar file load na ho
        onError={(e) => {
          e.target.src = "/Logo.svg"; 
        }}
      />
    </div>
  );
};

export default Logo;