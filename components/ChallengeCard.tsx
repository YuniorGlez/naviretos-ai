
import React from 'react';
import { Challenge } from '../types';

interface Props {
  challenge: Challenge;
  onFeedback: (liked: boolean) => void;
}

const ChallengeCard: React.FC<Props> = ({ challenge, onFeedback }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto">
      <div className="glass-card w-full rounded-[3rem] overflow-hidden flex flex-col min-h-[450px] border-2 border-white/10 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all animate-in fade-in zoom-in duration-500">
        {/* Decorative corner icon */}
        <div className="absolute top-6 right-6 opacity-10 pointer-events-none">
          <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 24 24">
             <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
        
        <div className="pt-8 pb-4 text-center">
          <span className="text-white text-[10px] font-black uppercase tracking-[0.2em] bg-red-600 px-4 py-1.5 rounded-full shadow-lg">
            {challenge.category}
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center p-8 text-center">
          <p className="text-2xl md:text-3xl font-bold leading-snug text-white mb-8 drop-shadow-md">
            {challenge.text}
          </p>
          
          <div className="w-full space-y-3 bg-black/20 p-5 rounded-[2rem] border border-white/5">
            <p className="text-[10px] text-yellow-500 uppercase tracking-widest font-black">Si fallas el reto...</p>
            <p className="text-sm italic text-blue-100 font-medium">
              "{challenge.punishmentSuggestion}"
            </p>
          </div>
        </div>

        <div className="p-8 bg-gradient-to-t from-white/5 to-transparent">
          <div className="flex justify-between items-center gap-6">
            <button 
              onClick={() => onFeedback(false)}
              className="flex-1 group flex flex-col items-center py-4 rounded-3xl hover:bg-red-500/10 transition-colors active:scale-90"
            >
              <div className="w-14 h-14 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                👎
              </div>
              <span className="text-[10px] mt-2 text-gray-400 font-bold uppercase">Meh...</span>
            </button>

            <div className="h-12 w-px bg-white/10"></div>

            <button 
              onClick={() => onFeedback(true)}
              className="flex-1 group flex flex-col items-center py-4 rounded-3xl hover:bg-green-500/10 transition-colors active:scale-90"
            >
              <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                👍
              </div>
              <span className="text-[10px] mt-2 text-green-400 font-bold uppercase">¡Brutal!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeCard;
