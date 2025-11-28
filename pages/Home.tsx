import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, Mic, Shield, Trophy, Users, CheckCircle, Clock, Video, Sparkles, Leaf, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Shimmer } from '../components/Shimmer';

const FeatureCard = ({ icon, title, desc, loading }: any) => {
  if (loading) return <Shimmer className="h-64 rounded-[2rem]" />;
  return (
    <div className="bg-white p-8 border-2 border-gray-100 hover:border-accent shadow-sm hover:shadow-2xl transition-all duration-300 rounded-[2rem] group h-full flex flex-col items-start relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-[4rem] -mr-8 -mt-8 transition-transform group-hover:scale-150 group-hover:bg-accent/10 duration-500"></div>
      
      <div className="w-14 h-14 bg-black text-white rounded-2xl rotate-3 group-hover:rotate-0 flex items-center justify-center mb-6 shadow-lg group-hover:bg-accent transition-all duration-300 relative z-10">
        {icon}
      </div>
      <h3 className="text-xl font-heading font-bold mb-3 text-black group-hover:text-accent transition-colors relative z-10">{title}</h3>
      <p className="text-gray-500 font-medium leading-relaxed relative z-10">{desc}</p>
    </div>
  );
};

const StepCard = ({ number, title, desc }: any) => (
  <div className="flex flex-col items-center text-center max-w-sm mx-auto group">
    <div className="relative mb-8">
       <div className="w-24 h-24 rounded-full border-4 border-black bg-white flex items-center justify-center text-3xl font-heading font-extrabold text-black relative z-10 group-hover:scale-110 transition-transform duration-300 group-hover:border-accent group-hover:text-accent">
         {number}
       </div>
       <div className="absolute top-2 left-2 w-24 h-24 rounded-full bg-highlight -z-0"></div>
    </div>
    <h3 className="text-2xl font-heading font-bold mb-3 text-black">{title}</h3>
    <p className="text-gray-500 font-medium">{desc}</p>
  </div>
);

