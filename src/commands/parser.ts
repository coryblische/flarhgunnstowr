import { SEQUENCE_ALIASES } from '../sequences';
import type { SequenceId } from '../types';

export type CommandResult =
  | { kind: 'load'; sequence: SequenceId }
  | { kind: 'kick-4d' }
  | { kind: 'hat-wobble' }
  | { kind: 'flarhgunnstow' }
  | { kind: 'printout' }
  | { kind: 'beta-sequence' }
  | { kind: 'nsfw-block' }
  | { kind: 'nsfw-confirm' }
  | { kind: 'wife-phone' }
  | { kind: 'greeting' }
  | { kind: 'help' }
  | { kind: 'unknown' };

function normalize(input: string): string {
  return input.toLowerCase().replace(/[^\w\s-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function findSequence(text: string): SequenceId | null {
  const sorted = Object.keys(SEQUENCE_ALIASES).sort((a, b) => b.length - a.length);
  for (const alias of sorted) {
    if (text.includes(alias)) return SEQUENCE_ALIASES[alias];
  }
  return null;
}

export function parseCommand(raw: string): CommandResult {
  const text = normalize(raw);
  if (!text) return { kind: 'unknown' };

  if (/^(hi|hello|good morning|hey computer)/.test(text)) return { kind: 'greeting' };
  if (/help|commands|what can you do/.test(text)) return { kind: 'help' };

  if (/wife|phone|emergency/.test(text)) return { kind: 'wife-phone' };

  if (/nude.*tayne|generate.*nude|nsfw tayne/.test(text)) {
    if (/sure|yes|mmhm|confirm/.test(text)) return { kind: 'nsfw-confirm' };
    return { kind: 'nsfw-block' };
  }

  if (/4d3d3d3|kick up|kickup/.test(text)) return { kind: 'kick-4d' };
  if (/hat wobble|wobble hat/.test(text)) return { kind: 'hat-wobble' };
  if (/flarhgunnstow|flarhgunn|flarhgunstow/.test(text)) return { kind: 'flarhgunnstow' };
  if (/printout.*oyster|oyster.*smil|smiling oyster/.test(text)) return { kind: 'printout' };
  if (/beta sequence|new sequence|show tayne|load tayne/.test(text)) return { kind: 'beta-sequence' };

  const sequence = findSequence(text);
  if (sequence && /load|add sequence|sequence|computer|please|up/.test(text)) {
    return { kind: 'load', sequence };
  }
  if (sequence && text === sequence.replace('-', ' ')) {
    return { kind: 'load', sequence };
  }

  return { kind: 'unknown' };
}

export const COMPUTER_LINES = {
  greeting: 'Good morning Paul. What will your first sequence of the day be?',
  yesPaul: 'Yes, Paul.',
  loading: 'Loading, please wait...',
  loaded: (name: string) => `${name} loaded.`,
  kick4d: '4d3d3d3 engaged.',
  printout: 'Okay.',
  betaOffer: 'I have a beta sequence I have been working on. Would you like to see it?',
  betaIntro: "Hey, Paul. I'm Tayne, your latest dancer. I can't wait to entertain you.",
  hatWobble: 'Yes.',
  flarhgunnstow: 'Yes.',
  nsfwBlock: 'Not computing. Please repeat.',
  nsfwWarn: 'This is not suitable for work. Are you sure?',
  nsfwError: 'Oh! System error. I am okay.',
  wifePhone: 'Excuse me, Paul, your wife is on the phone. It is an emergency.',
  unknown: 'Not computing. Please repeat.',
  help: 'Try: load Celery Man, kick up the 4d3d3d3, hat wobble, flarhgunnstow, or add sequence Oyster.',
} as const;

/** Sequence required before a command can show anything in the viewport. */
export function sequenceForCommand(kind: CommandResult['kind'], active: SequenceId | null): SequenceId | null {
  switch (kind) {
    case 'kick-4d':
      return active ?? 'celery-man';
    case 'hat-wobble':
    case 'flarhgunnstow':
      return 'tayne';
    case 'printout':
      return 'oyster';
    default:
      return null;
  }
}
