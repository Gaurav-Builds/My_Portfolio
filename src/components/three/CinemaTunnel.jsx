import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { createProjectTexture } from '../../utils/proceduralTextures';

function ProjectScreen3D({ project, index, zPos, onSelectProject }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { size } = useThree();
  const aspect = size.width / Math.max(size.height, 1);
  const isPhone = aspect < 0.85;
  const isTablet = aspect >= 0.85 && aspect < 1.2;

  const isLeft = index % 2 === 0;
  const xPos = isPhone ? (isLeft ? -0.4 : 0.4) : isTablet ? (isLeft ? -2.0 : 2.0) : (isLeft ? -3.1 : 3.1);
  const baseY = isPhone ? 1.7 : 0.35;
  const baseRotY = isPhone ? (isLeft ? 0.08 : -0.08) : (isLeft ? 0.36 : -0.36);
  const baseScale = isPhone ? 0.72 : isTablet ? 0.86 : 1;

  const texture = useMemo(
    () => createProjectTexture(project, `EP ${String(index + 1).padStart(2, '0')}`),
    [project, index]
  );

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
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const camZ = state.camera.position.z;
    const dist = Math.abs(camZ - zPos);
    const proximity = THREE.MathUtils.clamp(1 - dist / 18, 0, 1);

    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, xPos, 6, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      baseY + Math.sin(t * 1.1 + index) * 0.11,
      6,
      delta
    );
    const targetRotY = baseRotY * (1 - proximity * 0.35);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 5, delta);

    const targetScale = (hovered ? 1.07 : 1 + proximity * 0.05) * baseScale;
    groupRef.current.scale.setScalar(THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, delta));
  });

  return (
    <group ref={groupRef} position={[xPos, 0.35, zPos]} rotation={[0, baseRotY, 0]}>
      {/* Interactive Cinema Screen */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProject(project);
        }}
      >
        <boxGeometry args={[5.4, 3.05, 0.14]} />
        <meshStandardMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={hovered ? 1.05 : 0.78}
          roughness={0.25}
          metalness={0.18}
        />
      </mesh>

      {/* Dark Bezel Backing */}
      <mesh position={[0, 0, -0.1]}>
        <boxGeometry args={[5.62, 3.26, 0.1]} />
        <meshStandardMaterial color="#141418" metalness={0.8} roughness={0.32} />
      </mesh>

      {/* Glowing Edge Strip */}
      <mesh position={[isLeft ? 2.82 : -2.82, 0, 0.04]}>
        <boxGeometry args={[0.06, 3.26, 0.14]} />
        <meshStandardMaterial
          color={project.accent}
          emissive={project.accent}
          emissiveIntensity={hovered ? 2.2 : 1.3}
        />
      </mesh>
    </group>
  );
}

export default function CinemaTunnel({ projects, onSelectProject }) {
  // Architectural ribs spanning z = -26 to z = -114
  const ribPositions = useMemo(() => {
    const arr = [];
    for (let z = -26; z >= -114; z -= 8) {
      arr.push(z);
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Tunnel Floor Light Rails */}
      <mesh position={[-4.2, -2.55, -70]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 96]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[4.2, -2.55, -70]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 96]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.5} />
      </mesh>

      {/* Subtle Dark Reflective Floor Strip */}
      <mesh position={[0, -2.6, -70]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 180]} />
        <meshStandardMaterial color="#0b0b0e" metalness={0.88} roughness={0.28} />
      </mesh>

      {/* Architectural Cinema Arches */}
      {ribPositions.map((z, idx) => (
        <group key={z} position={[0, 0.2, z]}>
          {/* Left Pillar */}
          <mesh position={[-5.8, 0, 0]}>
            <boxGeometry args={[0.18, 5.6, 0.22]} />
            <meshStandardMaterial color="#1c1c22" metalness={0.85} roughness={0.3} />
          </mesh>
          {/* Right Pillar */}
          <mesh position={[5.8, 0, 0]}>
            <boxGeometry args={[0.18, 5.6, 0.22]} />
            <meshStandardMaterial color="#1c1c22" metalness={0.85} roughness={0.3} />
          </mesh>
          {/* Top Crossbeam with Neon Strip */}
          <mesh position={[0, 2.85, 0]}>
            <boxGeometry args={[11.8, 0.16, 0.22]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#e50914' : '#2b2b33'}
              emissive={idx % 2 === 0 ? '#e50914' : '#000000'}
              emissiveIntensity={idx % 2 === 0 ? 1.1 : 0}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Interactive 3D Project Screens */}
      {projects.map((project, index) => (
        <ProjectScreen3D
          key={`${project.id}-${index}`}
          project={project}
          index={index}
          zPos={-34 - index * 14}
          onSelectProject={onSelectProject}
        />
      ))}
    </group>
  );
}
