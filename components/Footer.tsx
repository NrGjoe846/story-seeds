import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Heart, Leaf } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 relative overflow-hidden">
       {/* Decorative Leaf Motif */}
      <div className="absolute top-0 right-0 text-accent opacity-10 transform translate-x-1/3 -translate-y-1/3">
         <Leaf size={400} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
                <Leaf className="text-accent" size={24} fill="currentColor" />
                <h3 className="text-2xl font-heading font-extrabold tracking-tight">
                    Story<span className="text-accent">Seed</span>Studio
                </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              The creative studio for the next generation. We plant the seeds of imagination and watch them grow into big dreams.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-6 text-lg text-white">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400 font-medium">
              <li><a href="#" className="hover:text-highlight transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-accent rounded-full"></div>Home</a></li>
              <li><a href="#/about" className="hover:text-highlight transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-accent rounded-full"></div>About Us</a></li>
              <li><a href="#/competitions" className="hover:text-highlight transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-accent rounded-full"></div>Competitions</a></li>
              <li><a href="#/gallery" className="hover:text-highlight transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-accent rounded-full"></div>Gallery</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading font-bold mb-6 text-lg text-white">Support</h4>
            <ul className="space-y-3 text-sm text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Studio</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading font-bold mb-6 text-lg text-white">Connect</h4>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Mail].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/10 p-3 rounded-full hover:bg-accent hover:text-white text-white transition-all duration-300 border border-white/5">
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <div className="mt-8">
               <button className="w-full bg-accent text-white font-bold py-3 rounded-xl hover:bg-white hover:text-accent transition-colors">
                  Subscribe to Newsletter
               </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 font-medium">
            © {new Date().getFullYear()} Story Seed Studio. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 font-medium flex items-center gap-1">
            Made with <Heart size={14} className="fill-accent text-accent" /> for little dreamers.
          </p>
        </div>
      </div>
    </footer>
  );
};