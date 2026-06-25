type RecognitionCtor = new () => SpeechRecognition;

function getRecognitionCtor(): RecognitionCtor | null {
  const w = window as Window & {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isMicSupported(): boolean {
  return getRecognitionCtor() !== null;
}

export function createMicSession(
  onResult: (transcript: string) => void,
  onError?: (message: string) => void,
): { start: () => void; stop: () => void } {
  const Ctor = getRecognitionCtor();
  if (!Ctor) {
    return {
      start: () => onError?.('Speech recognition not supported in this browser.'),
      stop: () => undefined,
    };
  }

  const recognition = new Ctor();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onresult = (event: SpeechRecognitionEvent) => {
    const transcript = event.results[0]?.[0]?.transcript?.trim();
    if (transcript) onResult(transcript);
  };

  recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
    onError?.(event.error === 'not-allowed' ? 'Microphone permission denied.' : event.error);
  };

  return {
    start: () => recognition.start(),
    stop: () => recognition.stop(),
  };
}
