
import React from 'react';

interface TimerDisplayProps {
  seconds: number;
  totalDurationSeconds: number;
  phaseName: string;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ seconds, totalDurationSeconds, phaseName }) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formattedTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  
  // Cálculo del progreso: (Tiempo transcurrido / Tiempo total) * 100
  // Si totalDurationSeconds es 0 (en completado), el progreso es 100%
  const elapsedSeconds = totalDurationSeconds - seconds;
  const progressPercent = totalDurationSeconds > 0 
    ? Math.min((elapsedSeconds / totalDurationSeconds) * 100, 100) 
    : 100;

  return (
    <div className="flex flex-col items-center text-center w-full">
      <div className="mb-4 px-8 py-2 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-500 font-black uppercase tracking-[0.5em] text-xs md:text-sm animate-pulse">
        {phaseName}
      </div>
      
      <div className="font-mono text-8xl md:text-[14rem] font-black tracking-tighter tabular-nums text-white leading-none">
        {formattedTime}
      </div>
      
      {/* Barra de progreso de la fase actual */}
      <div className="mt-12 w-full max-w-sm md:max-w-md h-3 bg-neutral-900 rounded-full overflow-hidden border border-white/5 relative">
        <div 
          className="h-full bg-orange-600 shadow-[0_0_25px_rgba(255,69,0,0.6)] transition-all duration-1000 ease-linear rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
        {/* Reflejo sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      </div>
      
      <div className="mt-4 text-[9px] text-neutral-600 font-black uppercase tracking-[0.3em]">
        Progreso de la fase actual
      </div>
    </div>
  );
};

export default TimerDisplay;
