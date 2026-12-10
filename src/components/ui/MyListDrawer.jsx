import { Bookmark, ExternalLink, Info, Play, Trash2, X } from 'lucide-react';

export default function MyListDrawer({
  isOpen,
  projects,
  savedIds,
  onToggleSave,
  onSelectProject,
  onJumpToProject,
  onClose,
}) {
  if (!isOpen) return null;

  const savedProjects = projects.filter((p) => savedIds.includes(p.id));

  return (
    <div className="nf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="nf-modal animate-modal-in"
        style={{ maxWidth: 640, padding: '1.8rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Bookmark size={20} color="#e50914" />
            <h2 className="font-display" style={{ margin: 0, fontSize: '2rem' }}>
              MY WATCHLIST ({savedProjects.length})
            </h2>
          </div>
          <button type="button" className="nf-icon-circle" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {savedProjects.length === 0 ? (
          <div
            style={{
              padding: '2.2rem 1.4rem',
              textAlign: 'center',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px dashed rgba(255,255,255,0.16)',
            }}
          >
            <p style={{ margin: '0 0 0.6rem', color: '#e4e4e7', fontWeight: 600 }}>
              Your watchlist is empty.
            </p>
            <p style={{ margin: 0, color: '#a1a1aa', fontSize: '0.88rem' }}>
              Click the <strong>+</strong> icon on any project card as you scroll through the 3D tunnel to bookmark favorites.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {savedProjects.map((project) => {
              const idx = projects.findIndex((p) => p.id === project.id);
              const projectProgress = 0.28 + idx * 0.06;
              return (
                <div
                  key={project.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1rem 1.15rem',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        className="font-mono-tech"
                        style={{ color: '#e50914', fontSize: '0.72rem', fontWeight: 700 }}
                      >
                        {project.episode}
                      </span>
                      <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>{project.title}</span>
                    </div>
                    <p style={{ margin: '0.25rem 0 0', color: '#a1a1aa', fontSize: '0.82rem' }}>
                      {project.subtitle}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <button
                      type="button"
                      className="nf-icon-circle"
                      onClick={() => {
                        onJumpToProject(projectProgress);
                        onClose();
                      }}
                      title="Fly Camera to Episode"
                    >
                      <Play size={14} style={{ marginLeft: 1 }} />
                    </button>
                    <button
                      type="button"
                      className="nf-icon-circle"
                      onClick={() => {
                        onSelectProject(project);
                        onClose();
                      }}
                      title="More Info"
                    >
                      <Info size={15} />
                    </button>
                    <a
                      href={project.liveUrl || project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="nf-icon-circle"
                      title={project.liveUrl ? 'Open Live Demo' : 'Browse on GitHub'}
                    >
                      <ExternalLink size={14} />
                    </a>
                    <button
                      type="button"
                      className="nf-icon-circle"
                      onClick={() => onToggleSave(project.id)}
                      title="Remove from My List"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
