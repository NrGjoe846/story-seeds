import React from 'react';
import { Button } from '../components/Button';
import { Trophy, Video, MessageCircle, BarChart, Settings, Plus, Leaf } from 'lucide-react';

const DashboardCard = ({ value, label, icon, accentColor }: any) => (
  <div className="bg-white p-8 rounded-[2rem] border-2 border-gray-100 shadow-sm hover:shadow-xl hover:border-black transition-all group">
    <div className="flex justify-between items-start mb-6">
      <div className={`p-4 rounded-2xl ${accentColor} text-black group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </div>
    <div className="text-4xl font-heading font-extrabold text-black mb-2">{value}</div>
    <div className="text-sm font-bold text-gray-400 uppercase tracking-wide">{label}</div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-softgrey py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-black text-white rounded-[2.5rem] p-10 mb-12 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-20 rounded-full blur-[80px] -mr-10 -mt-10"></div>
           <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-heading font-extrabold mb-2">Hello, Sandhiya!</h1>
            <p className="text-gray-400 font-medium">Welcome to your studio dashboard.</p>
          </div>
          <div className="flex gap-4 relative z-10">
             <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black hover:border-white">
                <Settings size={18} className="mr-2" /> Settings
             </Button>
             <Button variant="primary" className="shadow-none">
                <Plus size={18} className="mr-2" /> New Story
             </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <DashboardCard value="12" label="Stories" icon={<Video size={24} />} accentColor="bg-blue-100" />
          <DashboardCard value="2.4k" label="Total Votes" icon={<Trophy size={24} />} accentColor="bg-yellow-100" />
          <DashboardCard value="86" label="Comments" icon={<MessageCircle size={24} />} accentColor="bg-purple-100" />
          <DashboardCard value="#5" label="Rank" icon={<BarChart size={24} />} accentColor="bg-green-100" />
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Recent Stories */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] border-2 border-gray-100 shadow-sm overflow-hidden p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-heading font-extrabold text-2xl text-black">Your Portfolio</h3>
              <a href="#" className="text-sm text-black font-bold border-b-2 border-accent hover:text-accent transition-colors">View All</a>
            </div>
            
            <div className="space-y-4">
              {[
                { title: "The Magical Tree", date: "2 days ago", votes: 124, status: "Live" },
                { title: "My Pet Dino", date: "1 week ago", votes: 156, status: "Live" },
                { title: "Under the Ocean", date: "2 weeks ago", votes: 45, status: "Ended" }
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl hover:bg-gray-50 transition-colors flex items-center justify-between border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-black rounded-xl overflow-hidden relative">
                       {/* Placeholder img */}
                       <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black"></div>
                    </div>
                    <div>
                       <h4 className="font-bold text-lg text-black">{item.title}</h4>
                       <p className="text-xs font-bold text-gray-400 uppercase">{item.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                       <div className="font-extrabold text-accent text-lg">{item.votes}</div>
                       <div className="text-xs text-gray-400 font-bold uppercase">Votes</div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase ${
                       item.status === 'Live' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                       {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Sidebar */}
          <div className="space-y-8">
             <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 shadow-sm text-center relative overflow-hidden">
                <div className="absolute top-0 w-full h-24 bg-gradient-to-b from-accent/10 to-transparent"></div>
                <div className="w-28 h-28 bg-white p-1.5 rounded-full mx-auto relative z-10 mb-4 border-4 border-white shadow-lg">
                   <div className="w-full h-full bg-gray-200 rounded-full overflow-hidden">
                     {/* Img placeholder */}
                   </div>
                   <div className="absolute bottom-1 right-1 bg-highlight p-1.5 rounded-full border-2 border-white">
                      <Leaf size={14} className="text-black" />
                   </div>
                </div>
                <h3 className="font-heading font-extrabold text-xl text-black">Ananya Sharma</h3>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-6">Rising Star • Level 3</p>
                
                <div className="w-full bg-gray-100 rounded-full h-3 mb-2 overflow-hidden">
                   <div className="bg-accent h-full rounded-full" style={{ width: '70%' }}></div>
                </div>
                <div className="flex justify-between text-xs font-bold text-gray-400 mb-6">
                   <span>XP Progress</span>
                   <span>700 / 1000</span>
                </div>
                <Button variant="outline" className="w-full border-gray-200">Edit Profile</Button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};