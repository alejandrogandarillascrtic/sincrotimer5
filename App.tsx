
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PHASES, HOLD_START_DURATION, HOLD_RESET_DURATION } from './constants';
import { PhaseType, SharedState, TimerPhase } from './types';
import { syncService } from './services/SyncService';
import { audioService } from './services/AudioService';
import TimerDisplay from './components/TimerDisplay';
import LongPressButton from './components/LongPressButton';
import LogoCRTIC from './components/LogoCRTIC';

const App: React.FC = () => {
  // Inicializamos con el estado actual del servicio (evita parpadeos si ya está corriendo)
  const [sharedState, setSharedState] = useState<SharedState>(syncService.getState());
  const [currentPhase, setCurrentPhase] = useState<TimerPhase | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [isFinished, setIsFinished] = useState(false);
  
  const lastPhaseIdRef = useRef<number | null>(null);

  // Sincronización en tiempo real: Escucha cambios de otros usuarios/pestañas
  useEffect(() => {
    const unsubscribe = syncService.subscribe((newState) => {
      setSharedState(newState);
    });
    return () => unsubscribe();
  }, []);

  /**
   * Lógica Maestra: Calcula exactamente en qué punto de la experiencia estamos.
   * Al basarse en el tiempo de inicio global (startTime), todos los usuarios
   * verán el mismo segundo sin importar cuándo se unieron.
   */
  const calculateCurrentState = useCallback(() => {
    if (!sharedState.isRunning || !sharedState.startTime) {
      setCurrentPhase(null);
      setSecondsRemaining(0);
      setIsFinished(false);
      lastPhaseIdRef.current = null;
      return;
    }

    const now = Date.now();
    const elapsedTotalSeconds = Math.floor((now - sharedState.startTime) / 1000);
    
    let accumulatedSeconds = 0;
    let foundPhase = false;

    for (const phase of PHASES) {
      const phaseEnd = accumulatedSeconds + phase.durationSeconds;
      
      if (elapsedTotalSeconds < phaseEnd) {
        setCurrentPhase(phase);
        setSecondsRemaining(phaseEnd - elapsedTotalSeconds);
        foundPhase = true;

        // Si detectamos un cambio de fase, reproducimos el aviso sonoro
        if (lastPhaseIdRef.current !== null && lastPhaseIdRef.current !== phase.id) {
          audioService.playBeeps(1); // Beep simple sincronizado
        }
        lastPhaseIdRef.current = phase.id;
        break;
      }
      accumulatedSeconds = phaseEnd;
    }

    if (!foundPhase) {
      // Fin de la secuencia total
      if (lastPhaseIdRef.current !== -1 && lastPhaseIdRef.current !== null) {
        audioService.playBeeps(3); // 3 beeps al terminar todo
      }
      lastPhaseIdRef.current = -1;
      setIsFinished(true);
      setCurrentPhase({
        id: -1,
        type: PhaseType.COMPLETED,
        name: 'Experiencia Finalizada',
        durationSeconds: 0
      });
      setSecondsRemaining(0);
    }
  }, [sharedState]);

  // Ejecución inmediata al detectar cambio en sharedState para transición instantánea
  useEffect(() => {
    calculateCurrentState();
  }, [sharedState, calculateCurrentState]);

  // Intervalo de actualización del segundero para la interfaz
  useEffect(() => {
    const interval = setInterval(calculateCurrentState, 500);
    return () => clearInterval(interval);
  }, [calculateCurrentState]);

  // Desbloqueo de audio al interactuar con cualquier parte de la pantalla si ya está corriendo
  useEffect(() => {
    const handleFirstInteraction = () => {
      audioService.initContext();
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    if (sharedState.isRunning) {
      window.addEventListener('click', handleFirstInteraction);
      window.addEventListener('touchstart', handleFirstInteraction);
    }

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [sharedState.isRunning]);

  const handleStartExperience = () => {
    const now = Date.now();
    audioService.initContext();
    audioService.playBeeps(3);
    syncService.updateState({
      startTime: now,
      isRunning: true
    });
  };

  const handleResetExperience = () => {
    syncService.updateState({
      startTime: null,
      isRunning: false
    });
    setIsFinished(false);
    lastPhaseIdRef.current = null;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-black text-white selection:bg-orange-500/30 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#FF4500_0%,_transparent_40%)] opacity-5 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#FF4500_0%,_transparent_40%)] opacity-5 pointer-events-none" />

      {/* Header Sincronizado */}
      <header className="fixed top-0 left-0 right-0 p-4 md:p-6 flex flex-col gap-4 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex justify-between items-center w-full max-w-5xl mx-auto px-2">
          <div className="flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full ${sharedState.isRunning ? 'bg-orange-500 animate-pulse shadow-[0_0_15px_#FF4500]' : 'bg-neutral-800'}`} />
            <h1 className="text-sm font-black uppercase tracking-[0.5em] text-white">SINCROTIMER</h1>
          </div>
          <div className="hidden md:block">
             <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Protocolo de Red Sincronizado</span>
          </div>
        </div>

        {/* Barra de Progreso Global (Estaciones) */}
        <div className="w-full max-w-5xl mx-auto flex gap-1.5 h-2.5 md:h-3.5 px-2">
          {PHASES.map((p, idx) => {
            const isCompleted = currentPhase && (currentPhase.id === -1 || currentPhase.id > p.id);
            const isActive = currentPhase && currentPhase.id === p.id;
            return (
              <div 
                key={idx} 
                className={`flex-1 rounded-sm transition-all duration-700 ${
                  isActive ? 'bg-orange-500 shadow-[0_0_20px_#FF4500] scale-y-125' : 
                  isCompleted ? 'bg-orange-950/40' : 'bg-neutral-900'
                }`}
              />
            );
          })}
        </div>
      </header>

      <main className="w-full max-w-4xl flex flex-col items-center justify-center gap-16 relative z-10 pt-28">
        
        {!sharedState.isRunning && !isFinished ? (
          <div className="flex flex-col items-center gap-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <LogoCRTIC className="scale-110 mb-4" />
            <div className="text-center space-y-4 px-4">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">CRTIC</h2>
              <p className="text-orange-500/80 max-w-xs mx-auto font-bold text-[11px] uppercase tracking-[0.2em] leading-relaxed">
                Sistema de Temporización Grupal
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-4 w-full max-w-xs">
              <LongPressButton 
                label="Iniciar Experiencia"
                duration={HOLD_START_DURATION}
                onComplete={handleStartExperience}
                onInteraction={() => audioService.initContext()}
                className="w-full shadow-[0_20px_60px_rgba(255,69,0,0.25)]"
              />
              <p className="text-[9px] text-neutral-500 uppercase tracking-widest font-medium">Mantén presionado para sincronizar</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-12 w-full animate-in fade-in duration-700 px-4">
            <TimerDisplay 
              seconds={secondsRemaining} 
              totalDurationSeconds={currentPhase?.durationSeconds || 0}
              phaseName={currentPhase?.name || (isFinished ? 'Sesión Terminada' : 'Sincronizando...')} 
            />

            <div className="flex flex-col items-center gap-6 mt-16 w-full max-w-xs">
              <LongPressButton 
                label="Reiniciar Reloj"
                duration={HOLD_RESET_DURATION}
                onComplete={handleResetExperience}
                onInteraction={() => audioService.initContext()}
                colorClass="from-neutral-800 to-black"
                className="w-full py-4 text-[10px] border border-white/10"
              />
              <p className="text-[9px] text-neutral-700 uppercase tracking-[0.4em] font-black text-center">
                El reinicio afectará a todos los dispositivos
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-10 left-0 right-0 flex justify-center px-6 pointer-events-none" />
    </div>
  );
};

export default App;
