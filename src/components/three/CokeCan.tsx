'use client';
import { forwardRef, useRef, useMemo, useImperativeHandle } from 'react';
import { useFrame } from '@react-three/fiber';
import type { MeshPhysicalMaterial } from 'three';
import * as THREE from 'three';

interface CokeCanProps {
  position?: [number, number, number];
  scale?: number;
  color?: string;
  variant?: 'original' | 'zero' | 'diet' | 'cherry';
}

const VARIANT_COLORS = {
  original: '#cc0000',
  zero: '#000000',
  diet: '#c0c0c0',
  cherry: '#8b0000',
};

const VARIANT_LABELS = {
  original: '#ffffff',
  zero: '#ff0000',
  diet: '#ff0000',
  cherry: '#ff4444',
};

export const CokeCan = forwardRef<THREE.Mesh, CokeCanProps>(
  ({ position = [0, 0, 0], scale = 1, color, variant = 'original' }, ref) => {
    const mainColor = color || VARIANT_COLORS[variant];
    const labelColor = VARIANT_LABELS[variant];
    const innerRef = useRef<THREE.Mesh>(null);
    const dropletRefs = useRef<THREE.Mesh[]>([]);

    // Condensation droplets
    const droplets = useMemo(() => {
      const drops = [];
      for (let i = 0; i < 30; i++) {
        drops.push({
          position: [
            (Math.random() - 0.5) * 0.8,
            (Math.random() - 0.5) * 1.4,
            (Math.random() - 0.5) * 0.8,
          ] as [number, number, number],
          size: Math.random() * 0.03 + 0.01,
          speed: Math.random() * 0.3 + 0.1,
        });
      }
      return drops;
    }, []);

    // Animate droplets sliding down
    useFrame((_, delta) => {
      const mat = innerRef.current?.material as unknown as MeshPhysicalMaterial;
      if (mat) {
        mat.roughness = 0.2 + Math.sin(Date.now() * 0.001) * 0.05;
      }
    });

    return (
      <group position={position} scale={scale} ref={ref as any}>
        {/* Main can body */}
        <mesh ref={innerRef} castShadow receiveShadow>
          <cylinderGeometry args={[0.35, 0.3, 1.2, 64, 1, true]} />
          <meshPhysicalMaterial
            color={mainColor}
            metalness={0.8}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Top of can */}
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.325, 0.35, 0.05, 64]} />
          <meshPhysicalMaterial
            color="#e0e0e0"
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={2}
          />
        </mesh>

        {/* Bottom of can */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.3, 0.325, 0.05, 64]} />
          <meshPhysicalMaterial
            color={mainColor}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Label band */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.355, 0.355, 0.4, 64, 1, true]} />
          <meshPhysicalMaterial
            color={labelColor}
            metalness={0.3}
            roughness={0.5}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Silver ring top */}
        <mesh position={[0, 0.55, 0]}>
          <torusGeometry args={[0.34, 0.015, 16, 64]} />
          <meshPhysicalMaterial
            color="#e8e8e8"
            metalness={0.95}
            roughness={0.05}
            envMapIntensity={2}
          />
        </mesh>

        {/* Silver ring bottom */}
        <mesh position={[0, -0.55, 0]}>
          <torusGeometry args={[0.31, 0.015, 16, 64]} />
          <meshPhysicalMaterial
            color="#e8e8e8"
            metalness={0.95}
            roughness={0.05}
            envMapIntensity={2}
          />
        </mesh>

        {/* Condensation droplets */}
        {droplets.map((drop, i) => (
          <mesh
            key={i}
            position={drop.position}
            ref={(el) => { if (el) dropletRefs.current[i] = el; }}
          >
            <sphereGeometry args={[drop.size, 8, 8]} />
            <meshPhysicalMaterial
              color="rgba(255, 255, 255, 0.6)"
              transparent
              opacity={0.5}
              metalness={0}
              roughness={0}
              clearcoat={1}
              envMapIntensity={1}
            />
          </mesh>
        ))}
      </group>
    );
  }
);

CokeCan.displayName = 'CokeCan';
