import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { speakComputerLine } from './audio/computerVoice';
import { createMicSession, isMicSupported } from './audio/micInput';
import { PrintoutOverlay } from './components/PrintoutOverlay';
import { RetroTerminal } from './components/RetroTerminal';
import { DanceViewport } from './components/DanceViewport';
import { COMPUTER_LINES, parseCommand, sequenceForCommand } from './commands/parser';
import { SEQUENCES } from './sequences';
import { appReducer, initialState } from './store';
import type { LogEntry, SequenceId } from './types';
import './App.css';

function uid(): string {
  return crypto.randomUUID();
}

export default function App() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [prompt, setPrompt] = useState('');
  const [busy, setBusy] = useState(false);
  const nsfwPending = useRef(false);
  const greeted = useRef(false);
  const micRef = useRef<ReturnType<typeof createMicSession> | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const pushLog = useCallback((speaker: LogEntry['speaker'], text: string) => {
    setLogs((prev) => [...prev, { id: uid(), speaker, text }]);
  }, []);

  const say = useCallback(
    async (text: string) => {
      pushLog('computer', text);
      await speakComputerLine(text);
    },
    [pushLog],
  );

  const loadSequence = useCallback(
    async (sequenceId: SequenceId, options?: { announce?: boolean }) => {
      const announce = options?.announce ?? true;
      if (stateRef.current.activeSequence === sequenceId && !stateRef.current.loading) {
        return;
      }

      dispatch({ type: 'SET_LOADING', loading: true });
      if (announce) {
        await say(COMPUTER_LINES.loading);
        await new Promise((r) => setTimeout(r, 900));
      } else {
        await new Promise((r) => setTimeout(r, 450));
      }
      dispatch({ type: 'LOAD_SEQUENCE', sequence: sequenceId });
      dispatch({ type: 'SET_LOADING', loading: false });
      if (announce) {
        await say(COMPUTER_LINES.loaded(SEQUENCES[sequenceId].label));
      }
    },
    [say],
  );

  const ensureSequenceFor = useCallback(
    async (kind: ReturnType<typeof parseCommand>['kind']) => {
      const needed = sequenceForCommand(kind, stateRef.current.activeSequence);
      if (!needed || stateRef.current.activeSequence === needed) return;

      const switching = stateRef.current.activeSequence !== null;
      if (switching) {
        await say(COMPUTER_LINES.yesPaul);
      }
      await loadSequence(needed, { announce: !switching });
    },
    [loadSequence, say],
  );

  const handleCommand = useCallback(
    async (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed || busy) return;

      setBusy(true);
      try {
        pushLog('user', trimmed);
        setPrompt('');

        const cmd = parseCommand(trimmed);

        if (nsfwPending.current && /sure|yes|mmhm|confirm|okay|ok/.test(trimmed.toLowerCase())) {
          nsfwPending.current = false;
          await say(COMPUTER_LINES.nsfwError);
          return;
        }
        nsfwPending.current = false;

        switch (cmd.kind) {
          case 'greeting':
            await say(COMPUTER_LINES.greeting);
            break;
          case 'help':
            await say(COMPUTER_LINES.help);
            break;
          case 'load':
            await say(COMPUTER_LINES.yesPaul);
            await loadSequence(cmd.sequence);
            break;
          case 'kick-4d':
            await ensureSequenceFor(cmd.kind);
            dispatch({ type: 'KICK_4D' });
            await say(COMPUTER_LINES.kick4d);
            break;
          case 'hat-wobble':
            await ensureSequenceFor(cmd.kind);
            dispatch({ type: 'SET_MOVE', move: 'hat-wobble' });
            await say(COMPUTER_LINES.hatWobble);
            break;
          case 'flarhgunnstow':
            await ensureSequenceFor(cmd.kind);
            dispatch({ type: 'SET_MOVE', move: 'flarhgunnstow' });
            await say(COMPUTER_LINES.flarhgunnstow);
            break;
          case 'printout':
            await ensureSequenceFor(cmd.kind);
            dispatch({ type: 'SHOW_PRINTOUT' });
            await say(COMPUTER_LINES.printout);
            break;
          case 'beta-sequence':
            await say(COMPUTER_LINES.betaOffer);
            break;
          case 'nsfw-block':
            await say(COMPUTER_LINES.nsfwBlock);
            break;
          case 'nsfw-confirm':
            nsfwPending.current = true;
            await say(COMPUTER_LINES.nsfwWarn);
            break;
          case 'wife-phone':
            await say(COMPUTER_LINES.wifePhone);
            break;
          case 'unknown':
          default:
            if (/tayne|beta/.test(trimmed.toLowerCase()) && /yes|alright|ok|show|see/.test(trimmed.toLowerCase())) {
              await say('Okay.');
              await loadSequence('tayne');
              await say(COMPUTER_LINES.betaIntro);
            } else {
              await say(COMPUTER_LINES.unknown);
            }
        }
      } finally {
        setBusy(false);
      }
    },
    [busy, ensureSequenceFor, loadSequence, pushLog, say],
  );

  useEffect(() => {
    if (greeted.current) return;
    greeted.current = true;
    void say(COMPUTER_LINES.greeting);
  }, [say]);

  useEffect(() => {
    micRef.current = createMicSession(
      (transcript) => {
        dispatch({ type: 'SET_MIC', active: false });
        void handleCommand(transcript);
      },
      (message) => {
        dispatch({ type: 'SET_MIC', active: false });
        pushLog('computer', message);
      },
    );
  }, [handleCommand, pushLog]);

  const toggleMic = () => {
    if (!micRef.current) return;
    if (state.micActive) {
      micRef.current.stop();
      dispatch({ type: 'SET_MIC', active: false });
    } else {
      dispatch({ type: 'SET_MIC', active: true });
      micRef.current.start();
    }
  };

  return (
    <div className="app-shell">
      <div className="scanlines" aria-hidden="true" />
      <main className="app-grid">
        <DanceViewport state={state} />
        <RetroTerminal
          logs={logs}
          prompt={prompt}
          onPromptChange={setPrompt}
          onSubmit={() => void handleCommand(prompt)}
          micActive={state.micActive}
          micSupported={isMicSupported()}
          onToggleMic={toggleMic}
          loading={state.loading}
        />
      </main>
      <PrintoutOverlay
        visible={state.printoutVisible}
        onClose={() => dispatch({ type: 'HIDE_PRINTOUT' })}
      />
      <aside className="quick-commands" aria-label="Quick commands">
        {['Celery Man', '4d3d3d3', 'Hat Wobble', 'Flarhgunnstow', 'Oyster printout'].map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              const mapped: Record<string, string> = {
                'Celery Man': 'Computer, load up Celery Man, please.',
                '4d3d3d3': 'Could you kick up the 4d3d3d3?',
                'Hat Wobble': 'Could I see a hat wobble?',
                Flarhgunnstow: 'And a flarhgunnstow?',
                'Oyster printout': 'Give me a printout of Oyster smiling.',
              };
              void handleCommand(mapped[label]);
            }}
            disabled={state.loading || busy}
          >
            {label}
          </button>
        ))}
      </aside>
    </div>
  );
}
