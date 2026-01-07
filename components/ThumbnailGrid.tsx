
import React from 'react';
import ThumbnailCard from './ThumbnailCard';
import { ThumbnailData } from '../types';

interface ThumbnailGridProps {
  thumbnails: ThumbnailData[];
  isGenerating: boolean;
}

const ThumbnailGrid: React.FC<ThumbnailGridProps> = ({ thumbnails, isGenerating }) => {
  if (isGenerating) {
    return (
      <div className="mt-12 w-full max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-slate-800 aspect-video rounded-2xl border border-slate-700 flex flex-col">
              <div className="flex-1 bg-slate-700/50 rounded-t-2xl"></div>
              <div className="h-20 p-4 space-y-2">
                <div className="h-10 bg-slate-700/50 rounded-xl"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="text-banana font-bold animate-pulse text-lg">
            এআই তোমার জন্য ম্যাজিক তৈরি করছে... 🎨✨
          </p>
          <p className="text-slate-500 mt-2">৩টি ভিন্ন স্টাইলের থাম্বনেল জেনারেট করা হচ্ছে</p>
        </div>
      </div>
    );
  }

  if (thumbnails.length === 0) return null;

  return (
    <div className="mt-12 w-full max-w-6xl mx-auto px-4 pb-24">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          জেনারেট করা থাম্বনেল <span className="text-banana">({thumbnails.length})</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {thumbnails.map((thumb) => (
          <ThumbnailCard key={thumb.id} thumbnail={thumb} />
        ))}
      </div>
    </div>
  );
};

export default ThumbnailGrid;
