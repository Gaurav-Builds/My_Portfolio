import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { scrollState } from './ScrollState';

function PortraitFrame({ texture, position, rotation = [0, 0, 0], size, scaleMultiplier = 1, onClick, delay = 0 }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) document.body.style.cursor = 'pointer';
    return () => {
      if (hovered) document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;
    const passFactor = THREE.MathUtils.clamp(p / 0.14, 0, 1);

    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      position[1] + Math.sin(t * 1.15 + delay) * 0.1,
      6,
      delta
    );
    const spreadX = position[0] === 0 ? 0 : Math.sign(position[0]) * passFactor * 1.3;
    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      position[0] + spreadX,
      5,
      delta
    );
    const targetScale = (hovered ? 1.06 : 1) * scaleMultiplier;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, delta)
    );
  });

  const [w, h] = size;

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
      >
        <boxGeometry args={[w, h, 0.12]} />
        <meshStandardMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={hovered ? 1.05 : 0.85}
          roughness={0.22}
          metalness={0.18}
        />
      </mesh>

      <mesh position={[0, 0, -0.09]}>
        <boxGeometry args={[w + 0.18, h + 0.18, 0.08]} />
        <meshStandardMaterial color="#141418" metalness={0.85} roughness={0.28} />
      </mesh>

      <mesh position={[0, h / 2 + 0.05, 0.03]}>
        <boxGeometry args={[w + 0.18, 0.05, 0.14]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.7} />
      </mesh>
      <mesh position={[0, -h / 2 - 0.05, 0.03]}>
        <boxGeometry args={[w + 0.18, 0.05, 0.14]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.7} />
      </mesh>
    </group>
  );
}

export default function NetflixGateway({ onSelectCenter, onSelectWing }) {
  const ringsRef = useRef([]);
  const { size } = useThree();
  const aspect = size.width / Math.max(size.height, 1);
  const isPhone = aspect < 0.85;
  const isTablet = aspect >= 0.85 && aspect < 1.2;

  const wingX = isPhone ? 1.78 : isTablet ? 2.95 : 3.75;
  const centerY = isPhone ? 2.15 : 1.45;
  const wingY = isPhone ? 1.9 : 1.28;
  const portraitScale = isPhone ? 0.62 : isTablet ? 0.86 : 1;

  const [suitTex, stageTex, blazerTex] = useLoader(THREE.TextureLoader, [
    '/images/gaurav-black-suit-red.webp',
    '/images/gaurav-stage-red.webp',
    '/images/gaurav-blazer-red.webp',
  ]);

  useEffect(() => {
    [suitTex, stageTex, blazerTex].forEach((tex) => {
      if (tex) {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
      }
    });
  }, [suitTex, stageTex, blazerTex]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;

    ringsRef.current.forEach((ring, idx) => {
      if (!ring) return;
      ring.rotation.z = t * (idx % 2 === 0 ? 0.18 : -0.14) + p * 3.5;
    });
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Centerpiece Hero Portrait */}
      <PortraitFrame
        texture={suitTex}
        position={[0, centerY, 2.2]}
        rotation={[0, 0, 0]}
        size={[2.35, 3.12]}
        scaleMultiplier={portraitScale}
        delay={0}
        onClick={onSelectCenter}
      />

      {/* Left Wing: Parul University Stage Speaking Photo */}
      <PortraitFrame
        texture={stageTex}
        position={[-wingX, wingY, 1.1]}
        rotation={[0, 0.38, 0]}
        size={[2.75, 1.85]}
        scaleMultiplier={portraitScale}
        delay={1.4}
        onClick={onSelectWing}
      />

      {/* Right Wing: Red-Black Blazer Portrait */}
      <PortraitFrame
        texture={blazerTex}
        position={[wingX, wingY + 0.08, 1.1]}
        rotation={[0, -0.38, 0]}
        size={[2.35, 2.58]}
        scaleMultiplier={portraitScale}
        delay={2.6}
        onClick={onSelectWing}
      />

      {/* Concentric Cinema Portal Frames leading into the Billboard */}
      {[1.5, -2.5, -6.5].map((zPos, i) => (
        <mesh
          key={zPos}
          ref={(el) => (ringsRef.current[i] = el)}
          position={[0, isPhone ? 1.4 : 0.9, zPos]}
        >
          <torusGeometry args={[4.6 + i * 0.72, 0.045, 16, 64]} />
          <meshStandardMaterial
            color="#e50914"
            emissive="#e50914"
            emissiveIntensity={1.45 - i * 0.25}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
