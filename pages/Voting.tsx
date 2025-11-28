import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Trophy, AlertCircle, Play, Heart, ThumbsUp, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ACTIVE_ENTRIES = [
  { id: 1, title: 'The Lost Robot', child: 'Arjun', age: 8, votes: 420, progress: 85, img: 'https://images.unsplash.com/photo-1596464716127-f9a86255b613?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'Magic Garden', child: 'Sia', age: 6, votes: 380, progress: 78, img: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?auto=format&fit=crop&w=400&q=80' },
  { id: 3, title: 'Space Jam', child: 'Rohan', age: 10, votes: 310, progress: 65, img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80' },
];

const LEADERBOARD = [
  { rank: 1, title: 'Super Mom', child: 'Ishaan', votes: 203 },
  { rank: 2, title: 'My Pet Dino', child: 'Vihaan', votes: 156 },
  { rank: 3, title: 'The Magical Tree', child: 'Aarav', votes: 124 },
  { rank: 4, title: 'Moon Rocket', child: 'Sara', votes: 89 },
  { rank: 5, title: 'Rainy Day Fun', child: 'Diya', votes: 78 },
];

export const Voting: React.FC = () => {
  const [voted, setVoted] = useState<number | null>(null);

  const handleVote = (id: number) => {
    setVoted(id);
  };

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-black mb-4">Vote & Win</h1>
          <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">
             Help the best stories bloom. The community's choice wins the monthly Studio Award.
          </p>
        </div>

        {/* Voting Rules Banner */}
        <div className="bg-black text-white rounded-[2rem] p-8 mb-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
           <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-accent rounded-full opacity-50 blur-2xl"></div>
          <div className="flex items-start gap-5 relative z-10">
            <div className="bg-white/10 p-4 rounded-xl text-highlight">
               <AlertCircle size={32} />
            </div>
            <div>
              <h3 className="font-bold font-heading text-xl mb-2">Studio Rules</h3>
              <ul className="text-sm text-gray-400 space-y-1 font-medium">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div>Login required for fairness.</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div>One vote per story/day.</li>
              </ul>
            </div>
          </div>
          <Link to="/login" className="relative z-10">
             <Button variant="secondary" className="font-bold">Login to Vote</Button>
          </Link>
        </div>

        {/* Trending Section */}
        <div className="mb-24">
           <h2 className="text-3xl font-heading font-extrabold text-black mb-8 flex items-center gap-3">
              <div className="bg-accent p-2 rounded-lg text-white"><Heart size={20} fill="currentColor" /></div>
              Trending Stories
           </h2>
           
           <div className="grid md:grid-cols-3 gap-8">
              {ACTIVE_ENTRIES.map((entry) => (
                 <div key={entry.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg border-2 border-gray-100 hover:border-accent transition-all duration-300 group">
                    <div className="relative h-56 bg-black">
                       <img src={entry.img} alt={entry.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                       <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-white">
                          #{entry.id + 100}
                       </div>
                    </div>
                    <div className="p-8">
                       <div className="flex justify-between items-start mb-6">
                          <div>
                             <h3 className="font-bold text-2xl text-black leading-none mb-1">{entry.title}</h3>
                             <p className="text-gray-500 font-medium text-sm">{entry.child}, {entry.age} yrs</p>
                          </div>
                       </div>
                       
                       {/* Progress */}
                       <div className="mb-8">
                          <div className="flex justify-between text-xs font-extrabold uppercase tracking-wide text-gray-400 mb-2">
                             <span className="text-black">{entry.votes} Votes</span>
                             <span>Target: 500</span>
                          </div>
                          <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                             <div className="h-full bg-accent rounded-full" style={{ width: `${entry.progress}%` }}></div>
                          </div>
                       </div>
                       
                       <Button 
                          variant={voted === entry.id ? 'black' : 'primary'}
                          className={`w-full gap-2 ${voted === entry.id ? 'bg-green-600 border-green-600' : ''}`} 
                          onClick={() => handleVote(entry.id)}
                          disabled={voted === entry.id}
                       >
                          {voted === entry.id ? 'Voted' : <><ThumbsUp size={18} /> Cast Vote</>}
                       </Button>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* Leaderboard */}
        <div>
           <h2 className="text-3xl font-heading font-extrabold text-black mb-8 flex items-center gap-3">
              <div className="bg-highlight p-2 rounded-lg text-black"><Trophy size={20} fill="currentColor" /></div>
              Leaderboard
           </h2>
           
           <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 border-gray-100">
             <div className="grid grid-cols-12 bg-black text-white py-5 px-8 text-sm font-extrabold uppercase tracking-widest">
                <div className="col-span-2 md:col-span-1">#</div>
                <div className="col-span-6 md:col-span-6">Story</div>
                <div className="col-span-4 md:col-span-3 text-right">Score</div>
                <div className="hidden md:block md:col-span-2"></div>
             </div>
             
             {LEADERBOARD.map((item, index) => (
               <div 
                 key={index}
                 className={`grid grid-cols-12 items-center p-6 md:p-8 border-b border-gray-100 last:border-0 hover:bg-softgrey transition-colors`}
               >
                 <div className="col-span-2 md:col-span-1 font-heading font-extrabold text-2xl text-black flex items-center">
                   {index < 3 && <Star className="text-highlight mr-2" size={16} fill="currentColor" />}
                   {item.rank}
                 </div>

                 <div className="col-span-6 md:col-span-6">
                   <h3 className="font-bold text-lg text-black">{item.title}</h3>
                   <p className="text-sm text-gray-500 font-medium">by {item.child}</p>
                 </div>

                 <div className="col-span-4 md:col-span-3 text-right">
                   <div className="text-xl font-extrabold text-accent">{item.votes}</div>
                 </div>

                 <div className="hidden md:block md:col-span-2 text-right">
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-black">Details</Button>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};