import React, { useState } from 'react';
import { Button } from '../components/Button';
import { generateStorySeed } from '../services/geminiService';
import { Sparkles, Loader2, BookOpen, AlertCircle, RefreshCcw, Leaf, Lightbulb } from 'lucide-react';
import { Tooltip } from '../components/Tooltip';

export const StoryGenie: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [age, setAge] = useState<string>('7');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateAge = (value: string): boolean => {
    const num = parseInt(value);
    if (isNaN(num) || num < 3 || num > 12) {
      setValidationError("Age must be between 3 and 12.");
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAge(val);
    if (val) validateAge(val);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    if (!validateAge(age)) return;

    setLoading(true);
    setResult(null);
    setError(null);

    const response = await generateStorySeed(topic, age);
    
    if (response.success) {
        setResult(response.content);
    } else {
        setError(response.content);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-highlight/20 rounded-full blur-3xl -z-10"></div>
          <div className="inline-flex items-center justify-center p-4 bg-black rounded-2xl text-highlight mb-6 shadow-xl transform -rotate-3">
            <Sparkles size={32} />
          </div>
          <h1 className="text-5xl font-heading font-extrabold text-black mb-4">Story Genie</h1>
          <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">
            Our AI-powered creative assistant. Enter a topic, and watch the seeds of a story grow instantly.
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-2 border-gray-100 relative">
           <div className="absolute top-0 w-full h-3 bg-gradient-to-r from-accent via-highlight to-accent"></div>
           
          <div className="p-10 md:p-16">
            {!result && !error && (
              <form onSubmit={handleGenerate} className="space-y-10">
                <div className="grid md:grid-cols-3 gap-8">
                   <div className="md:col-span-2 space-y-3">
                     <label className="block text-sm font-bold text-black uppercase tracking-wide flex items-center">
                       Story Topic <Tooltip text="Character, setting, or object" />
                     </label>
                     <input 
                       type="text" 
                       value={topic}
                       onChange={(e) => setTopic(e.target.value)}
                       placeholder="e.g. A robot who loves to cook" 
                       className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 focus:border-accent focus:ring-0 text-xl font-bold transition-all bg-softgrey focus:bg-white placeholder-gray-400"
                       required
                     />
                   </div>

                   <div className="space-y-3">
                     <label className="block text-sm font-bold text-black uppercase tracking-wide flex items-center">
                       Age <Tooltip text="Target audience (3-12)" />
                     </label>
                     <input
                       type="number"
                       min="3"
                       max="12"
                       value={age}
                       onChange={handleAgeChange}
                       className={`w-full px-6 py-5 rounded-2xl border-2 text-xl font-bold transition-all bg-softgrey focus:bg-white ${validationError ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-accent'}`}
                     />
                     {validationError && (
                       <p className="text-xs text-red-500 font-bold flex items-center gap-1">
                         <AlertCircle size={12} /> {validationError}
                       </p>
                     )}
                   </div>
                </div>

                <div className="pt-4">
                  <Button 
                    type="submit" 
                    size="lg" 
                    variant="black"
                    className="w-full flex items-center justify-center gap-3 py-5 text-lg shadow-xl shadow-black/20 hover:shadow-accent/40"
                    disabled={loading || !!validationError}
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={22} className="text-highlight" />}
                    {loading ? 'Designing Story...' : 'Generate Creative Seeds'}
                  </Button>
                </div>
              </form>
            )}

            {/* Error State */}
            {error && (
              <div className="text-center py-10 animate-fade-in-up">
                 <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-accent mx-auto mb-6 border-2 border-red-100">
                    <AlertCircle size={40} />
                 </div>
                 <h3 className="text-2xl font-bold text-black mb-3">Connection Lost</h3>
                 <p className="text-gray-500 mb-8 font-medium">{error}</p>
                 <Button onClick={() => setError(null)} variant="outline" className="gap-2">
                    <RefreshCcw size={18} /> Try Again
                 </Button>
              </div>
            )}

            {/* Results Area */}
            {result && (
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b-2 border-gray-100">
                  <div className="p-3 bg-highlight rounded-xl text-black">
                     <Lightbulb size={24} strokeWidth={2.5} />
                  </div>
                  <div>
                     <h3 className="text-2xl font-bold text-black">Your Story Seeds</h3>
                     <p className="text-sm text-gray-400 font-bold uppercase">Ready for planting</p>
                  </div>
                </div>
                
                <div 
                  className="bg-softgrey p-8 md:p-10 rounded-3xl border-2 border-gray-100 text-lg text-gray-700 leading-relaxed font-medium prose-headings:font-bold prose-headings:text-black prose-p:mb-4 prose-li:mb-2 prose-strong:text-accent"
                  dangerouslySetInnerHTML={{ __html: result }}
                />

                <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
                  <Button variant="outline" onClick={() => setResult(null)} className="px-8 border-gray-300">New Topic</Button>
                  <Button onClick={() => window.location.hash = '#/register'} variant="primary" className="px-10 shadow-xl shadow-accent/20">
                     <Leaf size={18} className="mr-2" /> Start Writing
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};