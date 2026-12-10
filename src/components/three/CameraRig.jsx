import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { scrollState } from './ScrollState';

// Waypoints defining the continuous 3D camera journey from Intro -> Billboard -> Tunnel -> Top10 -> Resume -> Finale
const CAMERA_WAYPOINTS = [
  { p: 0.0, pos: [0, 0.5, 12.6], look: [0, 0.55, -6] },
  { p: 0.10, pos: [0, 0.45, 1.5], look: [0, 0.35, -18] },
  { p: 0.19, pos: [-1.8, 0.5, -10.5], look: [1.2, 0.3, -20] },
  { p: 0.28, pos: [1.4, 0.4, -27], look: [-2.6, 0.3, -34] }, // Ep 1 (left)
  { p: 0.34, pos: [-1.4, 0.4, -41], look: [2.6, 0.3, -48] }, // Ep 2 (right)
  { p: 0.40, pos: [1.4, 0.4, -55], look: [-2.6, 0.3, -62] }, // Ep 3 (left)
  { p: 0.46, pos: [-1.4, 0.4, -69], look: [2.6, 0.3, -76] }, // Ep 4 (right)
  { p: 0.52, pos: [1.4, 0.4, -83], look: [-2.6, 0.3, -90] }, // Ep 5 (left)
  { p: 0.58, pos: [-1.4, 0.4, -97], look: [2.6, 0.3, -104] }, // Ep 6 (right)
  { p: 0.67, pos: [0, 2.2, -120], look: [0, 0.4, -133] }, // Top 10 Amphitheater
  { p: 0.83, pos: [-1.5, 0.8, -145], look: [2.2, 0.7, -155] }, // 3D Resume Vault
  { p: 1.0, pos: [0, 0.9, -166], look: [0, 0.9, -182] }, // Finale Portal
];

function sampleCurve(progress, field) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  for (let i = 0; i < CAMERA_WAYPOINTS.length - 1; i++) {
    const a = CAMERA_WAYPOINTS[i];
    const b = CAMERA_WAYPOINTS[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const t = (clamped - a.p) / (b.p - a.p || 1);
      const smooth = t * t * (3 - 2 * t);
      return [
        THREE.MathUtils.lerp(a[field][0], b[field][0], smooth),
        THREE.MathUtils.lerp(a[field][1], b[field][1], smooth),
        THREE.MathUtils.lerp(a[field][2], b[field][2], smooth),
      ];
    }
  }
  return CAMERA_WAYPOINTS[CAMERA_WAYPOINTS.length - 1][field];
}

export default function CameraRig() {
  const { camera, size } = useThree();
  const targetLook = useRef(new THREE.Vector3(0, 0.2, -6));
  const currentLook = useRef(new THREE.Vector3(0, 0.2, -6));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const aspect = size.width / Math.max(size.height, 1);
    const isPhone = aspect < 0.85;
    const isTablet = aspect >= 0.85 && aspect < 1.2;

    // Dynamically adjust FOV so narrow portrait phones frame the full 3D tunnel & portraits
    const targetFov = isPhone ? 68 : isTablet ? 58 : 50;
    if (Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 6, dt);
      camera.updateProjectionMatrix();
    }

    const prev = scrollState.progress;
    scrollState.progress = THREE.MathUtils.damp(
      scrollState.progress,
      scrollState.targetProgress,
      5.5,
      dt
    );
    scrollState.velocity = (scrollState.progress - prev) / Math.max(dt, 0.001);

    const pos = sampleCurve(scrollState.progress, 'pos');
    const look = sampleCurve(scrollState.progress, 'look');

    // On narrow portrait phones, center X-sway and shift look slightly down so 3D scenes sit in the upper viewport above HUD cards
    const xPos = isPhone ? pos[0] * 0.15 : isTablet ? pos[0] * 0.65 : pos[0];
    const xLook = isPhone ? look[0] * 0.14 : isTablet ? look[0] * 0.65 : look[0];
    const zPullBack = isPhone ? 2.6 : isTablet ? 1.0 : 0;
    const yLookOffset = isPhone ? -0.95 : 0;

    const parallaxX = scrollState.pointerX * (isPhone ? 0.2 : 0.55);
    const parallaxY = scrollState.pointerY * (isPhone ? 0.15 : 0.35);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, xPos + parallaxX, 6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pos[1] + parallaxY, 6, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, pos[2] + zPullBack, 6, dt);

    targetLook.current.set(
      xLook + parallaxX * 0.35,
      look[1] + yLookOffset + parallaxY * 0.25,
      look[2]
    );
    currentLook.current.lerp(targetLook.current, 1 - Math.exp(-7 * dt));
    camera.lookAt(currentLook.current);

    const bank = THREE.MathUtils.clamp(-camera.position.x * 0.018, -0.05, 0.05);
    camera.rotation.z = THREE.MathUtils.damp(camera.rotation.z, bank, 5, dt);
  });

  return null;
}
