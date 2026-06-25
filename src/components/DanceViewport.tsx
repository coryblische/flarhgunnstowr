import { ContactShadows, Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { SEQUENCES } from '../sequences';
import type { AppState } from '../types';
import { GumbyDancer } from '../three/GumbyDancer';

interface DanceViewportProps {
  state: AppState;
}

function formatMove(move: AppState['move']): string {
  switch (move) {
    case 'hat-wobble':
      return 'Hat Wobble';
    case 'flarhgunnstow':
      return 'Flarhgunnstow';
    case 'intense':
      return '4D Intense';
    case 'dance':
      return 'Dancing';
    default:
      return 'Standby';
  }
}

export function DanceViewport({ state }: DanceViewportProps) {
  const config = state.activeSequence ? SEQUENCES[state.activeSequence] : null;

  return (
    <section className="os-window dance-window">
      <header className="os-titlebar">
        <span>C:\\CINCO\\SEQUENCER.EXE — {config?.label ?? 'No Sequence'}</span>
        <span className="os-titlebar-actions">
          <button type="button" aria-label="Minimize">_</button>
          <button type="button" aria-label="Maximize">□</button>
          <button type="button" aria-label="Close">×</button>
        </span>
      </header>

      <div className="os-client dance-client">
        <div className="dance-viewport">
          <Canvas shadows dpr={[1, 1.5]}>
            <color attach="background" args={['#0a1628']} />
            <fog attach="fog" args={['#0a1628', 4, 12]} />
            <PerspectiveCamera makeDefault position={[0, 1.2, 3.4]} fov={42} />
            <ambientLight intensity={0.35} />
            <directionalLight
              castShadow
              intensity={1.4}
              position={[2.5, 4, 2]}
              shadow-mapSize={[1024, 1024]}
            />
            <pointLight intensity={0.6} color="#6ecbff" position={[-2, 2, 1]} />
            <pointLight intensity={0.4} color="#ff9f43" position={[2, 1, -1]} />

            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.02, 0]}>
              <circleGeometry args={[2.2, 48]} />
              <meshStandardMaterial color="#1b2a44" roughness={0.95} metalness={0.05} />
            </mesh>

            {config && (
              <GumbyDancer
                config={config}
                move={state.move}
                intensity={state.intensity}
                fourD={state.fourD}
              />
            )}

            <ContactShadows opacity={0.55} scale={4} blur={2.2} far={3} />
            <Environment preset="city" />
            <OrbitControls enablePan={false} minDistance={2.2} maxDistance={5} target={[0, 0.8, 0]} />
          </Canvas>

          {!config && (
            <div className="viewport-placeholder">
              <span>CINCO IDENTITY GENERATOR 2.5</span>
              <small>Load a sequence to begin</small>
            </div>
          )}
        </div>

        <footer className="dance-statusbar">
          <span>Sequence: {config?.label ?? 'None'}</span>
          <span>Move: {formatMove(state.move)}</span>
          <span>4D3D3D3: {state.fourD ? 'ENGAGED' : 'OFF'}</span>
        </footer>
      </div>
    </section>
  );
}
