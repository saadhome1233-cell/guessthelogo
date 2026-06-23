import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { audio } from '../utils/audio';
import { requestRewardedAd, requestMidgameAd, isCrazyGames } from '../utils/crazygames';

interface AdMockProps {
  onComplete: () => void;
  onClose: () => void;
  rewardType: 'hints' | 'continue';
}

const AD_DURATION = 7;

export default function AdMock({ onComplete, onClose, rewardType }: AdMockProps) {
  const [timeLeft, setTimeLeft] = useState(AD_DURATION);
  const [adPhase, setAdPhase] = useState<'playing' | 'reward'>('playing');
  const adCalledRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    audio.playClick();

    if (!adCalledRef.current) {
      adCalledRef.current = true;

      if (isCrazyGames()) {
        const callbacks = {
          adStarted: () => audio.setSoundEnabled(false),
          adFinished: () => {
            audio.setSoundEnabled(true);
            setAdPhase('reward');
          },
          adError: () => {
            audio.setSoundEnabled(true);
            setAdPhase('reward');
          },
        };

        if (rewardType === 'continue') {
          requestMidgameAd(callbacks);
        } else {
          requestRewardedAd(callbacks);
        }
      }
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          if (!isCrazyGames()) {
            setAdPhase('reward');
          }
          return 0;
        }
        audio.playTick();
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [rewardType]);

  const handleClaim = () => {
    if (adPhase === 'reward') {
      audio.playCorrect();
      onComplete();
    }
  };

  const canClaim = adPhase === 'reward';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-0 animate-fade-in">
      <div className="relative w-full max-w-md bg-gradient-to-br from-sky-900 via-indigo-800 to-purple-900 overflow-hidden shadow-2xl">

        <div className="relative aspect-[16/10] flex flex-col items-center justify-center p-8">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* CrazyGames logo image */}
          <div className="flex flex-col items-center gap-4 z-10">
            <img
              src="/CrazyGames.png"
              alt="CrazyGames"
              className="w-28 h-28 object-contain drop-shadow-2xl"
            />
          </div>

          {/* Skip / Claim button top-right */}
          {!canClaim ? (
            <div className="absolute top-3 right-3 z-10">
              <span className="text-xs font-mono text-white/80 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                {timeLeft > 0 ? `${timeLeft}s` : ''}
              </span>
            </div>
          ) : (
            <button
              onClick={handleClaim}
              className="absolute top-3 right-3 z-10 bg-yellow-400 hover:bg-yellow-300 text-zinc-900 text-[10px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Claim</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {/* Progress bar */}
          {!canClaim && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-10">
              <div
                className="h-full bg-yellow-400 transition-all duration-1000 ease-linear"
                style={{ width: `${((AD_DURATION - timeLeft) / AD_DURATION) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Reward unlock overlay */}
        {canClaim && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 z-20">
            <div className="text-center space-y-4 animate-scale-up">
              <div className="inline-flex p-4 rounded-full bg-yellow-400/20 border border-yellow-400/40">
                <ShieldCheck className="w-12 h-12 text-yellow-400" />
              </div>
              <h4 className="text-xl font-black text-yellow-400 uppercase">Reward Unlocked!</h4>
              <p className="text-xs text-zinc-300 max-w-xs mx-auto">
                {rewardType === 'hints'
                  ? 'You earned +50 COINS to spend on hints and power-ups!'
                  : 'Second chance granted — continue your run!'}
              </p>
              <button
                onClick={handleClaim}
                className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-zinc-900 font-black rounded-xl shadow-lg shadow-yellow-400/20 active:scale-95 transition-all cursor-pointer text-sm"
              >
                Claim Reward
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
