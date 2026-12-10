export default function ChapterScrubber({ chapters, activeChapter, progress, onJumpChapter }) {
  const pct = Math.round(progress * 100);

  return (
    <div className="chapter-scrubber" role="navigation" aria-label="Scroll progress chapters">
      {chapters.map((ch) => (
        <button
          key={ch.id}
          type="button"
          className={`chapter-dot-btn ${activeChapter === ch.id ? 'active' : ''}`}
          onClick={() => onJumpChapter(ch.progress, ch.id)}
          title={`Jump to ${ch.label}`}
        >
          <span className="chapter-dot" />
          <span className="chapter-label-text">{ch.label}</span>
        </button>
      ))}

      <span
        className="font-mono-tech"
        style={{
          fontSize: '0.72rem',
          color: '#e50914',
          fontWeight: 700,
          paddingLeft: '0.35rem',
          borderLeft: '1px solid rgba(255,255,255,0.14)',
        }}
      >
        {String(pct).padStart(2, '0')}%
      </span>
    </div>
  );
}
