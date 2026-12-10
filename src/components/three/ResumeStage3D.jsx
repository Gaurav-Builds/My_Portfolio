import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { createResumeTexture } from '../../utils/proceduralTextures';

export default function ResumeStage3D({ profile, onDownloadResume }) {
  const cardRef = useRef();
  const frameRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { size } = useThree();
  const aspect = size.width / Math.max(size.height, 1);
  const isPhone = aspect < 0.85;

  const texture = useMemo(() => createResumeTexture(profile), [profile]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useEffect(() => {
    if (hovered) document.body.style.cursor = 'pointer';
    return () => {
      if (hovered) document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (cardRef.current) {
      const targetX = isPhone ? 0 : 2.8;
      const targetY = (isPhone ? 1.8 : 0.55) + Math.sin(t * 1.05) * 0.12;
      const targetRot = (isPhone ? 0 : -0.22) + Math.sin(t * 0.6) * 0.05;
      const targetScale = (hovered ? 1.06 : 1) * (isPhone ? 0.68 : 1);

      cardRef.current.position.x = THREE.MathUtils.damp(cardRef.current.position.x, targetX, 6, delta);
      cardRef.current.position.y = THREE.MathUtils.damp(cardRef.current.position.y, targetY, 6, delta);
      cardRef.current.rotation.y = THREE.MathUtils.damp(cardRef.current.rotation.y, targetRot, 5, delta);
      cardRef.current.scale.setScalar(THREE.MathUtils.damp(cardRef.current.scale.x, targetScale, 8, delta));
    }
    if (frameRef.current) {
      frameRef.current.rotation.z = t * 0.16;
    }
  });

  return (
    <group position={[0, 0.4, -155]}>
      {/* Flanking glowing ring behind the 3D Dossier */}
      <mesh ref={frameRef} position={[2.8, 0.5, -2]}>
        <torusGeometry args={[3.4, 0.04, 16, 64]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.4} />
      </mesh>

      {/* Clickable 3D Floating Resume Document Monolith */}
      <group ref={cardRef} position={[2.8, 0.55, 0]} rotation={[0, -0.22, 0]}>
        <mesh
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            onDownloadResume?.();
          }}
        >
          <boxGeometry args={[3.6, 4.8, 0.16]} />
          <meshStandardMaterial
            map={texture}
            emissive="#ffffff"
            emissiveMap={texture}
            emissiveIntensity={hovered ? 1.05 : 0.8}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>

        <mesh position={[0, 0, -0.1]}>
          <boxGeometry args={[3.8, 5.0, 0.1]} />
          <meshStandardMaterial color="#151519" metalness={0.85} roughness={0.28} />
        </mesh>
      </group>
    </group>
  );
}
