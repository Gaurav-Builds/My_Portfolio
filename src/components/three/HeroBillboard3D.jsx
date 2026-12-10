import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { createBillboardTexture } from '../../utils/proceduralTextures';
import { scrollState } from './ScrollState';

export default function HeroBillboard3D({ profile, onSelectFeatured }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { size } = useThree();
  const aspect = size.width / Math.max(size.height, 1);
  const isPhone = aspect < 0.85;
  const isTablet = aspect >= 0.85 && aspect < 1.2;

  const portraitTex = useLoader(THREE.TextureLoader, '/images/gaurav-black-suit-red.webp');

  const texture = useMemo(() => {
    return createBillboardTexture(profile, portraitTex?.image || null);
  }, [profile, portraitTex]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const baseX = isPhone ? 0 : isTablet ? 0.6 : 1.4;
    const baseY = isPhone ? 1.85 : 0.45;
    const baseRotY = isPhone ? 0 : -0.14;
    const baseScale = isPhone ? 0.64 : isTablet ? 0.84 : 1;

    const targetRotY = baseRotY + scrollState.pointerX * 0.08;
    const targetScale = (hovered ? 1.03 : 1) * baseScale;

    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, baseX, 6, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      baseY + Math.sin(t * 0.85) * 0.08,
      6,
      delta
    );
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 5, delta);
    groupRef.current.scale.setScalar(THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, delta));
  });

  return (
    <group ref={groupRef} position={[1.4, 0.45, -20.5]} rotation={[0, -0.14, 0]}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectFeatured?.();
        }}
      >
        <boxGeometry args={[9.6, 5.4, 0.22]} />
        <meshStandardMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={hovered ? 0.95 : 0.78}
          roughness={0.28}
          metalness={0.2}
        />
      </mesh>

      <mesh position={[0, 0, -0.14]}>
        <boxGeometry args={[9.95, 5.75, 0.14]} />
        <meshStandardMaterial color="#18181c" metalness={0.85} roughness={0.3} />
      </mesh>

      <mesh position={[0, 2.94, 0.02]}>
        <boxGeometry args={[9.95, 0.07, 0.25]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, -2.94, 0.02]}>
        <boxGeometry args={[9.95, 0.07, 0.25]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}
