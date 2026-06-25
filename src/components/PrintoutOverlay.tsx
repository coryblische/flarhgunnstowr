interface PrintoutOverlayProps {
  visible: boolean;
  onClose: () => void;
}

export function PrintoutOverlay({ visible, onClose }: PrintoutOverlayProps) {
  if (!visible) return null;

  return (
    <div className="printout-overlay" role="dialog" aria-label="Oyster smiling printout">
      <div className="printout-sheet">
        <header>PRINTOUT — OYSTER SMILING</header>
        <div className="printout-art">
          <svg viewBox="0 0 240 320" aria-hidden="true">
            <rect width="240" height="320" fill="#f5f0e6" />
            <ellipse cx="120" cy="95" rx="52" ry="58" fill="#3d5a45" />
            <ellipse cx="95" cy="88" rx="8" ry="10" fill="#111" />
            <ellipse cx="145" cy="88" rx="8" ry="10" fill="#111" />
            <path d="M88 118 Q120 150 152 118" stroke="#111" strokeWidth="6" fill="none" strokeLinecap="round" />
            <rect x="78" y="150" width="84" height="110" rx="18" fill="#3d5a45" />
            <rect x="92" y="165" width="56" height="28" rx="6" fill="#ff6b35" />
          </svg>
        </div>
        <footer>CINCO OUTPUT DEVICE — OK</footer>
        <button type="button" onClick={onClose}>
          Close printout
        </button>
      </div>
    </div>
  );
}
