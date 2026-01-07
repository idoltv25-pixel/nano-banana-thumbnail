
import React from 'react';
import { ThumbnailData } from '../types';

interface ThumbnailCardProps {
  thumbnail: ThumbnailData;
}

const ThumbnailCard: React.FC<ThumbnailCardProps> = ({ thumbnail }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = thumbnail.url;
    link.download = `youtube-thumbnail-${thumbnail.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-xl group transition-all duration-300 hover:border-banana/50">
      <div className="aspect-video relative overflow-hidden bg-slate-900">
        <img 
          src={thumbnail.url} 
          alt="Generated Thumbnail" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <p className="text-xs text-slate-300 line-clamp-2 italic">
            {thumbnail.prompt}
          </p>
        </div>
      </div>
      <div className="p-4">
        <button
          onClick={handleDownload}
          className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-banana hover:text-black text-white font-bold py-3 px-4 rounded-xl transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Download
        </button>
      </div>
    </div>
  );
};

export default ThumbnailCard;
