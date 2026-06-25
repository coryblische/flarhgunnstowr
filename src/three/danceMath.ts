import { useMemo } from 'react';
import * as THREE from 'three';

export interface PoseParams {
  t: number;
  move: string;
  intensity: number;
  fourD: boolean;
}

export function useClayMaterial(color: string, accent: string) {
  return useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({
        color,
        roughness: 0.92,
        metalness: 0.04,
        flatShading: true,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: accent,
        roughness: 0.88,
        metalness: 0.08,
        flatShading: true,
      }),
      face: new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        roughness: 1,
        flatShading: true,
      }),
    }),
    [color, accent],
  );
}

function wave(t: number, speed: number, amp: number): number {
  return Math.sin(t * speed) * amp;
}

export function computeLimbAngles({ t, move, intensity, fourD }: PoseParams) {
  const speed = intensity * (fourD ? 2.2 : 1);
  const base = {
    head: 0,
    torso: 0,
    leftArm: 0,
    rightArm: 0,
    leftLeg: 0,
    rightLeg: 0,
    hat: 0,
    bodyY: Math.abs(Math.sin(t * speed * 1.4)) * 0.08 * intensity,
    bodyRotY: 0,
  };

  switch (move) {
    case 'idle':
      return {
        ...base,
        torso: wave(t, 0.8, 0.05),
        leftArm: wave(t, 0.9, 0.15),
        rightArm: wave(t, 0.9 + 0.3, 0.15),
      };
    case 'dance':
    case 'intense':
      return {
        ...base,
        head: wave(t, speed * 1.1, 0.12),
        torso: wave(t, speed, 0.18),
        leftArm: wave(t, speed * 1.3, 0.65 * intensity),
        rightArm: wave(t, speed * 1.3 + 1.2, 0.65 * intensity),
        leftLeg: wave(t, speed * 1.5, 0.45 * intensity),
        rightLeg: wave(t, speed * 1.5 + 1.5, 0.45 * intensity),
        bodyRotY: wave(t, speed * 0.6, 0.35),
      };
    case 'hat-wobble':
      return {
        ...base,
        head: wave(t, speed * 3.5, 0.35),
        hat: wave(t, speed * 4.2, 0.55),
        leftArm: 0.4,
        rightArm: -0.4,
        leftLeg: wave(t, speed, 0.2),
        rightLeg: wave(t, speed + 1, 0.2),
      };
    case 'flarhgunnstow':
      return {
        ...base,
        head: wave(t, speed * 2.8, 0.5),
        torso: wave(t, speed * 2.2, 0.4),
        leftArm: wave(t, speed * 3, 1.1),
        rightArm: wave(t, speed * 3 + 2, 1.1),
        leftLeg: wave(t, speed * 2.5, 0.9),
        rightLeg: wave(t, speed * 2.5 + 2.5, 0.9),
        bodyRotY: t * speed * 0.9,
        bodyY: Math.abs(Math.sin(t * speed * 2)) * 0.25,
      };
    default:
      return base;
  }
}
