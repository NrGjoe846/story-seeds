import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'black';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-heading font-bold tracking-wide transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0";
  
  const variants = {
    primary: "bg-accent text-white hover:bg-black shadow-lg shadow-accent/20 border-2 border-transparent",
    secondary: "bg-highlight text-black hover:bg-yellow-400 shadow-md border-2 border-transparent",
    black: "bg-black text-white hover:bg-accent shadow-lg shadow-black/20 border-2 border-transparent",
    outline: "border-2 border-black text-black hover:bg-black hover:text-white bg-transparent",
    ghost: "text-black hover:text-accent bg-transparent hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-5 py-2 text-xs uppercase",
    md: "px-7 py-3 text-sm",
    lg: "px-10 py-4 text-base",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};