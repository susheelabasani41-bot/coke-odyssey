'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BubblesProps {
  count?: number;
  spread?: number;
  size?: [number, number];
}

export function Bubbles({ count = 150, spread = 6, size = [0.02, 0.08] }: BubblesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const data = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * spread * 2,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread * 2,
        ] as [number, number, number],
        size: Math.random() * (size[1] - size[0]) + size[0],
        speed: Math.random() * 0.2 + 0.05,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 2 + 1,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }
    return temp;
  }, [count, spread, size]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    
    data.forEach((bubble, i) => {
      // Float upward
      bubble.position[1] += bubble.speed * delta;
      bubble.wobble += bubble.wobbleSpeed * delta;
      
      // Wobble effect
      bubble.position[0] += Math.sin(bubble.wobble) * 0.003;
      bubble.position[2] += Math.cos(bubble.wobble * 0.7) * 0.003;
      
      // Reset when too high
      if (bubble.position[1] > spread) {
        bubble.position[1] = -spread;
        bubble.position[0] = (Math.random() - 0.5) * spread * 2;
        bubble.position[2] = (Math.random() - 0.5) * spread * 2;
      }
      
      dummy.position.set(...bubble.position);
      dummy.scale.setScalar(bubble.size);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined as any, undefined as any, count]}
      castShadow
    >
      <sphereGeometry args={[1, 16, 16]} />
      <meshPhysicalMaterial
        color="#ffffff"
        transparent
        opacity={0.15}
        metalness={0}
        roughness={0}
        clearcoat={1}
        clearcoatRoughness={0}
        envMapIntensity={0.5}
        transmission={0.9}
        thickness={0.5}
      />
    </instancedMesh>
  );
}
