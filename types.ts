
export enum PhaseType {
  IDLE = 'IDLE',
  INITIAL_PAUSE = 'PAUSA_INICIAL',
  WORK = 'TRABAJO',
  PAUSE = 'PAUSA',
  COMPLETED = 'COMPLETADO'
}

export interface TimerPhase {
  id: number;
  type: PhaseType;
  name: string;
  durationSeconds: number;
}

export interface SharedState {
  startTime: number | null; // Unix timestamp
  isRunning: boolean;
}

export interface AppState {
  currentPhase: TimerPhase | null;
  secondsRemaining: number;
  isFinished: boolean;
}
