
import { TimerPhase, PhaseType } from './types';

// Multipliers for testing vs production
const MIN_TO_SEC = 60;

export const PHASES: TimerPhase[] = [
  { id: 0, type: PhaseType.INITIAL_PAUSE, name: 'Pausa Inicial', durationSeconds: 5 * MIN_TO_SEC },
  { id: 1, type: PhaseType.WORK, name: 'Estación 1 - Trabajo', durationSeconds: 25 * MIN_TO_SEC },
  { id: 2, type: PhaseType.PAUSE, name: 'Pausa', durationSeconds: 5 * MIN_TO_SEC },
  { id: 3, type: PhaseType.WORK, name: 'Estación 2 - Trabajo', durationSeconds: 25 * MIN_TO_SEC },
  { id: 4, type: PhaseType.PAUSE, name: 'Pausa', durationSeconds: 5 * MIN_TO_SEC },
  { id: 5, type: PhaseType.WORK, name: 'Estación 3 - Trabajo', durationSeconds: 25 * MIN_TO_SEC },
  { id: 6, type: PhaseType.PAUSE, name: 'Pausa', durationSeconds: 5 * MIN_TO_SEC },
  { id: 7, type: PhaseType.WORK, name: 'Estación 4 - Trabajo', durationSeconds: 25 * MIN_TO_SEC },
  { id: 8, type: PhaseType.PAUSE, name: 'Pausa', durationSeconds: 5 * MIN_TO_SEC },
  { id: 9, type: PhaseType.WORK, name: 'Estación 5 - Trabajo', durationSeconds: 25 * MIN_TO_SEC },
];

export const HOLD_START_DURATION = 2000; // 2 seconds to start
export const HOLD_RESET_DURATION = 3000;  // 3 seconds to reset
export const MAX_PARTICIPANTS = 14;
