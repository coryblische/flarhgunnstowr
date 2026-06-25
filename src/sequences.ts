import type { SequenceConfig, SequenceId } from './types';

export const SEQUENCES: Record<string, SequenceConfig> = {
  'celery-man': {
    id: 'celery-man',
    label: 'Celery Man',
    bodyColor: '#c8c8d0',
    accentColor: '#e8e8f0',
  },
  oyster: {
    id: 'oyster',
    label: 'Oyster',
    bodyColor: '#3d5a45',
    accentColor: '#ff6b35',
  },
  tayne: {
    id: 'tayne',
    label: 'Tayne (BETA)',
    bodyColor: '#6b4c9a',
    accentColor: '#ffd166',
    hat: true,
    beta: true,
  },
  cellen: {
    id: 'cellen',
    label: 'Cellen',
    bodyColor: '#8b6914',
    accentColor: '#f4d03f',
  },
};

export const SEQUENCE_ALIASES: Record<string, SequenceId> = {
  celery: 'celery-man',
  'celery man': 'celery-man',
  'celery-man': 'celery-man',
  oyster: 'oyster',
  tayne: 'tayne',
  cellen: 'cellen',
};
