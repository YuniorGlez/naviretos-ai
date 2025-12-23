
import React, { useState, useEffect } from 'react';
import { Category, GameConfig, GameMode } from '../types';
import { CATEGORY_DESCRIPTIONS, GAME_MODE_INFO } from '../constants';

interface Props {
  onStart: (config: GameConfig) => void;
}

const SetupForm: React.FC<Props> = ({ onStart }) => {
  const [mode, setMode] = useState<GameMode>(GameMode.Navidad);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [intensity, setIntensity] = useState(5);
  const [participants, setParticipants] = useState(2);

  // Sync categories when mode changes
  useEffect(() => {
    setSelectedCategories(GAME_MODE_INFO[mode].defaultCategories);
  }, [mode]);

  const toggleCategory = (cat: Category) => {
    if (selectedCategories.includes(cat)) {
      if (selectedCategories.length > 1) {
        setSelectedCategories(selectedCategories.filter(c => c !== cat));
      }
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({
      mode,
      categories: selectedCategories,
      intensity,
      participants
    });
  };

  const getIntensityLabel = () => {
    if (intensity <= 3) return "Divertido y ligero";
    if (intensity <= 6) return "Piques y risas";
    if (intensity <= 8) return "Atrevido y picante";
    return "¡Solo para valientes! 🔥";
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 rounded-[2.5rem] mx-4 animate-fade-in w-full max-w-lg mb-20 overflow-y-auto max-h-[85vh] hide-scrollbar shadow-2xl">
      <h2 className="text-xl font-bold mb-6 text-center text-white flex items-center justify-center gap-2">
        <span>⚙️</span> Ajustes de Partida
      </h2>
      
      {/* Game Mode Selection */}
      <div className="mb-8">
        <label className="block text-[10px] uppercase font-bold mb-3 text-red-400 tracking-widest text-center">Modo de Juego</label>
        <div className="grid grid-cols-2 gap-3">
          {(Object.values(GameMode) as GameMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`p-4 rounded-3xl flex flex-col items-center justify-center transition-all border-2 ${
                mode === m 
                  ? 'bg-red-600 border-yellow-400 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)] scale-105 z-10' 
                  : 'bg-white/5 border-white/10 text-gray-400 opacity-60'
              }`}
            >
              <span className="text-3xl mb-1">{GAME_MODE_INFO[m].icon}</span>
              <span className="text-[10px] font-black uppercase tracking-tighter">{m}</span>
            </button>
          ))}
        </div>
        <p className="text-center text-[11px] text-blue-200 mt-3 font-medium">{GAME_MODE_INFO[mode].description}</p>
      </div>

      <div className="mb-8">
        <label className="block text-[10px] uppercase font-bold mb-3 text-red-400 tracking-widest text-center">Categorías de Retos</label>
        <div className="grid grid-cols-1 gap-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar bg-black/10 rounded-2xl p-2 border border-white/5">
          {Object.values(Category).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={`p-3 rounded-2xl text-left transition-all border ${
                selectedCategories.includes(cat) 
                  ? 'bg-green-600/40 text-white border-green-400 shadow-inner' 
                  : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="font-bold text-sm flex items-center justify-between">
                {cat}
                {selectedCategories.includes(cat) && <span className="text-green-400">✓</span>}
              </div>
              <div className="text-[10px] opacity-70 leading-tight mt-0.5">{CATEGORY_DESCRIPTIONS[cat]}</div>
            </button>
          ))}
        </div>
        <div className="mt-2 text-center">
           <span className="text-[9px] text-white/30 animate-bounce block">⬇ Desliza para ver más categorías ⬇</span>
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-[10px] uppercase font-bold mb-1 text-red-400 tracking-widest text-center">
          Nivel de Intensidad: <span className="text-yellow-400 font-black">{intensity}</span>
        </label>
        <div className="text-center mb-3">
           <span className="text-[10px] text-blue-100 italic bg-white/5 px-3 py-1 rounded-full border border-white/10">
             {getIntensityLabel()}
           </span>
        </div>
        <div className="px-4">
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={intensity} 
            onChange={(e) => setIntensity(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
          <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-bold">
            <span>SUAVE 🍪</span>
            <span>ATREVIDO 🔥</span>
          </div>
        </div>
      </div>

      <div className="mb-10 text-center">
        <label className="block text-[10px] uppercase font-bold mb-4 text-red-400 tracking-widest">Participantes</label>
        <div className="flex items-center justify-center space-x-8">
          <button 
            type="button"
            onClick={() => setParticipants(Math.max(1, participants - 1))}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-2xl border border-white/20 active:bg-white/20 active:scale-90 transition-all"
          >-</button>
          <span className="text-5xl font-black text-white">{participants}</span>
          <button 
            type="button"
            onClick={() => setParticipants(participants + 1)}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-2xl border border-white/20 active:bg-white/20 active:scale-90 transition-all"
          >+</button>
        </div>
      </div>

      <button 
        type="submit"
        className="w-full py-5 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-[2rem] font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
      >
        <span>🎁 Repartir Retos</span>
      </button>
    </form>
  );
};

export default SetupForm;
