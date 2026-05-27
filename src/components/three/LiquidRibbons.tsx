'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LiquidRibbonsProps {
  count?: number;
  color?: string;
}

export function LiquidRibbons({ count = 5, color = '#ff0000' }: LiquidRibbonsProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const ribbonData = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const points: THREE.Vector3[] = [];
      const segments = 50;
      for (let j = 0; j <= segments; j++) {
        points.push(new THREE.Vector3(
          (Math.random() - 0.5) * 6,
          (j / segments) * 8 - 4,
          (Math.random() - 0.5) * 4
        ));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      temp.push({
        curve,
        offset: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.3 + 0.2,
        amplitude: Math.random() * 0.5 + 0.3,
      });
    }
    return temp;
  }, [count]);

  const geometry = useMemo(() => {
    const tubeGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3, -4, 0),
        new THREE.Vector3(-1, -2, 1),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1, 2, -1),
        new THREE.Vector3(3, 4, 0),
      ]),
      64,
      0.05,
      8,
      false
    );
    return tubeGeo;
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
      meshRef.current.rotation.x = Math.sin(Date.now() * 0.0005) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <tubeGeometry args={[
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-4, -3, 0),
          new THREE.Vector3(-2, -1, 1.5),
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(2, 1, -1.5),
          new THREE.Vector3(4, 3, 0),
        ]),
        128,
        0.08,
        8,
        false
      ]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.3}
        metalness={0.5}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.2}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
