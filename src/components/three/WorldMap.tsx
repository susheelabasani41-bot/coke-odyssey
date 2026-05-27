'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simplified world map points (major cities coordinates mapped to 3D space)
const CITIES = [
  { lat: 40.7128, lng: -74.0060, name: 'NYC' },
  { lat: 51.5074, lng: -0.1278, name: 'London' },
  { lat: 48.8566, lng: 2.3522, name: 'Paris' },
  { lat: 35.6762, lng: 139.6503, name: 'Tokyo' },
  { lat: -33.8688, lng: 151.2093, name: 'Sydney' },
  { lat: 55.7558, lng: 37.6173, name: 'Moscow' },
  { lat: 39.9042, lng: 116.4074, name: 'Beijing' },
  { lat: 19.0760, lng: 72.8777, name: 'Mumbai' },
  { lat: -23.5505, lng: -46.6333, name: 'Sao Paulo' },
  { lat: 28.6139, lng: 77.2090, name: 'Delhi' },
  { lat: 31.2304, lng: 121.4737, name: 'Shanghai' },
  { lat: 25.0343, lng: 121.5645, name: 'Taipei' },
  { lat: 37.5665, lng: 126.9780, name: 'Seoul' },
  { lat: 41.9028, lng: 12.4964, name: 'Rome' },
  { lat: 52.5200, lng: 13.4050, name: 'Berlin' },
  { lat: 1.3521, lng: 103.8198, name: 'Singapore' },
  { lat: -1.2864, lng: 36.8172, name: 'Nairobi' },
  { lat: 30.0444, lng: 31.2357, name: 'Cairo' },
];

function latLngToPosition(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

export function WorldMap() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const glowRef = useRef<THREE.InstancedMesh>(null);
  
  const { cityPositions, connections } = useMemo(() => {
    const radius = 2.5;
    const positions = CITIES.map(c => latLngToPosition(c.lat, c.lng, radius));
    
    // Create some connections between cities
    const conns: [number, number][] = [
      [0, 1], [1, 2], [1, 5], [2, 5], [5, 6],
      [6, 10], [10, 11], [10, 12], [6, 4], [4, 3],
      [7, 6], [7, 12], [8, 0], [8, 14], [14, 1],
      [13, 2], [13, 5], [15, 10], [15, 7], [16, 8],
      [17, 5], [17, 16], [16, 8],
    ];
    
    return { cityPositions: positions, connections: conns };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    const time = Date.now() * 0.001;
    
    cityPositions.forEach((pos, i) => {
      const pulse = Math.sin(time * 2 + i * 0.5) * 0.3 + 0.7;
      dummy.position.copy(pos);
      dummy.scale.setScalar(0.06 * pulse);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    if (glowRef.current) {
      cityPositions.forEach((pos, i) => {
        const pulse = Math.sin(time * 2 + i * 0.5) * 0.3 + 0.7;
        dummy.position.copy(pos);
        dummy.scale.setScalar(0.15 * pulse);
        dummy.updateMatrix();
        glowRef.current!.setMatrixAt(i, dummy.matrix);
      });
      glowRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0, -1]}>
      {/* Connection lines */}
      {connections.map(([from, to], i) => {
        const start = cityPositions[from];
        const end = cityPositions[to];
        const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        
        return (
          <mesh key={i}>
            <tubeGeometry
              args={[
                new THREE.QuadraticBezierCurve3(start, mid.clone().add(new THREE.Vector3(0, 0.5, 0)), end),
                16,
                0.008,
                4,
                false,
              ]}
            >
            </tubeGeometry>
            <meshPhysicalMaterial
              color="#ff4444"
              transparent
              opacity={0.3}
              emissive="#ff0000"
              emissiveIntensity={0.2}
            />
          </mesh>
        );
      })}

      {/* City points */}
      <instancedMesh
        ref={meshRef}
        args={[undefined as any, undefined as any, cityPositions.length]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshPhysicalMaterial
          color="#ff0000"
          emissive="#ff0000"
          emissiveIntensity={1}
        />
      </instancedMesh>

      {/* City glow */}
      <instancedMesh
        ref={glowRef}
        args={[undefined as any, undefined as any, cityPositions.length]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color="#ff4444"
          transparent
          opacity={0.15}
        />
      </instancedMesh>
    </group>
  );
}
