
import React, { useState } from 'react';
import Header from './components/Header';
import ThumbnailGrid from './components/ThumbnailGrid';
import { generateThumbnails } from './services/geminiService';
import { ThumbnailData } from './types';

const App: React.FC = () => {
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [thumbnails, setThumbnails] = useState<ThumbnailData[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!description.trim()) {
      setError('দয়া করে ভিডিওর ডেসক্রিপশন লিখুন!');
      return;
    }

    setError(null);
    setIsGenerating(true);
    try {
      const results = await generateThumbnails(description);
      setThumbnails(results);
    } catch (err) {
      console.error(err);
      setError('থাম্বনেল জেনারেট করতে সমস্যা হয়েছে। আবার চেষ্টা করো!');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 selection:bg-banana selection:text-black">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-banana blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow flex flex-col items-center px-4 w-full">
          <div className="w-full max-w-4xl bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-6 md:p-8 rounded-3xl shadow-2xl">
            <textarea
              className="w-full h-48 md:h-64 bg-slate-900 text-white p-6 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-banana focus:border-banana outline-none transition-all resize-none text-lg leading-relaxed placeholder:text-slate-600 font-hindi"
              placeholder="এখানে তোমার YouTube ভিডিওর পুরো ডেসক্রিপশন পেস্ট করো..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            
            {error && (
              <p className="mt-4 text-red-400 font-medium text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">
                {error}
              </p>
            )}

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`mt-6 w-full py-4 px-8 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-lg transition-all duration-300 transform active:scale-95 ${
                isGenerating 
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                  : 'bg-banana text-black hover:bg-white hover:shadow-banana/20'
              }`}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  বিশ্লেষণ করা হচ্ছে...
                </>
              ) : (
                <>
                  থাম্বনেল জেনারেট করো 🚀
                </>
              )}
            </button>
          </div>

          <ThumbnailGrid thumbnails={thumbnails} isGenerating={isGenerating} />
        </main>

        <footer className="w-full py-12 px-4 border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm text-center">
          <p className="text-slate-500 font-medium">
            Made with ❤️ using Google AI Studio
          </p>
          <div className="mt-4 flex justify-center">
             <span className="inline-flex items-center gap-2 px-4 py-2 bg-banana/10 border border-banana/20 rounded-full text-banana text-xs font-bold tracking-wider uppercase">
               <span className="w-2 h-2 rounded-full bg-banana animate-pulse"></span>
               Powered by Nano Banana
             </span>
          </div>
        </footer>
      </div>

      {/* Floating Nano Banana Badge */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none sm:pointer-events-auto">
        <div className="group relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-banana to-yellow-600 rounded-full blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative px-4 py-2 bg-slate-900 border border-slate-700 rounded-full flex items-center gap-2 shadow-2xl">
            <span className="text-lg">🍌</span>
            <span className="text-xs font-bold text-white whitespace-nowrap">Nano Banana</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
