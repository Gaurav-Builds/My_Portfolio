import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import { Component, Suspense, useRef } from 'react';
import CameraRig from './CameraRig';
import NetflixGateway from './NetflixGateway';
import HeroBillboard3D from './HeroBillboard3D';
import CinemaTunnel from './CinemaTunnel';
import Top10Stage3D from './Top10Stage3D';
import ResumeStage3D from './ResumeStage3D';
import FinaleStage3D from './FinaleStage3D';
import { scrollState } from './ScrollState';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function MovingSpotLight() {
  const lightRef = useRef();
  useFrame(() => {
    if (!lightRef.current) return;
    const z = 12 - scrollState.progress * 182;
    lightRef.current.position.z = z - 4;
  });

  return <pointLight ref={lightRef} position={[0, 3.2, 8]} intensity={32} distance={34} color="#ff2a36" />;
}

export default function PortfolioCanvas({
  data,
  orderedProjects,
  selectedSkill,
  onSelectProject,
  onSelectSkill,
  onSelectFeatured,
  onDownloadResume,
  onJumpToFeature,
  onJumpToResume,
  onWebGLError,
}) {
  const containerRef = useRef(null);

  return (
    <WebGLErrorBoundary onError={onWebGLError}>
      <div ref={containerRef} style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.4, 12], fov: 50, near: 0.1, far: 140 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              // Ignore context loss caused by React unmounting Canvas when switching to Classic View
              if (!containerRef.current || !document.body.contains(gl.domElement)) return;
              e.preventDefault();
              onWebGLError?.();
            });
          }}
        >
          <color attach="background" args={['#09090b']} />
          <fog attach="fog" args={['#09090b', 14, 62]} />

          <ambientLight intensity={0.42} />
          <directionalLight position={[6, 10, 12]} intensity={1.1} color="#ffffff" />
          <pointLight position={[0, 2, 4]} intensity={25} distance={24} color="#e50914" />
          <pointLight position={[0, 2, -20]} intensity={20} distance={25} color="#ffffff" />
          <pointLight position={[0, 3, -133]} intensity={35} distance={28} color="#e50914" />
          <pointLight position={[0, 2, -155]} intensity={32} distance={26} color="#ffffff" />
          <pointLight position={[0, 2, -176]} intensity={38} distance={30} color="#e50914" />
          <MovingSpotLight />

          <Stars radius={45} depth={120} count={1400} factor={3.0} saturation={0.2} fade speed={0.4} />
          <Sparkles
            count={80}
            scale={[14, 8, 195]}
            position={[0, 0.5, -85]}
            size={2.2}
            speed={0.35}
            color="#ff4b55"
          />

          <CameraRig />
          <Suspense fallback={null}>
            <NetflixGateway onSelectCenter={onJumpToFeature} onSelectWing={onJumpToResume} />
            <HeroBillboard3D profile={data.profile} onSelectFeatured={onSelectFeatured} />
          </Suspense>
          <CinemaTunnel projects={orderedProjects} onSelectProject={onSelectProject} />
          <Top10Stage3D
            skills={data.topSkills}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
          />
          <ResumeStage3D profile={data.profile} onDownloadResume={onDownloadResume} />
          <FinaleStage3D />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
