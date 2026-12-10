import { useEffect } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  GitBranch,
  Github,
  Play,
  Plus,
  Share2,
  Sparkles,
  ThumbsUp,
  X,
} from 'lucide-react';

export default function ProjectModal({
  project,
  isSaved,
  isLiked,
  onToggleSave,
  onToggleLike,
  onShare,
  onClose,
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="nf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="nf-modal animate-modal-in" onClick={(e) => e.stopPropagation()}>
        {/* Top Cinema Banner */}
        <div
          style={{
            position: 'relative',
            padding: '2.3rem 2.2rem 1.75rem',
            background: `radial-gradient(circle at 85% 20%, ${project.accent}55, transparent 58%), linear-gradient(135deg, #18181f 0%, #0d0d11 100%)`,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <button
            type="button"
            className="nf-icon-circle"
            onClick={onClose}
            aria-label="Close modal"
            style={{ position: 'absolute', top: '1.1rem', right: '1.1rem' }}
          >
            <X size={18} />
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              marginBottom: '0.8rem',
            }}
          >
            <span
              className="font-mono-tech"
              style={{
                background: 'rgba(229, 9, 20, 0.2)',
                border: '1px solid #E50914',
                color: '#FF5A63',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '0.22rem 0.55rem',
                borderRadius: '4px',
              }}
            >
              {project.episode}
            </span>
            <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontWeight: 600 }}>
              {project.category.toUpperCase()}
            </span>
          </div>

          <h2
            className="font-display"
            style={{ margin: 0, fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', lineHeight: 0.96 }}
          >
            {project.title}
          </h2>
          <p style={{ margin: '0.5rem 0 1.35rem', color: '#d4d4d8', fontSize: '1rem' }}>
            {project.subtitle}
          </p>

          {/* Honest Action Row — only shows Live Demo when a real liveUrl exists */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem' }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="nf-btn-primary"
              >
                <Play size={16} fill="#0b0b0d" />
                Launch Live Demo
              </a>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={project.liveUrl ? 'nf-btn-secondary' : 'nf-btn-primary'}
            >
              <Github size={16} />
              {project.repoLabel || 'Browse on GitHub'}
            </a>

            <button
              type="button"
              className={`nf-icon-circle ${isSaved ? 'active' : ''}`}
              onClick={() => onToggleSave(project.id)}
              title={isSaved ? 'Remove from My List' : 'Add to My List'}
            >
              {isSaved ? <Check size={16} /> : <Plus size={16} />}
            </button>

            <button
              type="button"
              className={`nf-icon-circle ${isLiked ? 'active' : ''}`}
              onClick={() => onToggleLike(project.id)}
              title={isLiked ? 'Liked' : 'Like this Project'}
            >
              <ThumbsUp size={15} />
            </button>

            <button
              type="button"
              className="nf-icon-circle"
              onClick={() => onShare(project)}
              title="Copy Repository Link"
            >
              <Share2 size={15} />
            </button>
          </div>
        </div>

        {/* Body Details */}
        <div style={{ padding: '1.75rem 2.2rem 2.1rem', display: 'grid', gap: '1.4rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.8rem' }}>
            <span className="meta-match">{project.statusBadge}</span>
            <span style={{ color: '#a1a1aa', fontSize: '0.86rem' }}>{project.year}</span>
            <span className="tag-pill">{project.stackBadge}</span>
          </div>

          <p style={{ margin: 0, color: '#e4e4e7', lineHeight: 1.65, fontSize: '0.96rem' }}>
            {project.summary}
          </p>

          {/* System Architecture Flow */}
          {project.architectureFlow && (
            <div
              style={{
                padding: '0.95rem 1.1rem',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.09)',
              }}
            >
              <div
                className="font-mono-tech"
                style={{
                  fontSize: '0.72rem',
                  color: '#a1a1aa',
                  marginBottom: '0.6rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <GitBranch size={13} color="#e50914" /> SYSTEM ARCHITECTURE FLOW
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                {project.architectureFlow.map((step, i) => (
                  <div key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <span
                      className="tag-pill"
                      style={{
                        borderColor: i === project.architectureFlow.length - 1 ? '#e50914' : undefined,
                        background:
                          i === project.architectureFlow.length - 1
                            ? 'rgba(229,9,20,0.16)'
                            : 'rgba(255,255,255,0.07)',
                      }}
                    >
                      {step}
                    </span>
                    {i < project.architectureFlow.length - 1 && (
                      <ArrowRight size={13} color="#e50914" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3
              style={{
                margin: '0 0 0.7rem',
                fontSize: '0.82rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#a1a1aa',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Sparkles size={14} color="#e50914" /> Engineering Highlights
            </h3>
            <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.5rem' }}>
              {project.highlights.map((item) => (
                <li key={item} style={{ color: '#d4d4d8', fontSize: '0.92rem', lineHeight: 1.5 }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                margin: '0 0 0.65rem',
                fontSize: '0.82rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#a1a1aa',
              }}
            >
              Tech Stack
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.82rem',
              color: '#a1a1aa',
            }}
          >
            <span>Tip: Click any 3D screen in the tunnel to inspect it.</span>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: '#ffffff',
                fontWeight: 600,
              }}
            >
              GitHub Repositories <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
