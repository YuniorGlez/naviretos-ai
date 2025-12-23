
"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameConfig, Feedback, Challenge, GamePhase } from '@/types';
import Header from '@/components/Header';
import SetupForm from '@/components/SetupForm';
import ChallengeCard from '@/components/ChallengeCard';
import { generateChallenges } from '@/services/geminiService';

export default function Home() {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.Setup);
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedbackHistory, setFeedbackHistory] = useState<Feedback[]>([]);
  const [isLoadingNext, setIsLoadingNext] = useState(false);
  const [score, setScore] = useState(0);

  const requestedBatchIndices = useRef<Set<number>>(new Set());

  // Track all unique texts ever shown to prevent duplicates
  const allShownTexts = useRef<string[]>([]);

  const fetchBatch = useCallback(async (currentConfig: GameConfig, history: Feedback[]) => {
    setIsLoadingNext(true);
    try {
      const newChallenges = await generateChallenges(currentConfig, history, allShownTexts.current);
      // Filter out any duplicates just in case
      const uniqueNew = newChallenges.filter(c => !allShownTexts.current.includes(c.text));
      setChallenges(prev => [...prev, ...uniqueNew]);
      uniqueNew.forEach(c => allShownTexts.current.push(c.text));
    } catch (error) {
      console.error("Batch fetch failed", error);
    } finally {
      setIsLoadingNext(false);
    }
  }, []);

  const handleStartGame = async (gameConfig: GameConfig) => {
    setConfig(gameConfig);
    setPhase(GamePhase.Loading);
    setScore(0);
    setCurrentIndex(0);
    setChallenges([]);
    allShownTexts.current = [];
    requestedBatchIndices.current = new Set();
    
    const initialChallenges = await generateChallenges(gameConfig, [], []);
    setChallenges(initialChallenges);
    initialChallenges.forEach(c => allShownTexts.current.push(c.text));
    setPhase(GamePhase.Playing);
  };

  const increaseIntensity = () => {
    if (config && config.intensity < 10) {
      const newConfig = { ...config, intensity: config.intensity + 1 };
      setConfig(newConfig);
      fetchBatch(newConfig, feedbackHistory);
    }
  };

  const handleFeedback = (liked: boolean) => {
    if (!config) return;

    const currentChallenge = challenges[currentIndex];
    if (!currentChallenge) return;

    const newFeedback: Feedback = {
      challengeId: currentChallenge.id,
      liked,
      category: currentChallenge.category,
      text: currentChallenge.text
    };

    if (liked) setScore(s => s + 10);

    const updatedHistory = [...feedbackHistory, newFeedback];
    setFeedbackHistory(updatedHistory);

    const threshold = challenges.length - 1;
    if (currentIndex >= threshold - 1 && !isLoadingNext) {
      fetchBatch(config, updatedHistory);
    }

    setCurrentIndex(prev => prev + 1);
  };

  const restart = () => {
    setPhase(GamePhase.Setup);
    setChallenges([]);
    setCurrentIndex(0);
    setFeedbackHistory([]);
    setScore(0);
    allShownTexts.current = [];
    requestedBatchIndices.current = new Set();
  };

  return (
    <div className="snow-bg min-h-screen flex flex-col pb-64 overflow-x-hidden">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center relative px-4">
        {phase === GamePhase.Setup && (
          <div className="absolute top-0 right-4 animate-spin-slow opacity-30 hover:opacity-100 transition-opacity">
            <button className="p-2 text-white/50" onClick={() => {}}>
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
               </svg>
            </button>
          </div>
        )}

        {phase === GamePhase.Setup && (
          <SetupForm onStart={handleStartGame} />
        )}

        {phase === GamePhase.Loading && (
          <div className="flex flex-col items-center space-y-8 animate-pulse p-10 text-center">
            <div className="relative">
               <div className="absolute inset-0 bg-red-600 blur-2xl opacity-40 rounded-full animate-ping"></div>
               <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center text-5xl relative z-10 shadow-2xl">
                 🎁
               </div>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-black text-white festive-font tracking-widest uppercase">
                Preparando la Magia...
              </p>
              <p className="text-sm text-blue-200 font-medium">Buscando los mejores retos en el saco de Santa.</p>
            </div>
          </div>
        )}

        {phase === GamePhase.Playing && challenges[currentIndex] && (
          <div className="w-full flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-4 mb-2">
               <div className="glass-card px-6 py-2 rounded-full text-[12px] font-black text-red-400 border-red-500/30 flex items-center gap-1.5 tracking-widest shadow-lg">
                 <span className="text-sm">🔥</span> NIVEL: {config?.intensity}
               </div>
            </div>
            
            <ChallengeCard 
              challenge={challenges[currentIndex]} 
              onFeedback={handleFeedback} 
            />

            <div className="w-full max-sm flex justify-between px-6 pt-4 gap-4">
               <button 
                 onClick={increaseIntensity}
                 disabled={config?.intensity === 10 || isLoadingNext}
                 className="text-[11px] uppercase font-black tracking-[0.2em] text-red-500 bg-red-500/10 px-4 py-2 rounded-xl hover:text-red-400 disabled:opacity-30 flex items-center gap-1.5 active:scale-95 transition-all"
               >
                 + Intensidad 📈
               </button>
               <button 
                 onClick={() => handleFeedback(false)}
                 className="text-[11px] uppercase font-black tracking-[0.2em] text-gray-300 bg-white/5 px-4 py-2 rounded-xl hover:text-white active:scale-95 transition-all"
               >
                 Saltar ⏭️
               </button>
            </div>
          </div>
        )}

        {phase === GamePhase.Playing && !challenges[currentIndex] && isLoadingNext && (
           <div className="flex flex-col items-center space-y-6 py-20">
              <div className="text-5xl animate-bounce">❄️</div>
              <p className="text-white font-black uppercase tracking-widest animate-pulse text-xs">Generando nuevos desafíos...</p>
           </div>
        )}

        {phase === GamePhase.Playing && !challenges[currentIndex] && !isLoadingNext && (
          <div className="glass-card p-10 rounded-[3.5rem] text-center space-y-8 mx-4 border-2 border-yellow-500/40 w-full max-w-sm">
            <h2 className="text-5xl festive-font text-red-500">¡Noche Épica!</h2>
            <div className="space-y-1">
              <p className="text-blue-100 font-bold text-sm uppercase tracking-widest">Resultado Final</p>
              <p className="text-yellow-400 font-black text-5xl drop-shadow-lg">{score} PUNTOS</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-500/10 p-5 rounded-[2.5rem] border border-green-500/30">
                <div className="text-3xl mb-1">✅</div>
                <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Superados</div>
                <div className="text-2xl font-black text-green-400">{feedbackHistory.filter(f => f.liked).length}</div>
              </div>
              <div className="bg-red-500/10 p-5 rounded-[2.5rem] border border-red-500/30">
                <div className="text-3xl mb-1">💀</div>
                <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Pasados</div>
                <div className="text-2xl font-black text-red-400">{feedbackHistory.filter(f => !f.liked).length}</div>
              </div>
            </div>
            <button 
              onClick={restart}
              className="w-full py-5 bg-gradient-to-br from-red-600 to-red-900 text-white rounded-[2.5rem] font-black text-lg shadow-[0_10px_30px_rgba(220,38,38,0.4)] active:scale-95 transition-all uppercase tracking-widest"
            >
              🔄 Nueva Partida
            </button>
          </div>
        )}
      </main>

      {/* Footer Navigation (only playing) */}
      {phase === GamePhase.Playing && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-sm flex justify-between items-center pointer-events-none z-50">
          <button 
            onClick={restart}
            className="pointer-events-auto bg-black/80 backdrop-blur-3xl p-5 rounded-3xl border border-white/20 text-white shadow-2xl active:scale-90 transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
            </svg>
          </button>
          
          <div className="pointer-events-auto flex flex-col items-end">
            <div className="text-white/60 text-[9px] font-black uppercase tracking-[0.2em] bg-black/80 px-4 py-1.5 rounded-t-2xl backdrop-blur-md inline-block">
              RETO {currentIndex + 1}
            </div>
            <div className="h-2 w-36 bg-white/10 rounded-full overflow-hidden backdrop-blur-md border border-white/5">
               <div 
                 className="h-full bg-gradient-to-r from-red-500 to-green-500 transition-all duration-1000 ease-out" 
                 style={{ width: `${Math.min(100, ((currentIndex + 1) / (challenges.length || 1)) * 100)}%` }}
               ></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
