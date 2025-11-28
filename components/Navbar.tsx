import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, UserCircle, Leaf } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Voting', path: '/voting' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-white border-b-2 border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 flex items-center justify-center">
               <Leaf className="text-accent absolute transform rotate-45" size={32} fill="currentColor" />
               <span className="text-white text-xs font-bold relative z-10">!</span>
            </div>
            <span className="text-2xl font-heading font-extrabold text-black tracking-tight group-hover:text-accent transition-colors">
              Story<span className="text-accent">Seed</span><span className="text-black">Studio</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-bold text-sm tracking-wide transition-colors duration-200 ${
                  isActive(link.path) ? 'text-accent' : 'text-black hover:text-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <Link to="/story-genie">
               <span className="flex items-center gap-1 text-black font-bold hover:text-accent transition-colors text-sm bg-highlight/20 px-3 py-1.5 rounded-full border border-highlight/50">
                  <Sparkles size={14} className="text-black" /> Story Genie
               </span>
            </Link>

            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-black hover:text-accent transition-colors" title="Dashboard">
                 <UserCircle size={28} />
              </Link>
              <div className="h-6 w-px bg-gray-200"></div>
              <Link to="/login">
                <span className="text-black font-bold hover:text-accent cursor-pointer text-sm">Login</span>
              </Link>
              <Link to="/register">
                <Button size="sm" variant="primary">Join Now</Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-accent focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t-2 border-accent absolute w-full shadow-2xl">
          <div className="px-6 pt-4 pb-8 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block text-lg font-bold ${
                  isActive(link.path) 
                    ? 'text-accent' 
                    : 'text-black hover:text-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/story-genie"
                onClick={() => setIsOpen(false)}
                className="block text-lg font-bold text-highlight hover:text-black flex items-center gap-2"
              >
                <Sparkles size={20} /> Story Genie
              </Link>
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block text-lg font-bold text-black hover:text-accent flex items-center gap-2"
              >
                <UserCircle size={20} /> Dashboard
              </Link>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/login" onClick={() => setIsOpen(false)}>
                 <Button variant="outline" className="w-full">Login</Button>
              </Link>
              <Link to="/register" onClick={() => setIsOpen(false)}>
                <Button variant="primary" className="w-full">Register Now</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};