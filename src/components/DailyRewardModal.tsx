import React, { useState, useEffect } from 'react';
import { Gift, Calendar, CheckCircle, Flame, X, Sparkles } from 'lucide-react';
import { PlayerStats } from '../types';
import { audio } from '../utils/audio';

interface DailyRewardModalProps {
  stats: PlayerStats;
  onClaim: (coinsEarned: number, hintsEarned: number, lastClaimDate: string, newStreak: number) => void;
  onClose: () => void;
}

function getStreakDay(streak: number): number {
  return ((streak - 1) % 7) + 1;
}

export default function DailyRewardModal({ stats, onClaim, onClose }: DailyRewardModalProps) {
  const [streak, setStreak] = useState(0);
  const [alreadyClaimedToday, setAlreadyClaimedToday] = useState(false);

  const rewards = [
    { day: 1, type: 'coins', amount: 20, description: '20 Coins' },
    { day: 2, type: 'coins', amount: 35, description: '35 Coins' },
    { day: 3, type: 'hints', amount: 1, description: '1 Hint' },
    { day: 4, type: 'coins', amount: 50, description: '50 Coins' },
    { day: 5, type: 'hints', amount: 2, description: '2 Hints' },
    { day: 6, type: 'coins', amount: 75, description: '75 Coins' },
    { day: 7, type: 'bonus', amount: 150, hintsAmount: 3, description: '150 Coins & 3 Hints (Grand Prize)' },
  ];

  useEffect(() => {
    const todayStr = new Date().toDateString();
    const alreadyClaimed = stats.lastClaimDate === todayStr;
    setAlreadyClaimedToday(alreadyClaimed);

    if (!stats.lastClaimDate) {
      setStreak(0);
    } else {
      const lastClaim = new Date(stats.lastClaimDate);
      const today = new Date(todayStr);
      const lastMidnight = new Date(lastClaim.getFullYear(), lastClaim.getMonth(), lastClaim.getDate());
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const diffDays = Math.round((todayMidnight.getTime() - lastMidnight.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        setStreak(stats.dailyStreak);
      } else if (diffDays === 1) {
        setStreak(stats.dailyStreak + 1);
      } else {
        setStreak(0);
      }
    }
  }, [stats]);

  const handleClaim = (dayReward: typeof rewards[0]) => {
    if (alreadyClaimedToday) return;

    audio.playLevelUp();
    
    const todayStr = new Date().toDateString();
    let coinsEarned = 0;
    let hintsEarned = 0;

    if (dayReward.type === 'coins') {
      coinsEarned = dayReward.amount;
    } else if (dayReward.type === 'hints') {
      hintsEarned = dayReward.amount;
    } else if (dayReward.type === 'bonus') {
      coinsEarned = dayReward.amount;
      hintsEarned = dayReward.hintsAmount || 0;
    }

    onClaim(coinsEarned, hintsEarned, todayStr, streak + 1);
    setAlreadyClaimedToday(true);
  };

  const currentDay = streak === 0 ? 1 : alreadyClaimedToday ? getStreakDay(streak) : getStreakDay(streak + 1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-xl bg-indigo-950 border-2 border-white/15 rounded-[36px] overflow-hidden shadow-2xl backdrop-blur-md">
        
        {/* Banner header ambient with high contrast dark look */}
        <div className="relative bg-black/45 p-6 border-b-2 border-white/5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-yellow-400/20 text-yellow-300 rounded-2xl border border-yellow-400/15">
              <Gift className="w-8 h-8 fill-yellow-400/10 animate-pulse" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-black uppercase tracking-tight text-white">
                Daily Rewards
              </h3>
              <p className="text-xs font-semibold text-indigo-200">
                Claim rewards daily to increase your multiplier streak!
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-indigo-100 hover:text-white duration-150 cursor-pointer"
            id="close-daily-rewards-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-between items-center text-xs font-bold bg-black/20 p-3.5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-1.5 text-yellow-400">
              <Flame className="w-4 h-4 text-orange-500 animate-bounce" />
              <span>Current Streak: {streak} Consecutive Days</span>
            </div>
            <div className="text-indigo-200">
              {alreadyClaimedToday ? "Next reward tomorow!" : "Claim today's pack!"}
            </div>
          </div>

          {/* Grid list of Days */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {rewards.map((reward, idx) => {
              const isClaimed = idx + 1 < currentDay || (idx + 1 === currentDay && alreadyClaimedToday);
              const isActive = idx + 1 === currentDay && !alreadyClaimedToday;
              
              return (
                <div
                  key={reward.day}
                  onClick={() => isActive && handleClaim(reward)}
                  className={`
                    relative p-4 rounded-2xl flex flex-col items-center justify-between text-center gap-2 cursor-pointer transition-all duration-300 border-2
                    ${isClaimed 
                      ? 'bg-black/30 border-yellow-400/15 text-yellow-400/50' 
                      : isActive
                        ? 'bg-yellow-400 border-yellow-500 text-indigo-950 font-black shadow-lg shadow-yellow-400/10 hover:scale-105 active:scale-95'
                        : 'bg-white/10 border-white/5 hover:border-white/10 text-white'
                    }
                  `}
                  id={`daily-day-${reward.day}`}
                >
                  <span className={`text-[10px] font-black tracking-widest uppercase ${isActive ? 'text-indigo-950' : 'text-indigo-100'}`}>
                    Day {reward.day}
                  </span>

                  <div className="my-2">
                    {isClaimed ? (
                      <CheckCircle className="w-8 h-8 text-yellow-400 fill-yellow-400/10" />
                    ) : reward.type === 'coins' ? (
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-yellow-400 text-amber-900 text-lg font-bold">$</span>
                    ) : reward.type === 'hints' ? (
                      <span className="text-2xl">💡</span>
                    ) : (
                      <Sparkles className={`w-8 h-8 ${isActive ? 'text-indigo-950' : 'text-yellow-400'} animate-spin`} style={{ animationDuration: '4s' }} />
                    )}
                  </div>

                  <span className="text-xs font-black font-mono">
                    {reward.description.split(' ')[0]} {reward.description.split(' ')[1] || ''}
                  </span>

                  {isActive && (
                    <span className="text-[10px] bg-indigo-950/20 text-indigo-950 px-2.5 py-0.5 rounded font-black uppercase animate-bounce mt-1">
                      Claim
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-3.5 bg-yellow-400 hover:bg-yellow-300 border-b-4 border-yellow-500 font-extrabold text-indigo-950 rounded-2xl duration-150 text-sm uppercase tracking-wide cursor-pointer"
              id="daily-close-foot-btn"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
