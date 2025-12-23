
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 text-center">
      <h1 className="festive-font text-5xl md:text-6xl text-red-500 drop-shadow-lg mb-1">
        NaviRetos AI
      </h1>
      <p className="text-blue-200 text-sm font-light tracking-widest uppercase">
        La magia de los retos navideños
      </p>
      <div className="flex justify-center mt-2 space-x-2">
        <span className="text-yellow-400">✨</span>
        <span className="text-white">❄️</span>
        <span className="text-green-400">🎄</span>
      </div>
    </header>
  );
};

export default Header;
