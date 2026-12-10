import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { createSkillTexture } from '../../utils/proceduralTextures';
import { scrollState } from './ScrollState';

function SkillMonolith({ skill, index, total, radius, isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef();

  const angle = (index / total) * Math.PI * 2;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const texture = useMemo(() => createSkillTexture(skill, isSelected), [skill, isSelected]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useEffect(() => {
    if (hovered) document.body.style.cursor = 'pointer';
    return () => {
      if (hovered) document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = isSelected ? 1.14 : hovered ? 1.08 : 1;
    meshRef.current.scale.setScalar(THREE.MathUtils.damp(meshRef.current.scale.x, targetScale, 8, delta));
  });

  return (
    <group
      ref={meshRef}
      position={[x, isSelected ? 0.45 : 0, z]}
      rotation={[0, angle, 0]}
    >
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill);
        }}
      >
        <boxGeometry args={[1.65, 2.1, 0.14]} />
        <meshStandardMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={isSelected ? 1.15 : hovered ? 0.95 : 0.72}
          roughness={0.25}
          metalness={0.25}
        />
      </mesh>
    </group>
  );
}

export default function Top10Stage3D({ skills, selectedSkill, onSelectSkill }) {
  const ringRef = useRef();
  const coreRef = useRef();
  const { size } = useThree();
  const aspect = size.width / Math.max(size.height, 1);
  const isPhone = aspect < 0.85;
  const stageScale = isPhone ? 0.72 : 1;
  const stageY = isPhone ? 1.45 : 0.4;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;

    if (ringRef.current) {
      // Scroll rotates the 3D orbital carousel smoothly
      const targetRot = (p - 0.74) * 5.2 + t * 0.08;
      ringRef.current.rotation.y = THREE.MathUtils.damp(ringRef.current.rotation.y, targetRot, 4, delta);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.45;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.25;
    }
  });

  return (
    <group position={[0, stageY, -133]} scale={stageScale}>
      {/* Central Pulsing Crimson Core */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshStandardMaterial
            color="#e50914"
            emissive="#e50914"
            emissiveIntensity={1.5}
            wireframe
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.85, 24, 24]} />
          <meshStandardMaterial
            color="#ff1e27"
            emissive="#e50914"
            emissiveIntensity={1.1}
            roughness={0.15}
            metalness={0.6}
          />
        </mesh>
      </group>

      {/* Floor Halo Ring */}
      <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.8, 6.2, 64]} />
        <meshStandardMaterial
          color="#e50914"
          emissive="#e50914"
          emissiveIntensity={1.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Orbiting 10 Ranked Skill Monoliths */}
      <group ref={ringRef}>
        {skills.map((skill, idx) => (
          <SkillMonolith
            key={skill.rank}
            skill={skill}
            index={idx}
            total={skills.length}
            radius={6.4}
            isSelected={selectedSkill?.rank === skill.rank}
            onSelect={onSelectSkill}
          />
        ))}
      </group>
    </group>
  );
}
