import React from 'react';
import { Target, Eye, Mic, Users, Leaf, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-black text-white py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent rounded-full blur-[150px] opacity-20 -mr-40 -mt-40"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
           <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 mb-8">
              <Leaf size={14} className="text-highlight" />
              <span className="text-xs font-bold uppercase tracking-widest">Our Story</span>
           </div>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold mb-8 leading-tight">
            Cultivating the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Creativity of Tomorrow.</span>
          </h1>
          <p className="text-xl text-gray-400 font-medium max-w-3xl mx-auto leading-relaxed">
            Story Seed Studio is a professional platform designed to turn children's imagination into confidence.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        
        {/* Mission/Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-10 -mt-10"></div>
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg rotate-3">
               <Eye size={32} />
            </div>
            <h3 className="text-3xl font-heading font-extrabold text-black mb-4">Our Vision</h3>
            <p className="text-gray-500 text-lg leading-relaxed font-medium">
              We envision a world where every child feels the power of their own voice. Where screen time isn't passive consumption, but a canvas for active creation.
            </p>
          </div>

          <div className="bg-accent p-10 rounded-[3rem] text-white shadow-xl shadow-accent/20 relative overflow-hidden">
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl translate-y-1/3 translate-x-1/3"></div>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-accent mb-8 shadow-lg -rotate-3">
               <Target size={32} />
            </div>
            <h3 className="text-3xl font-heading font-extrabold mb-4">Our Mission</h3>
            <p className="text-white/90 text-lg leading-relaxed font-medium">
              To build the ultimate storytelling studio for kids. Safe, professional, and endlessly inspiring. We're here to plant the seeds that grow into confident communicators.
            </p>
          </div>
        </div>

        {/* The Studio Concept */}
        <div className="bg-softgrey rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
              <Leaf size={400} className="absolute top-10 right-10" />
           </div>
           
           <div className="text-center mb-16 relative z-10">
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-black mb-4">The Studio Standard</h2>
              <p className="text-gray-500 font-medium">Why we are different.</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-10 relative z-10">
              <div className="bg-white p-8 rounded-[2rem] text-center shadow-sm">
                 <div className="w-20 h-20 mx-auto bg-black text-highlight rounded-full flex items-center justify-center mb-6">
                    <Mic size={32} />
                 </div>
                 <h4 className="font-heading font-bold text-xl mb-3">Professional Output</h4>
                 <p className="text-gray-500 font-medium">We treat kids like real creators, giving them tools to produce quality stories.</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] text-center shadow-sm">
                 <div className="w-20 h-20 mx-auto bg-black text-highlight rounded-full flex items-center justify-center mb-6">
                    <Users size={32} />
                 </div>
                 <h4 className="font-heading font-bold text-xl mb-3">Safe Community</h4>
                 <p className="text-gray-500 font-medium">A closely moderated environment where creativity thrives without negativity.</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] text-center shadow-sm">
                 <div className="w-20 h-20 mx-auto bg-black text-highlight rounded-full flex items-center justify-center mb-6">
                    <Sparkles size={32} />
                 </div>
                 <h4 className="font-heading font-bold text-xl mb-3">Skill Growth</h4>
                 <p className="text-gray-500 font-medium">From vocabulary to public speaking, the studio helps them level up.</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};