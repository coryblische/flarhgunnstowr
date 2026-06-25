import { useEffect, useRef } from 'react';
import type { LogEntry } from '../types';

interface RetroTerminalProps {
  logs: LogEntry[];
  prompt: string;
  onPromptChange: (value: string) => void;
  onSubmit: () => void;
  micActive: boolean;
  micSupported: boolean;
  onToggleMic: () => void;
  loading: boolean;
}

export function RetroTerminal({
  logs,
  prompt,
  onPromptChange,
  onSubmit,
  micActive,
  micSupported,
  onToggleMic,
  loading,
}: RetroTerminalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [logs, loading]);

  return (
    <section className="os-window terminal-window">
      <header className="os-titlebar">
        <span>C:\\CINCO\\IDENTGEN25.EXE</span>
        <span className="os-titlebar-actions">
          <button type="button" aria-label="Minimize">_</button>
          <button type="button" aria-label="Maximize">□</button>
          <button type="button" aria-label="Close">×</button>
        </span>
      </header>

      <div className="os-client terminal-screen">
        <div className="terminal-brand">Cinco Identity Generator 2.5</div>
        <div className="terminal-log" ref={scrollRef}>
          {logs.map((entry) => (
            <p key={entry.id} className={`log-line log-${entry.speaker}`}>
              <span className="log-prefix">{entry.speaker === 'computer' ? '[Computer]' : '[Paul]'}</span>
              {entry.text}
            </p>
          ))}
          {loading && (
            <p className="log-line log-computer">
              <span className="log-prefix">[Computer]</span>
              Loading, please wait...
            </p>
          )}
        </div>

        <form
          className="terminal-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <span className="prompt-caret">&gt;</span>
          <input
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="Computer, load up Celery Man, please."
            autoFocus
            disabled={loading}
          />
          <button type="submit" disabled={loading || !prompt.trim()}>
            Send
          </button>
          <button
            type="button"
            className={micActive ? 'mic-active' : ''}
            onClick={onToggleMic}
            disabled={!micSupported || loading}
            title={micSupported ? 'Voice input (beta)' : 'Mic not supported'}
          >
            {micActive ? '● Mic' : 'Mic'}
          </button>
        </form>
      </div>
    </section>
  );
}
