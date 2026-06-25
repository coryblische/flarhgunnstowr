import type { AppAction, AppState } from './types';

export const initialState: AppState = {
  activeSequence: null,
  move: 'idle',
  intensity: 1,
  fourD: false,
  printoutVisible: false,
  loading: false,
  micActive: false,
};

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_SEQUENCE':
      return {
        ...state,
        activeSequence: action.sequence,
        move: 'dance',
        printoutVisible: false,
      };
    case 'SET_MOVE':
      return { ...state, move: action.move };
    case 'KICK_4D':
      return {
        ...state,
        fourD: true,
        intensity: 2.4,
        move: state.activeSequence ? 'intense' : state.move,
      };
    case 'SHOW_PRINTOUT':
      return { ...state, printoutVisible: true };
    case 'HIDE_PRINTOUT':
      return { ...state, printoutVisible: false };
    case 'SET_LOADING':
      return { ...state, loading: action.loading };
    case 'SET_MIC':
      return { ...state, micActive: action.active };
    default:
      return state;
  }
}
