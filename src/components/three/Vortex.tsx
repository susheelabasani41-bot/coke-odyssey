'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface VortexProps {
  progress?: number;
}

export function Vortex({ progress = 0 }: VortexProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const particleRef = useRef<THREE.Points>(null);
  
  const particleCount = 3000;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      const t = Math.random();
      const angle = t * Math.PI * 8;
      const radius = t * 5;
      const height = (Math.random() - 0.5) * 8;
      
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      
      const r = 0.6 + Math.random() * 0.4;
      const g = Math.random() * 0.1;
      const b = Math.random() * 0.1;
      cols[i * 3] = r;
      cols[i * 3 + 1] = g;
      cols[i * 3 + 2] = b;
    }
    
    return [pos, cols];
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current || !particleRef.current) return;
    
    const time = Date.now() * 0.001;
    const intensity = progress;
    
    // Rotate vortex
    meshRef.current.rotation.y += delta * 0.5 * intensity;
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.1 * intensity;
    
    // Animate particles
    const posAttr = particleRef.current.geometry.attributes.position;
    const posArray = posAttr.array as Float32Array;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = posArray[i3];
      const z = posArray[i3 + 2];
      const angle = Math.atan2(z, x);
      const radius = Math.sqrt(x * x + z * z);
      
      const newAngle = angle + delta * (1 - radius / 5) * 2 * intensity;
      const newRadius = radius + (Math.random() - 0.5) * 0.01 * intensity;
      
      posArray[i3] = Math.cos(newAngle) * newRadius;
      posArray[i3 + 2] = Math.sin(newAngle) * newRadius;
      posArray[i3 + 1] += (Math.random() - 0.5) * 0.02 * intensity;
      
      // Keep within bounds
      if (newRadius > 5 || Math.abs(posArray[i3 + 1]) > 4) {
        posArray[i3] = (Math.random() - 0.5) * 2;
        posArray[i3 + 1] = (Math.random() - 0.5) * 8;
        posArray[i3 + 2] = (Math.random() - 0.5) * 2;
      }
    }
    
    posAttr.needsUpdate = true;
    
    // Scale based on progress
    meshRef.current.scale.setScalar(0.5 + intensity * 0.5);
  });

  return (
    <group
      ref={meshRef}
      position={[0, 0, -3]}
      visible={progress > 0.1}
    >
      {/* Vortex cone */}
      <mesh>
        <coneGeometry args={[4, 6, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#ff0000"
          transparent
          opacity={0.15 * progress}
          side={THREE.DoubleSide}
          metalness={0.3}
          roughness={0.4}
          emissive="#ff0000"
          emissiveIntensity={0.3 * progress}
        />
      </mesh>

      {/* Vortex particles */}
      <points ref={particleRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={particleCount}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
            count={particleCount}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          transparent
          opacity={0.8 * progress}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          vertexColors
          sizeAttenuation
        />
      </points>

      {/* Inner glow */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#ff4444"
          transparent
          opacity={0.2 * progress}
        />
      </mesh>
    </group>
  );
}
