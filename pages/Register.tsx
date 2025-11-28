import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Upload, Check, User, Video, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Register: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl text-center max-w-lg border-2 border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 animate-bounce">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-heading font-bold text-black mb-4">Registration Complete!</h2>
          <p className="text-gray-500 mb-8 font-medium">
            Your story seed has been planted! We've sent a confirmation email.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline">Submit Another Story</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-softgrey min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-black mb-4">Join The Studio</h1>
          <p className="text-gray-500 text-lg font-medium">Plant your seed. Tell your story. Win big.</p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border-2 border-gray-100">
          <div className="grid md:grid-cols-3 min-h-[600px]">
             
             {/* Sidebar Info */}
             <div className="bg-black text-white p-10 hidden md:flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full blur-[80px] opacity-20 -mr-20 -mt-20"></div>
                <div className="relative z-10">
                   <h3 className="text-2xl font-bold font-heading mb-6">Why Register?</h3>
                   <ul className="space-y-6">
                      <li className="flex gap-4">
                         <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold">01</div>
                         <p className="text-sm text-gray-300 font-medium">Win monthly prizes and get featured on our homepage.</p>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold">02</div>
                         <p className="text-sm text-gray-300 font-medium">Build a digital portfolio of your child's creative growth.</p>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold">03</div>
                         <p className="text-sm text-gray-300 font-medium">Join a community of safe, supportive storytellers.</p>
                      </li>
                   </ul>
                </div>
                <div className="text-xs text-gray-500 mt-8 relative z-10">
                   Already have an account? <Link to="/login" className="text-white hover:text-accent font-bold underline">Login here</Link>
                </div>
             </div>

             {/* Form Area */}
             <div className="md:col-span-2 p-10 md:p-14">
               <form onSubmit={handleSubmit} className="space-y-8">
                 
                 {/* Section 1 */}
                 <div>
                    <h3 className="text-lg font-bold text-black flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                       <User className="text-accent" size={20} /> Parent Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                          <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium" placeholder="John Doe" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                          <input type="email" required className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium" placeholder="john@email.com" />
                       </div>
                    </div>
                 </div>

                 {/* Section 2 */}
                 <div>
                    <h3 className="text-lg font-bold text-black flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                       <FileText className="text-accent" size={20} /> Storyteller Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase">Child's Name</label>
                          <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium" placeholder="Name" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase">Age Group</label>
                          <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium bg-white">
                             <option>Select age...</option>
                             <option>4-6 Years (Seedlings)</option>
                             <option>7-9 Years (Sprouts)</option>
                             <option>10-12 Years (Saplings)</option>
                          </select>
                       </div>
                       <div className="md:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase">Competition</label>
                          <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-black outline-none transition-all font-medium bg-white">
                             <option>The Jungle Adventure (Ending Soon)</option>
                             <option>Space Explorers (Upcoming)</option>
                             <option>General Showcase (Open)</option>
                          </select>
                       </div>
                    </div>
                 </div>

                 {/* Upload */}
                 <div>
                    <h3 className="text-lg font-bold text-black flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                       <Video className="text-accent" size={20} /> Video Upload
                    </h3>
                    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-accent hover:bg-red-50/30 transition-all cursor-pointer group">
                       <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400 group-hover:bg-white group-hover:text-accent group-hover:shadow-md transition-all">
                          <Upload size={20} />
                       </div>
                       <p className="font-bold text-black">Click to upload video</p>
                       <p className="text-xs text-gray-500 mt-1">MP4, WebM up to 50MB</p>
                    </div>
                 </div>

                 <div className="pt-4">
                    <Button type="submit" size="lg" variant="primary" className="w-full shadow-xl shadow-accent/20">Complete Registration</Button>
                    <p className="text-xs text-gray-400 text-center mt-4">By registering, you agree to our Terms of Service and Privacy Policy.</p>
                 </div>
               </form>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};