import React, { useState, useEffect } from 'react';
import { Play, Heart, Share2, Search, X, Leaf } from 'lucide-react';
import { Shimmer } from '../components/Shimmer';

const MOCK_STORIES = [
  { id: '1', title: 'The Magical Tree', child: 'Aarav', age: 7, category: 'Nature', thumbnail: 'https://images.unsplash.com/photo-1518531933037-9a847e0f3886?auto=format&fit=crop&w=500&q=80', votes: 124 },
  { id: '2', title: 'Moon Rocket', child: 'Sara', age: 9, category: 'Space', thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500&q=80', votes: 89 },
  { id: '3', title: 'My Pet Dino', child: 'Vihaan', age: 5, category: 'Fantasy', thumbnail: 'https://images.unsplash.com/photo-1552596818-842279188172?auto=format&fit=crop&w=500&q=80', votes: 156 },
  { id: '4', title: 'The Lost Key', child: 'Zara', age: 8, category: 'Mystery', thumbnail: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=500&q=80', votes: 45 },
  { id: '5', title: 'Super Mom', child: 'Ishaan', age: 6, category: 'Family', thumbnail: 'https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?auto=format&fit=crop&w=500&q=80', votes: 203 },
  { id: '6', title: 'Rainy Day Fun', child: 'Diya', age: 7, category: 'Nature', thumbnail: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=500&q=80', votes: 78 },
];

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedStory, setSelectedStory] = useState<any | null>(null);

  const categories = ['All', 'Nature', 'Space', 'Fantasy', 'Family', 'Mystery'];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredStories = filter === 'All' 
    ? MOCK_STORIES 
    : MOCK_STORIES.filter(s => s.category === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Lightbox */}
      {selectedStory && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in">
            <button 
               onClick={() => setSelectedStory(null)} 
               className="absolute top-8 right-8 text-white hover:text-accent transition-colors z-50 bg-white/10 p-3 rounded-full hover:bg-white/20"
            >
               <X size={32} />
            </button>
            <div className="bg-black w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl relative animate-zoom-in ring-1 ring-white/10">
               <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center p-8">
                     <p className="mb-6 text-2xl text-gray-500 font-bold">Simulated Player</p>
                     <h3 className="text-5xl font-heading font-extrabold mb-4 text-white">{selectedStory.title}</h3>
                     <div className="w-16 h-2 bg-accent mx-auto rounded-full mb-8"></div>
                     <button className="bg-accent px-10 py-4 rounded-full font-bold text-white hover:bg-white hover:text-black transition-all duration-300 shadow-xl shadow-accent/20 hover:scale-105 flex items-center gap-3 mx-auto text-lg">
                        <Play size={24} fill="currentColor" /> Play Video
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* Header */}
      <div className="bg-white py-24 relative overflow-hidden border-b border-gray-100">
         <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-bl-[10rem] -z-0"></div>
         
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
             <div>
               <div className="flex items-center gap-2 mb-4">
                  <div className="bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase">Showcase</div>
                  <div className="h-px w-12 bg-black"></div>
               </div>
               <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-black mb-0">Gallery.</h1>
             </div>
             <p className="text-xl text-gray-500 max-w-md font-medium text-right md:text-left">
                The hall of fame for small voices with big imaginations.
             </p>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-20 bg-white/95 backdrop-blur z-30 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex overflow-x-auto space-x-2 w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap border-2 ${
                  filter === cat 
                    ? 'bg-black text-white border-black' 
                    : 'bg-transparent text-gray-500 border-transparent hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search stories..." 
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-100 focus:outline-none focus:border-black text-sm font-medium transition-all bg-softgrey focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {loading ? (
             Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 h-96 p-4">
                   <Shimmer className="w-full h-48 rounded-2xl mb-4" />
                   <Shimmer className="h-8 w-3/4 rounded mb-2" />
                   <Shimmer className="h-4 w-1/2 rounded" />
                </div>
             ))
          ) : (
             filteredStories.map((story) => (
                <div 
                  key={story.id} 
                  className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 border-2 border-gray-100 hover:border-black cursor-pointer"
                  onClick={() => setSelectedStory(story)}
                >
                  {/* Thumbnail */}
                  <div className="aspect-[4/3] relative overflow-hidden bg-black">
                    <img 
                      src={story.thumbnail} 
                      alt={story.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                       <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white transform scale-50 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                          <Play size={32} fill="currentColor" className="ml-1" />
                       </div>
                    </div>
                    
                    <div className="absolute top-4 left-4">
                       <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-black border border-white/20 uppercase tracking-wide">
                          {story.category}
                       </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-xl text-black truncate mb-1 group-hover:text-accent transition-colors">{story.title}</h3>
                    <p className="text-sm text-gray-500 font-medium mb-5">by {story.child} • {story.age} yrs</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-softgrey px-3 py-1.5 rounded-full group-hover:bg-red-50 transition-colors">
                        <Heart size={16} className={`transition-colors ${story.votes > 100 ? 'fill-accent text-accent' : 'text-gray-400'}`} />
                        <span className="text-sm font-bold text-black">{story.votes}</span>
                      </div>
                      <button className="text-gray-400 hover:text-black transition-colors p-2 hover:bg-gray-100 rounded-full">
                        <Share2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};