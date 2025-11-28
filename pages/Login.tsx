import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Leaf } from 'lucide-react';

export const Login: React.FC = () => {
  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-white px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-softgrey rounded-full -mr-32 -mt-32 -z-0"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-50 rounded-full -ml-20 -mb-20 -z-0"></div>

      <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl border-2 border-gray-100 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-accent rounded-2xl rotate-12 mb-6 shadow-lg">
             <Leaf size={32} fill="currentColor" />
          </div>
          <h1 className="text-3xl font-heading font-extrabold text-black mb-2">Welcome Back</h1>
          <p className="text-gray-500 font-medium">Enter the Studio.</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Email Address</label>
            <input type="email" className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium bg-softgrey focus:bg-white" placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Password</label>
              <a href="#" className="text-xs text-accent font-bold hover:underline">Forgot password?</a>
            </div>
            <input type="password" className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium bg-softgrey focus:bg-white" placeholder="••••••••" />
          </div>

          <Button className="w-full mt-4" size="lg" variant="black">Sign In</Button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500 font-medium">
          New to Story Seed Studio? <Link to="/register" className="text-accent font-extrabold hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
};