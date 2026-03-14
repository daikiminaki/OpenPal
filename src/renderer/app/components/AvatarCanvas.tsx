import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { Suspense, useEffect, useRef, useState } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import type { AvatarState, CharacterEntry } from '../../../shared/types';

const AvatarModel = ({ entry, state }: { entry?: CharacterEntry; state: AvatarState }) => {
  const ref = useRef<THREE.Group>(null);
  const [scene, setScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    setScene(null);
    if (!entry?.modelPath) return;
    const loader = new GLTFLoader();
    loader.load(
      `file://${entry.modelPath}`,
      (gltf) => setScene(gltf.scene),
      undefined,
      () => setScene(null)
    );
  }, [entry?.modelPath]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const baseY = entry?.meta.defaultPosition[1] ?? 0;
    const bob = Math.sin(t * 1.2) * 0.06;
    const talk = state === 'talking' ? Math.abs(Math.sin(t * 8)) * 0.04 : 0;
    const thinkTilt = state === 'thinking' ? Math.sin(t * 4) * 0.08 : 0;
    ref.current.position.set(entry?.meta.defaultPosition[0] ?? 0, baseY + bob + talk, entry?.meta.defaultPosition[2] ?? 0);
    ref.current.rotation.set(entry?.meta.defaultRotation[0] ?? 0, (entry?.meta.defaultRotation[1] ?? 0) + thinkTilt, entry?.meta.defaultRotation[2] ?? 0);
  });

  if (!scene) {
    return (
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color="#a78bfa" transparent opacity={0.9} />
        </mesh>
      </group>
    );
  }

  return <primitive ref={ref} object={scene} scale={entry?.meta.defaultScale ?? 1} />;
};

export const AvatarCanvas = ({ entry, state }: { entry?: CharacterEntry; state: AvatarState }) => (
  <Canvas camera={{ position: [0, 0, 2.4], fov: 45 }} gl={{ alpha: true }}>
    <ambientLight intensity={1.1} />
    <directionalLight position={[1, 3, 2]} intensity={0.8} />
    <Suspense fallback={<Html center>Loading…</Html>}>
      <AvatarModel entry={entry} state={state} />
    </Suspense>
    <OrbitControls enablePan={false} enableZoom={false} autoRotate={false} />
  </Canvas>
);
