import {useState} from 'react';
import {Volume2} from 'lucide-react';
import chintuIdleImg from '../assets/images/chintu_idle.jpg';
import chintuHappyImg from '../assets/images/chintu_happy.jpg';
import chintuEncourageImg from '../assets/images/chintu_encourage.jpg';
import type {ChintuMood} from '../game/types';
import {ConfettiBurst} from './ConfettiBurst';

interface ChintuCompanionProps {
  mood: ChintuMood;
  moodKey: number;
  name: string;
  message: string;
  listenLabel: string;
  onReplaySpeech?: () => void;
  size?: 'hero' | 'compact' | 'play';
}

function ChintuSvgFallback({mood}: {mood: ChintuMood}) {
  return (
    <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
      <circle cx="90" cy="95" r="56" fill="#ffcca8" />
      <path d="M40 82c4-34 26-50 52-50 28 0 46 18 50 48-10-12-26-18-50-18s-42 7-52 20z" fill="#2d2b30" />
      <circle cx="70" cy="94" r="7" fill="#2d2b30" />
      <circle cx="110" cy="94" r="7" fill="#2d2b30" />
      <circle cx="72" cy="91.5" r="2.2" fill="#fff" />
      <circle cx="112" cy="91.5" r="2.2" fill="#fff" />
      <circle cx="57" cy="108" r="8" fill="#fb7185" opacity="0.45" />
      <circle cx="123" cy="108" r="8" fill="#fb7185" opacity="0.45" />
      {mood === 'happy' ? (
        <path d="M70 112c5 16 35 16 40 0H70z" fill="#be123c" />
      ) : (
        <path d="M74 114c6 10 26 10 32 0" stroke="#7c2d12" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      )}
      <path d="M46 176c4-28 24-40 44-40s40 12 44 40H46z" fill="#facc15" />
      <path d="M72 137l18 16 18-16" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChintuCompanion({
  mood,
  moodKey,
  name,
  message,
  listenLabel,
  onReplaySpeech,
  size = 'play',
}: ChintuCompanionProps) {
  const [imgError, setImgError] = useState(false);

  const imageSrc =
    mood === 'happy'
      ? chintuHappyImg
      : mood === 'encourage'
        ? chintuEncourageImg
        : chintuIdleImg;

  const frameBg =
    mood === 'happy'
      ? 'bg-[#e2faec] border-[#34d399]'
      : mood === 'encourage'
        ? 'bg-[#fff3e0] border-[#fb923c]'
        : 'bg-[#dff2ff] border-[#38bdf8]';

  const speechStyle =
    mood === 'happy'
      ? 'bg-[#ecfdf5] border-[#34d399] text-[#065f46]'
      : mood === 'encourage'
        ? 'bg-[#fff7ed] border-[#fb923c] text-[#9a3412]'
        : 'bg-white border-[#93c5fd] text-[#17304d]';

  const animClass =
    mood === 'happy'
      ? 'animate-chintu-happy'
      : mood === 'encourage'
        ? 'animate-chintu-encourage'
        : 'animate-chintu-idle';

  const avatarDimension =
    size === 'hero'
      ? 'w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48'
      : size === 'compact'
        ? 'w-28 h-28 sm:w-32 sm:h-32'
        : 'w-24 h-24 sm:w-28 sm:h-28 lg:w-52 lg:h-52';

  const layoutClass =
    size === 'play'
      ? 'flex flex-row lg:flex-col items-center gap-3 sm:gap-4 lg:gap-5'
      : size === 'hero'
        ? 'flex flex-col sm:flex-row lg:flex-col items-center gap-3 sm:gap-5'
        : 'flex flex-col items-center gap-3';

  return (
    <div className={`relative ${layoutClass}`}>
      <div className="relative shrink-0">
        {mood === 'happy' && <ConfettiBurst triggerKey={moodKey} />}
        <div
          key={`${mood}-${moodKey}`}
          className={`${avatarDimension} ${frameBg} ${animClass} relative overflow-hidden rounded-[28px] border-4 shadow-[0_8px_0_rgba(29,78,137,0.16),0_14px_24px_rgba(15,52,96,0.14)] transition-colors duration-200`}
        >
          {imgError ? (
            <ChintuSvgFallback mood={mood} />
          ) : (
            <img
              src={imageSrc}
              alt={`${name} - ${mood}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top select-none"
              draggable={false}
            />
          )}
        </div>
      </div>

      {/* Speech Bubble */}
      <div
        key={`speech-${mood}-${moodKey}-${message}`}
        className={`animate-speech-pop relative flex-1 lg:w-full rounded-3xl border-[3px] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_6px_0_rgba(29,78,137,0.1)] ${speechStyle}`}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-cartoon text-xs sm:text-sm font-bold tracking-wide opacity-80">
            {name}
          </span>
          {onReplaySpeech && (
            <button
              type="button"
              onClick={onReplaySpeech}
              aria-label={listenLabel}
              className="touch-btn inline-flex items-center justify-center rounded-xl bg-white/80 hover:bg-white p-1.5 min-w-[36px] min-h-[36px] border border-black/10 text-current transition-transform active:scale-95"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="font-cartoon text-[15px] sm:text-lg lg:text-xl font-semibold leading-snug">
          {message}
        </p>
      </div>
    </div>
  );
}
