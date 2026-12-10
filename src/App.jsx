import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { PORTFOLIO_DATA } from './data/portfolioData';
import PortfolioCanvas from './components/three/PortfolioCanvas';
import {
  getActiveChapter,
  getActiveProjectIndex,
  scrollState,
} from './components/three/ScrollState';
import Navbar from './components/ui/Navbar';
import ChapterScrubber from './components/ui/ChapterScrubber';
import ScrollOverlay from './components/ui/ScrollOverlay';
import ClassicView from './components/ui/ClassicView';
import ProjectModal from './components/ui/ProjectModal';
import MyListDrawer from './components/ui/MyListDrawer';
import { soundEngine } from './utils/sound';

function hasWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function App() {
  const lenisRef = useRef(null);
  const autoCruiseRef = useRef(false);

  const [webglUnavailable, setWebglUnavailable] = useState(() => !hasWebGLSupport());
  const [viewMode, setViewMode] = useState(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return reduced || !hasWebGLSupport() ? 'classic' : '3d';
  });

  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('intro');
  const [activeProjectIndex, setActiveProjectIndex] = useState(-1);

  const [viewerProfile, setViewerProfile] = useState(PORTFOLIO_DATA.viewerProfiles[0]);
  const [selectedSkill, setSelectedSkill] = useState(PORTFOLIO_DATA.topSkills[0]);
  const [modalProject, setModalProject] = useState(null);
  const [myListOpen, setMyListOpen] = useState(false);

  const [soundOn, setSoundOn] = useState(false);
  const [autoCruise, setAutoCruise] = useState(false);
  const [toast, setToast] = useState(null);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('devflix_saved');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [likedIds, setLikedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('devflix_liked');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Dynamically order projects based on the active "Who's Watching?" persona
  const orderedProjects = useMemo(() => {
    const order = viewerProfile.priorityProjectIds || [];
    const byId = new Map(PORTFOLIO_DATA.projects.map((p) => [p.id, p]));
    const prioritized = order.map((id) => byId.get(id)).filter(Boolean);
    const remaining = PORTFOLIO_DATA.projects.filter((p) => !order.includes(p.id));
    return [...prioritized, ...remaining];
  }, [viewerProfile]);

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  // Initialize Lenis smooth scroll in 3D mode & sync with 3D scrollState
  useEffect(() => {
    if (viewMode !== '3d') {
      autoCruiseRef.current = false;
      setAutoCruise(false);
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const syncFromScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollState.targetProgress = p;
      setProgress(p);
      setActiveChapter(getActiveChapter(p));
      setActiveProjectIndex(getActiveProjectIndex(p));
    };

    lenis.on('scroll', syncFromScroll);
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    syncFromScroll();

    const stopCruiseOnManual = () => {
      if (autoCruiseRef.current) {
        autoCruiseRef.current = false;
        setAutoCruise(false);
      }
    };
    window.addEventListener('wheel', stopCruiseOnManual, { passive: true });
    window.addEventListener('touchstart', stopCruiseOnManual, { passive: true });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      if (autoCruiseRef.current) {
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        const nextY = window.scrollY + 2.2;
        if (nextY >= maxScroll) {
          autoCruiseRef.current = false;
          setAutoCruise(false);
        } else {
          window.scrollTo(0, nextY);
        }
      }
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('wheel', stopCruiseOnManual);
      window.removeEventListener('touchstart', stopCruiseOnManual);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [viewMode]);

  // Mouse parallax tracker
  useEffect(() => {
    const onMove = (e) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const jumpToProgress = useCallback(
    (targetProgress, chapterId) => {
      soundEngine.playClick();
      autoCruiseRef.current = false;
      setAutoCruise(false);

      if (viewMode === 'classic' && chapterId) {
        const mapId = {
          intro: 'classic-intro',
          billboard: 'classic-intro',
          projects: 'classic-projects',
          stack: 'classic-stack',
          resume: 'classic-resume',
          finale: 'classic-finale',
        }[chapterId];
        const el = mapId ? document.getElementById(mapId) : null;
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveChapter(chapterId);
        }
        return;
      }

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const targetY = Math.min(maxScroll, Math.max(0, targetProgress * maxScroll));
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.35 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [viewMode]
  );

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
    showToast(next ? 'Cinema Audio Enabled' : 'Audio Muted');
  };

  const handleToggleAutoCruise = () => {
    soundEngine.playClick();
    const next = !autoCruise;
    autoCruiseRef.current = next;
    setAutoCruise(next);
    showToast(next ? 'Auto-Scroll Cinema Tour Playing' : 'Cinema Tour Paused');
  };

  const handleStartTour = () => {
    soundEngine.playClick();
    if (!autoCruiseRef.current) {
      autoCruiseRef.current = true;
      setAutoCruise(true);
    }
    if (progress < 0.08) {
      jumpToProgress(0.19, 'billboard');
      setTimeout(() => {
        autoCruiseRef.current = true;
        setAutoCruise(true);
      }, 1400);
    }
  };

  const handleToggleSave = (id) => {
    soundEngine.playClick();
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('devflix_saved', JSON.stringify(next));
      } catch {}
      showToast(exists ? 'Removed from My List' : 'Added to My List');
      return next;
    });
  };

  const handleToggleLike = (id) => {
    soundEngine.playClick();
    setLikedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('devflix_liked', JSON.stringify(next));
      } catch {}
      showToast(exists ? 'Removed rating' : 'Rated Thumbs Up!');
      return next;
    });
  };

  const handleShareProject = async (project) => {
    soundEngine.playClick();
    const shareTarget = project.liveUrl || project.repoUrl;
    try {
      await navigator.clipboard.writeText(shareTarget);
      showToast(`Copied link for ${project.title}`);
    } catch {
      showToast(`${project.title}: ${shareTarget}`);
    }
  };

  const handleSelectProject = (project) => {
    soundEngine.playClick();
    setModalProject(project);
  };

  const handleSelectSkill = (skill) => {
    soundEngine.playClick();
    setSelectedSkill(skill);
  };

  const handleDownloadResume = useCallback(() => {
    soundEngine.playClick();
    const a = document.createElement('a');
    a.href = PORTFOLIO_DATA.profile.resumeUrl;
    a.download = PORTFOLIO_DATA.profile.resumeFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Downloading Gaurav_Kumar_Resume.pdf');
  }, [showToast]);

  const handleSelectViewerProfile = (vp) => {
    soundEngine.playClick();
    setViewerProfile(vp);
    const firstSkillRank = vp.highlightSkills?.[0];
    const matchedSkill = PORTFOLIO_DATA.topSkills.find((s) => s.rank === firstSkillRank);
    if (matchedSkill) setSelectedSkill(matchedSkill);
    showToast(`Tailored for ${vp.label} (${vp.focus})`);
  };

  const handleToggleViewMode = () => {
    soundEngine.playClick();
    if (viewMode === '3d') {
      setViewMode('classic');
      window.scrollTo({ top: 0 });
      showToast('Switched to Classic View (Ctrl+F enabled)');
    } else if (!webglUnavailable) {
      setViewMode('3d');
      window.scrollTo({ top: 0 });
      showToast('Switched to 3D Cinema Tunnel');
    } else {
      showToast('WebGL unavailable on this browser — staying in Classic View');
    }
  };

  return (
    <>
      {viewMode === '3d' ? (
        <>
          <PortfolioCanvas
            data={PORTFOLIO_DATA}
            orderedProjects={orderedProjects}
            selectedSkill={selectedSkill}
            onSelectProject={handleSelectProject}
            onSelectSkill={handleSelectSkill}
            onSelectFeatured={() => handleSelectProject(orderedProjects[0])}
            onDownloadResume={handleDownloadResume}
            onJumpToFeature={() => jumpToProgress(0.19, 'billboard')}
            onJumpToResume={() => jumpToProgress(0.83, 'resume')}
            onWebGLError={() => {
              setWebglUnavailable(true);
              setViewMode('classic');
            }}
          />

          <div className="cinema-vignette" />

          <ScrollOverlay
            data={PORTFOLIO_DATA}
            orderedProjects={orderedProjects}
            activeChapter={activeChapter}
            activeProjectIndex={activeProjectIndex}
            activeViewerProfile={viewerProfile}
            onSelectViewerProfile={handleSelectViewerProfile}
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectSkill}
            savedIds={savedIds}
            likedIds={likedIds}
            onToggleSave={handleToggleSave}
            onToggleLike={handleToggleLike}
            onOpenProject={handleSelectProject}
            onJumpChapter={jumpToProgress}
            onStartTour={handleStartTour}
            onSwitchToClassic={handleToggleViewMode}
            onNotify={showToast}
          />

          <ChapterScrubber
            chapters={PORTFOLIO_DATA.chapters}
            activeChapter={activeChapter}
            progress={progress}
            onJumpChapter={jumpToProgress}
          />

          <main className="scroll-track" aria-hidden="true" />
        </>
      ) : (
        <ClassicView
          data={PORTFOLIO_DATA}
          orderedProjects={orderedProjects}
          activeViewerProfile={viewerProfile}
          onSelectViewerProfile={handleSelectViewerProfile}
          selectedSkill={selectedSkill}
          onSelectSkill={handleSelectSkill}
          savedIds={savedIds}
          likedIds={likedIds}
          onToggleSave={handleToggleSave}
          onToggleLike={handleToggleLike}
          onOpenProject={handleSelectProject}
          onSwitchTo3D={handleToggleViewMode}
          onNotify={showToast}
          webglUnavailable={webglUnavailable}
        />
      )}

      <Navbar
        brand={PORTFOLIO_DATA.brand}
        profile={PORTFOLIO_DATA.profile}
        chapters={PORTFOLIO_DATA.chapters}
        activeChapter={activeChapter}
        onJumpChapter={jumpToProgress}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        autoCruise={autoCruise}
        onToggleAutoCruise={handleToggleAutoCruise}
        savedCount={savedIds.length}
        onOpenMyList={() => {
          soundEngine.playClick();
          setMyListOpen(true);
        }}
        socials={PORTFOLIO_DATA.socials}
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
      />

      <ProjectModal
        project={modalProject}
        isSaved={modalProject ? savedIds.includes(modalProject.id) : false}
        isLiked={modalProject ? likedIds.includes(modalProject.id) : false}
        onToggleSave={handleToggleSave}
        onToggleLike={handleToggleLike}
        onShare={handleShareProject}
        onClose={() => setModalProject(null)}
      />

      <MyListDrawer
        isOpen={myListOpen}
        projects={orderedProjects}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onSelectProject={handleSelectProject}
        onJumpToProject={(p) => {
          if (viewMode === 'classic') {
            jumpToProgress(p, 'projects');
          } else {
            jumpToProgress(p, 'projects');
          }
        }}
        onClose={() => setMyListOpen(false)}
      />

      {toast && <div className="nf-toast">{toast}</div>}
    </>
  );
}
