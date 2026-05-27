'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface IceCrystalsProps {
  count?: number;
  progress?: number;
}

function createCrystalGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const normals: number[] = [];
  
  // Create a shard-like crystal
  const h = Math.random() * 0.5 + 0.3;
  const w = Math.random() * 0.1 + 0.05;
  const d = Math.random() * 0.1 + 0.05;
  
  // Tip
  vertices.push(0, h, 0);
  // Base points
  vertices.push(-w, -h * 0.3, -d);
  vertices.push(w, -h * 0.3, -d);
  vertices.push(0, -h * 0.3, d);
  
  // Normals
  for (let i = 0; i < 3; i++) {
    normals.push(0, 0.5, 0.5);
  }
  
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 1, 1, 2, 3]);
  
  return geo;
}

export function IceCrystals({ count = 60, progress = 0 }: IceCrystalsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const data = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 4 + 1;
      temp.push({
        position: [
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 5,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ] as [number, number, number],
        scale: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => createCrystalGeometry(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    data.forEach((crystal, i) => {
      const scale = crystal.scale * (0.3 + progress * 0.7);
      dummy.position.set(...crystal.position);
      dummy.rotation.set(
        crystal.rotation[0] + Date.now() * 0.0001 * crystal.speed,
        crystal.rotation[1] + Date.now() * 0.0002 * crystal.speed,
        crystal.rotation[2] + Date.now() * 0.0001 * crystal.speed,
      );
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined as any, count]}
      visible={progress > 0.1}
    >
      <meshPhysicalMaterial
        color="#aaddff"
        transparent
        opacity={0.7 * progress}
        metalness={0.1}
        roughness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={1.5}
        emissive="#88ccff"
        emissiveIntensity={0.15 * progress}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}
