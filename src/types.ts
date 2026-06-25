export type SequenceId = 'celery-man' | 'oyster' | 'tayne' | 'cellen';

export type DanceMove =
  | 'idle'
  | 'dance'
  | 'hat-wobble'
  | 'flarhgunnstow'
  | 'intense';

export interface SequenceConfig {
  id: SequenceId;
  label: string;
  bodyColor: string;
  accentColor: string;
  hat?: boolean;
  beta?: boolean;
}

export interface LogEntry {
  id: string;
  speaker: 'user' | 'computer';
  text: string;
}

export interface AppState {
  activeSequence: SequenceId | null;
  move: DanceMove;
  intensity: number;
  fourD: boolean;
  printoutVisible: boolean;
  loading: boolean;
  micActive: boolean;
}

export type AppAction =
  | { type: 'LOAD_SEQUENCE'; sequence: SequenceId }
  | { type: 'SET_MOVE'; move: DanceMove }
  | { type: 'KICK_4D' }
  | { type: 'SHOW_PRINTOUT' }
  | { type: 'HIDE_PRINTOUT' }
  | { type: 'SET_LOADING'; loading: boolean }
  | { type: 'SET_MIC'; active: boolean };
