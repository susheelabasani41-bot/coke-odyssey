'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, DepthOfField } from '@react-three/postprocessing';
import { useMousePosition } from '@/hooks/useMousePosition';
import { CokeCan } from './CokeCan';
import { ParticleSystem } from './ParticleSystem';
import { Bubbles } from './Bubbles';
import { LiquidRibbons } from './LiquidRibbons';
import { IceCrystals } from './IceCrystals';
import { WorldMap } from './WorldMap';
import { ProductCarousel } from './ProductCarousel';
import { Vortex } from './Vortex';
import * as THREE from 'three';

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        color="#ff4444"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight
        position={[-3, 2, -5]}
        intensity={0.8}
        color="#ffffff"
      />
      <pointLight position={[0, 3, 2]} intensity={0.5} color="#ff0000" />
      <spotLight
        position={[0, 8, 0]}
        angle={0.5}
        penumbra={0.5}
        intensity={3}
        color="#ff2222"
        distance={20}
        castShadow
      />
    </>
  );
}

function CameraController({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const { normalizedX, normalizedY } = useMousePosition();
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ camera }) => {
    if (groupRef.current) {
      // Parallax effect based on mouse
      const targetX = normalizedX * 0.3;
      const targetY = normalizedY * 0.2;
      
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.02;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.02;
      
      // Scroll-based camera movement
      const scrollOffset = scrollProgress * 2;
      camera.position.z = 5 + scrollOffset * 0.5;
      camera.position.y = 0 - scrollOffset * 0.2;
      camera.lookAt(0, 0, 0);
    }
  });

  return <group ref={groupRef} />;
}

function SceneContent({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const canRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (canRef.current) {
      canRef.current.rotation.y += delta * 0.3;
      canRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.15;
    }
  });

  // Compute section progress values (0 to 1 for each section)
  const heroProg = Math.max(0, Math.min(1, (scrollProgress - 0.00) / 0.15));
  const formulaProg = Math.max(0, Math.min(1, (scrollProgress - 0.15) / 0.15));
  const iceProg = Math.max(0, Math.min(1, (scrollProgress - 0.30) / 0.15));
  const globalProg = Math.max(0, Math.min(1, (scrollProgress - 0.45) / 0.15));
  const productProg = Math.max(0, Math.min(1, (scrollProgress - 0.60) / 0.15));
  const ctaProg = Math.max(0, Math.min(1, (scrollProgress - 0.80) / 0.20));

  return (
    <>
      <CameraController scrollProgress={scrollProgress} />
      <SceneLights />
      
      {/* Hero — Main Coke Can */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <CokeCan ref={canRef} />
      </Float>
      
      {/* Section 1: The Formula — Liquid Ribbons */}
      <group visible={formulaProg > 0.1}>
        <LiquidRibbons count={5} color="#ff0000" />
      </group>
      
      {/* Section 2: Ice Cold — Ice Crystals */}
      <IceCrystals count={60} progress={iceProg} />
      
      {/* Section 3: Global Culture — World Map */}
      <group visible={globalProg > 0.1}>
        <WorldMap />
      </group>
      
      {/* Section 4: Products — Product Carousel */}
      <group visible={productProg > 0.1}>
        <ProductCarousel activeIndex={0} />
      </group>
      
      {/* Section 5: Final CTA — Vortex */}
      <Vortex progress={ctaProg} />
      
      {/* Ambient particles */}
      <ParticleSystem count={2000} />
      <Bubbles count={150} />
      
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.6}
        scale={8}
        blur={2.5}
        far={4}
      />
      
      <Environment preset="studio" />
    </>
  );
}

export function Scene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      shadows
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <color attach="background" args={['#0a0000']} />
      <fog attach="fog" args={['#0a0000', 8, 30]} />
      
      <SceneContent scrollProgress={scrollProgress} />
      
      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration
          offset={new THREE.Vector2(0.002, 0.002)}
        />
        <DepthOfField
          focusDistance={0}
          focalLength={0.02}
          bokehScale={2}
        />
      </EffectComposer>
    </Canvas>
  );
}
