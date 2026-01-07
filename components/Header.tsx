
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-12 text-center px-4">
      <div className="inline-block p-3 rounded-2xl bg-banana/10 mb-6 animate-bounce">
        <span className="text-4xl">🍌</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
        Nano Banana <span className="text-banana">Thumbnail</span> Generator
      </h1>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
        তোমার ভিডিওর জন্য সেকেন্ডে প্রফেশনাল থাম্বনেল! শুধু ডেসক্রিপশন দাও, বাকিটা আমরা দেখছি।
      </p>
    </header>
  );
};

export default Header;
