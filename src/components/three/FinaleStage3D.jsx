import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export default function FinaleStage3D() {
  const portalRef = useRef();
  const outerRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (portalRef.current) {
      portalRef.current.rotation.z = t * 0.22;
    }
    if (outerRef.current) {
      outerRef.current.rotation.z = -t * 0.14;
    }
  });

  return (
    <group position={[0, 0.8, -180]}>
      {/* Grand Crimson Horizon Portal */}
      <mesh ref={portalRef}>
        <torusGeometry args={[5.6, 0.08, 20, 80]} />
        <meshStandardMaterial color="#e50914" emissive="#e50914" emissiveIntensity={1.8} />
      </mesh>

      <mesh ref={outerRef}>
        <torusGeometry args={[7.2, 0.04, 16, 80]} />
        <meshStandardMaterial color="#ff4d57" emissive="#e50914" emissiveIntensity={1.1} />
      </mesh>

      {/* Ascending Light Pillars flanking Finale */}
      {[-6.5, -4.5, 4.5, 6.5].map((x, idx) => (
        <mesh key={x} position={[x, 0.5, 2 + (idx % 2) * 1.5]}>
          <boxGeometry args={[0.12, 8.5, 0.12]} />
          <meshStandardMaterial
            color="#e50914"
            emissive="#e50914"
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  );
}
