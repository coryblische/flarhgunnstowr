import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import type { SequenceConfig } from '../types';
import { computeLimbAngles, useClayMaterial } from './danceMath';

interface LimbProps {
  material: THREE.Material;
  length?: number;
  radius?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

function Limb({ material, length = 0.55, radius = 0.07, position = [0, 0, 0], rotation = [0, 0, 0] }: LimbProps) {
  return (
    <group position={position} rotation={rotation}>
      <mesh material={material} castShadow>
        <capsuleGeometry args={[radius, length, 4, 8]} />
      </mesh>
      <mesh material={material} position={[0, -length / 2 - 0.22, 0]} castShadow>
        <capsuleGeometry args={[radius * 0.85, 0.38, 4, 8]} />
      </mesh>
    </group>
  );
}

interface GumbyDancerProps {
  config: SequenceConfig;
  move: string;
  intensity: number;
  fourD: boolean;
}

export function GumbyDancer({ config, move, intensity, fourD }: GumbyDancerProps) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const hat = useRef<THREE.Group>(null);

  const materials = useClayMaterial(config.bodyColor, config.accentColor);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pose = computeLimbAngles({ t, move, intensity, fourD });

    if (root.current) {
      root.current.position.y = pose.bodyY;
      root.current.rotation.y = pose.bodyRotY;
    }
    if (head.current) head.current.rotation.x = pose.head;
    if (torso.current) torso.current.rotation.x = pose.torso;
    if (leftArm.current) leftArm.current.rotation.z = pose.leftArm;
    if (rightArm.current) rightArm.current.rotation.z = pose.rightArm;
    if (leftLeg.current) leftLeg.current.rotation.x = pose.leftLeg;
    if (rightLeg.current) rightLeg.current.rotation.x = pose.rightLeg;
    if (hat.current) hat.current.rotation.z = pose.hat;
  });

  return (
    <group ref={root}>
      <group ref={leftLeg} position={[-0.14, 0.05, 0]}>
        <Limb material={materials.body} length={0.62} />
      </group>
      <group ref={rightLeg} position={[0.14, 0.05, 0]}>
        <Limb material={materials.body} length={0.62} />
      </group>

      <group ref={torso} position={[0, 0.55, 0]}>
        <mesh material={materials.body} castShadow>
          <capsuleGeometry args={[0.22, 0.55, 6, 10]} />
        </mesh>
        <mesh material={materials.accent} position={[0, 0.08, 0.18]} castShadow>
          <boxGeometry args={[0.38, 0.28, 0.08]} />
        </mesh>

        <group ref={leftArm} position={[-0.28, 0.22, 0]}>
          <Limb material={materials.body} length={0.58} rotation={[0, 0, 0.35]} />
        </group>
        <group ref={rightArm} position={[0.28, 0.22, 0]} rotation={[0, 0, Math.PI]}>
          <Limb material={materials.body} length={0.58} rotation={[0, 0, 0.35]} />
        </group>

        <group ref={head} position={[0, 0.62, 0]}>
          <mesh material={materials.body} castShadow>
            <sphereGeometry args={[0.24, 12, 12]} />
          </mesh>
          <mesh material={materials.face} position={[-0.07, 0.02, 0.2]}>
            <sphereGeometry args={[0.035, 6, 6]} />
          </mesh>
          <mesh material={materials.face} position={[0.07, 0.02, 0.2]}>
            <sphereGeometry args={[0.035, 6, 6]} />
          </mesh>
          <mesh material={materials.face} position={[0, -0.06, 0.19]} rotation={[0.2, 0, 0]}>
            <torusGeometry args={[0.06, 0.012, 6, 12, Math.PI]} />
          </mesh>

          {config.hat && (
            <group ref={hat} position={[0, 0.18, 0]}>
              <mesh material={materials.accent} castShadow>
                <cylinderGeometry args={[0.26, 0.26, 0.06, 12]} />
              </mesh>
              <mesh material={materials.accent} position={[0, 0.12, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.14, 0.22, 10]} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
}
