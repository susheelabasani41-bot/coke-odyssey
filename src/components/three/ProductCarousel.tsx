'use client';
import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { CokeCan } from './CokeCan';
import * as THREE from 'three';

interface ProductCarouselProps {
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

const PRODUCTS = [
  { variant: 'original' as const, label: 'Coca-Cola Original', color: '#cc0000' },
  { variant: 'zero' as const, label: 'Coca-Cola Zero', color: '#000000' },
  { variant: 'diet' as const, label: 'Diet Coke', color: '#c0c0c0' },
  { variant: 'cherry' as const, label: 'Cherry Coke', color: '#8b0000' },
];

export function ProductCarousel({ activeIndex = 0 }: ProductCarouselProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Auto-rotate the carousel
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -2]}>
      {PRODUCTS.map((product, i) => {
        const angle = (i / PRODUCTS.length) * Math.PI * 2;
        const radius = 2.5;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const isHovered = hoveredIndex === i;
        const scale = isHovered ? 1.1 : 0.8;

        return (
          <group
            key={product.variant}
            position={[x, 0, z]}
            rotation={[0, -angle, 0]}
          >
            <Float speed={1 + i * 0.2} rotationIntensity={0.1} floatIntensity={0.3}>
              <group
                onPointerEnter={() => setHoveredIndex(i)}
                onPointerLeave={() => setHoveredIndex(null)}
              >
                <CokeCan
                  variant={product.variant}
                  scale={scale}
                />
              </group>
            </Float>

            {/* Flavor particles */}
            {Array.from({ length: 8 }).map((_, j) => (
              <mesh
                key={j}
                position={[
                  (Math.random() - 0.5) * 0.5,
                  (Math.random() - 0.5) * 0.5 + 0.8,
                  (Math.random() - 0.5) * 0.5,
                ]}
              >
                <sphereGeometry args={[0.015, 6, 6]} />
                <meshPhysicalMaterial
                  color={product.color}
                  emissive={product.color}
                  emissiveIntensity={0.5}
                  transparent
                  opacity={0.6}
                />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}
