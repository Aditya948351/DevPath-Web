'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useRef, useEffect, Suspense, useState } from 'react';
import * as THREE from 'three';

function CommunityLogo3D() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [logoTexture, setLogoTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    let loadedTex: THREE.Texture | null = null;

    loader.load('/DevPath-logo.webp', (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      loadedTex = tex;
      setLogoTexture(tex);
    });

    return () => {
      active = false;
      if (loadedTex) loadedTex.dispose();
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetRotationY = mouse.current.x * (Math.PI / 4);
      const targetRotationX = mouse.current.y * (Math.PI / 8);
      groupRef.current.rotation.y +=
        (targetRotationY - groupRef.current.rotation.y) * delta * 4;
      groupRef.current.rotation.x +=
        (targetRotationX - groupRef.current.rotation.x) * delta * 4;
      groupRef.current.position.y =
        0.35 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.35, 0]}>
      {/* Metallic outer coin rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.45, 0.14, 64] as any} />
        <meshStandardMaterial
          color="#FFB800"
          roughness={0.25}
          metalness={0.85}
          emissive="#FFB800"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Front face with DevPath community logo */}
      <mesh position={[0, 0, 0.075]}>
        <circleGeometry args={[1.38, 64] as any} />
        <meshStandardMaterial
          map={logoTexture}
          color={logoTexture ? '#ffffff' : '#0B1120'}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Back face with DevPath community logo */}
      <mesh position={[0, 0, -0.075]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.38, 64] as any} />
        <meshStandardMaterial
          map={logoTexture}
          color={logoTexture ? '#ffffff' : '#0B1120'}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

export default function HeaderScene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.1} />
          <directionalLight position={[5, 5, 5]} intensity={1.4} />
          <CommunityLogo3D />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
