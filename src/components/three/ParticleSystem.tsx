'use client';
import { useRef, useMemo, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemProps {
  count?: number;
  color?: string;
  size?: number;
}

export function ParticleSystem({ count = 2000, color = '#ff4444', size = 0.02 }: ParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();
  
  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 8 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 2;
      
      pos[i * 3] = Math.sin(theta) * Math.cos(phi) * radius;
      pos[i * 3 + 1] = Math.sin(theta) * Math.sin(phi) * radius * 0.5;
      pos[i * 3 + 2] = Math.cos(theta) * radius;
      
      vel[i * 3] = (Math.random() - 0.5) * 0.01;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
      
      // Color variation
      const r = Math.random() * 0.3 + 0.7;
      const g = Math.random() * 0.1;
      const b = Math.random() * 0.1;
      cols[i * 3] = r;
      cols[i * 3 + 1] = g;
      cols[i * 3 + 2] = b;
    }
    
    return [pos, vel, cols];
  }, [count]);

  const mouseInfluence = useCallback((index: number, mouseX: number, mouseY: number) => {
    if (!pointsRef.current) return;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    const posArray = positionsAttr.array as Float32Array;
    
    const dx = posArray[index * 3] - mouseX * 5;
    const dy = posArray[index * 3 + 1] - mouseY * 3;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < 3) {
      const force = (1 - dist / 3) * 0.02;
      velocities[index * 3] += dx * force;
      velocities[index * 3 + 1] += dy * force;
    }
  }, [velocities]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    const posArray = positionsAttr.array as Float32Array;
    
    const mouseX = mouse.x;
    const mouseY = mouse.y;
    
    for (let i = 0; i < count; i++) {
      mouseInfluence(i, mouseX, mouseY);
      
      posArray[i * 3] += velocities[i * 3];
      posArray[i * 3 + 1] += velocities[i * 3 + 1];
      posArray[i * 3 + 2] += velocities[i * 3 + 2];
      
      // Damping
      velocities[i * 3] *= 0.99;
      velocities[i * 3 + 1] *= 0.99;
      velocities[i * 3 + 2] *= 0.99;
      
      // Keep within bounds
      const dist = Math.sqrt(
        posArray[i * 3] ** 2 +
        posArray[i * 3 + 1] ** 2 +
        posArray[i * 3 + 2] ** 2
      );
      
      if (dist > 10) {
        posArray[i * 3] *= 0.95;
        posArray[i * 3 + 1] *= 0.95;
        posArray[i * 3 + 2] *= 0.95;
      }
    }
    
    positionsAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        vertexColors
        sizeAttenuation
      />
    </points>
  );
}
