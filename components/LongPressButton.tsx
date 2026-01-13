
import React, { useState, useRef, useEffect } from 'react';

interface LongPressButtonProps {
  onComplete: () => void;
  onInteraction?: () => void;
  duration: number;
  label: string;
  disabled?: boolean;
  className?: string;
  colorClass?: string;
}

const LongPressButton: React.FC<LongPressButtonProps> = ({ 
  onComplete, 
  onInteraction,
  duration, 
  label, 
  disabled, 
  className = "", 
  colorClass = "from-orange-500 to-orange-700" 
}) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const startHolding = () => {
    if (disabled) return;
    if (onInteraction) onInteraction();
    
    setIsHolding(true);
    startTimeRef.current = Date.now();
    
    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const currentProgress = Math.min(elapsed / duration, 1);
      setProgress(currentProgress);

      if (currentProgress < 1) {
        timerRef.current = requestAnimationFrame(tick);
      } else {
        onComplete();
        stopHolding();
      }
    };

    timerRef.current = requestAnimationFrame(tick);
  };

  const stopHolding = () => {
    setIsHolding(false);
    setProgress(0);
    if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <button
      onMouseDown={startHolding}
      onMouseUp={stopHolding}
      onMouseLeave={stopHolding}
      onTouchStart={(e) => { e.preventDefault(); startHolding(); }}
      onTouchEnd={stopHolding}
      disabled={disabled}
      className={`
        relative overflow-hidden group px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300
        ${disabled ? 'opacity-40 cursor-not-allowed grayscale' : 'cursor-pointer active:scale-95 active:brightness-110'}
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-neutral-900" />
      <div 
        className={`absolute inset-0 bg-gradient-to-r ${colorClass} origin-left transition-transform duration-75`}
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="absolute inset-0 opacity-20 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <span className="relative z-10 flex items-center justify-center gap-2 text-white drop-shadow-md">
        {isHolding ? 'Mantén presionado...' : label}
      </span>
    </button>
  );
};

export default LongPressButton;