export const Home: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const features = [
    { title: "Builds Confidence", desc: "Speaking on camera builds lifelong self-assurance.", icon: <Mic size={24} /> },
    { title: "Enhances Creativity", desc: "Encourages original thought away from passive consumption.", icon: <Star size={24} /> },
    { title: "Reduces Screen Time", desc: "Active creation replaces passive scrolling.", icon: <Clock size={24} /> },
    { title: "Safe & Supportive", desc: "Moderated content ensuring a positive environment.", icon: <Shield size={24} /> },
    { title: "Competitions & Awards", desc: "Monthly prizes and certificates for every participant.", icon: <Trophy size={24} /> },
    { title: "Professional Quality", desc: "Turn stories into lasting digital memories.", icon: <Video size={24} /> },
    { title: "Parent Friendly", desc: "Tools for educators and parents to track growth.", icon: <Users size={24} /> }
  ];

  return (
    <div className="bg-white overflow-x-hidden font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        {/* Abstract Leaf Motifs */}
        <div className="absolute top-20 right-0 lg:right-20 w-[600px] h-[400px] bg-red-50 rounded-tl-[100px] rounded-br-[200px] -z-10 transform rotate-12 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 border-[40px] border-yellow-50 rounded-full blur-2xl -z-10 opacity-60"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in-up shadow-xl">
             <Sparkles size={14} className="text-highlight" /> Official Studio Platform
          </div>

          <h1 className="text-6xl md:text-8xl font-heading font-extrabold text-black mb-8 leading-[0.9] tracking-tighter animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Small Voices.<br/>
            <span className="text-accent relative inline-block">
               Big Dreams
               <Leaf className="absolute -top-8 -right-12 text-highlight transform rotate-45" size={64} fill="currentColor" />
            </span>.
          </h1>

          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-gray-500 font-medium mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            The professional storytelling studio for kids. We turn imagination into confidence through competitions, AI tools, and awards.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/register">
              <Button size="lg" variant="primary" className="min-w-[200px] text-lg">Start Creating</Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="min-w-[200px] text-lg">Watch Stories</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROP */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-black rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-full h-full bg-accent opacity-10 rounded-bl-full transform translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
                 <div>
                    <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6 leading-tight">
                       Ignite Their <span className="text-highlight">Inner Genius</span>
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                       Story Seed Studio isn't just an app. It's a stage. In a world of passive scrolling, we give children the microphone.
                    </p>
                    <div className="space-y-4">
                       {["Confidence Building", "Creative Expression", "Digital Safety"].map((item, i) => (
                          <div key={i} className="flex items-center gap-4">
                             <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white">
                                <CheckCircle size={16} />
                             </div>
                             <span className="text-white font-bold text-xl">{item}</span>
                          </div>
                       ))}
                    </div>
                 </div>
                 <div className="relative">
                    <div className="aspect-square rounded-[2rem] overflow-hidden border-8 border-white/10 shadow-2xl relative">
                       <img src="https://images.unsplash.com/photo-1516627145497-ae696335096c?auto=format&fit=crop&w=800&q=80" alt="Kid Storytelling" className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 w-full">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                                   <Play fill="white" size={16} className="text-white" />
                                </div>
                                <div className="text-white">
                                   <div className="text-xs uppercase font-bold text-highlight">Featured Story</div>
                                   <div className="font-bold">The Magic Robot</div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-24 bg-softgrey relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-accent font-extrabold uppercase tracking-widest text-sm block mb-2">The Process</span>
            <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-black">How It Works</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
             <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gray-200 border-t-2 border-dashed border-gray-300 z-0"></div>
            <StepCard number="1" title="Create" desc="Use our Story Genie or your own imagination to craft a tale." />
            <StepCard number="2" title="Record" desc="Film your performance. Keep it raw or make it theatrical!" />
            <StepCard number="3" title="Shine" desc="Upload to the studio, get votes, and win prestige." />
          </div>
        </div>
      </section>

      {/* 4. ACTIVE COMPETITIONS */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                 <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-black mb-2">Live Competitions</h2>
                 <p className="text-gray-500 font-medium">Join a challenge and showcase your talent.</p>
              </div>
              <Link to="/gallery">
                 <Button variant="outline" className="gap-2">View All <ArrowRight size={18} /></Button>
              </Link>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              {/* Featured Card */}
              <div className="bg-accent rounded-[2.5rem] p-10 text-white relative overflow-hidden group hover:shadow-2xl hover:shadow-accent/40 transition-all duration-300">
                 <div className="absolute -right-20 -top-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl group-hover:scale-110 transition-transform"></div>
                 <div className="relative z-10">
                    <div className="bg-white text-accent font-bold px-4 py-1.5 rounded-full inline-block text-sm mb-6">ENDING SOON</div>
                    <h3 className="text-4xl font-heading font-extrabold mb-4">Jungle Adventure</h3>
                    <p className="text-white/80 text-lg mb-8 font-medium">Theme: Nature & Animals • Ages: 5-8</p>
                    
                    <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/20 mb-8 flex items-center justify-between">
                       <div className="text-center">
                          <div className="text-3xl font-bold">04</div>
                          <div className="text-xs uppercase opacity-70">Days</div>
                       </div>
                       <div className="w-px h-10 bg-white/20"></div>
                       <div className="text-center">
                          <div className="text-3xl font-bold">12</div>
                          <div className="text-xs uppercase opacity-70">Hours</div>
                       </div>
                       <div className="w-px h-10 bg-white/20"></div>
                       <div className="text-center">
                          <div className="text-3xl font-bold">45</div>
                          <div className="text-xs uppercase opacity-70">Mins</div>
                       </div>
                    </div>
                    
                    <Link to="/register">
                       <Button variant="black" className="w-full">Enter Competition</Button>
                    </Link>
                 </div>
              </div>

              {/* Secondary Card */}
              <div className="bg-softgrey rounded-[2.5rem] p-10 border-2 border-transparent hover:border-black transition-all relative group flex flex-col justify-center">
                 <div className="mb-auto">
                    <div className="bg-black text-white font-bold px-4 py-1.5 rounded-full inline-block text-sm mb-6">UPCOMING</div>
                    <h3 className="text-4xl font-heading font-extrabold mb-4 text-black">Space Explorers</h3>
                    <p className="text-gray-500 text-lg font-medium">Theme: Science Fiction • Ages: 9-12</p>
                 </div>
                 
                 <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <p className="italic text-gray-500 font-medium">"Imagination will take you everywhere."</p>
                 </div>
                 
                 <div className="mt-8">
                    <Button variant="outline" className="w-full">Get Notified</Button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <div className="w-20 h-2 bg-accent mx-auto rounded-full mb-6"></div>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-black">The Studio Advantage</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={i} loading={loading} {...f} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};