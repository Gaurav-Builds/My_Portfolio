import { useState } from 'react';
import {
  Bookmark,
  Box,
  Download,
  Github,
  LayoutGrid,
  Linkedin,
  Mail,
  Menu,
  Pause,
  Play,
  Twitter,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

export default function Navbar({
  brand,
  profile,
  chapters,
  activeChapter,
  onJumpChapter,
  soundOn,
  onToggleSound,
  autoCruise,
  onToggleAutoCruise,
  savedCount,
  onOpenMyList,
  socials,
  viewMode,
  onToggleViewMode,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const githubUrl = socials.find((s) => s.id === 'github')?.url || 'https://github.com/Gaurav-Builds';
  const linkedinUrl =
    socials.find((s) => s.id === 'linkedin')?.url || 'https://www.linkedin.com/in/gaurav-kumar-2688771b3';
  const twitterUrl = socials.find((s) => s.id === 'twitter')?.url || 'https://x.com/gauravkumaerz7?s=11';

  const handleMobileJump = (progress, id) => {
    setMobileMenuOpen(false);
    onJumpChapter(progress, id);
  };

  return (
    <>
      <header className="nf-navbar">
        {/* Brand Logo with Gaurav's WebP Portrait Avatar */}
        <button
          type="button"
          className="nf-brand"
          onClick={() => handleMobileJump(0, 'intro')}
          title="Return to Intro"
        >
          <img
            src={profile.images.suit}
            alt="Gaurav Kumar"
            className="nf-avatar-ring"
          />
          <span className="nf-brand-wordmark">{brand.name}</span>
        </button>

        {/* Desktop Center Chapter Navigation */}
        <nav className="nf-nav-links" aria-label="Portfolio chapters">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`nf-nav-link ${activeChapter === ch.id ? 'active' : ''}`}
              onClick={() => onJumpChapter(ch.progress, ch.id)}
            >
              {ch.label}
            </button>
          ))}
        </nav>

        {/* Right Clickable Action Icons */}
        <div className="nf-nav-actions">
          <button
            type="button"
            className="nf-view-toggle"
            onClick={onToggleViewMode}
            title={
              viewMode === '3d'
                ? 'Switch to Classic 2D View (Fast & Ctrl+F Searchable)'
                : 'Switch to 3D Cinema Tunnel View'
            }
            aria-label="Toggle 3D or Classic view"
          >
            {viewMode === '3d' ? <LayoutGrid size={14} /> : <Box size={14} />}
            <span className="view-toggle-label">{viewMode === '3d' ? 'Classic View' : '3D Mode'}</span>
          </button>

          {viewMode === '3d' && (
            <>
              <button
                type="button"
                className={`nf-icon-circle nf-desktop-only ${autoCruise ? 'active' : ''}`}
                onClick={onToggleAutoCruise}
                title={autoCruise ? 'Pause Auto-Scroll Cinema' : 'Auto-Scroll Cinema Tour'}
                aria-label="Toggle auto scroll"
              >
                {autoCruise ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
              </button>

              <button
                type="button"
                className={`nf-icon-circle nf-desktop-only ${soundOn ? 'active' : ''}`}
                onClick={onToggleSound}
                title={soundOn ? 'Mute Cinema Audio' : 'Enable Cinema Audio'}
                aria-label="Toggle sound"
              >
                {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
            </>
          )}

          <button
            type="button"
            className={`nf-icon-circle ${savedCount > 0 ? 'active' : ''}`}
            onClick={onOpenMyList}
            title={`My List (${savedCount} saved)`}
            aria-label="My saved projects"
            style={{ position: 'relative' }}
          >
            <Bookmark size={15} />
            {savedCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  width: 17,
                  height: 17,
                  borderRadius: '999px',
                  background: '#ffffff',
                  color: '#0b0b0d',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {savedCount}
              </span>
            )}
          </button>

          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="nf-icon-circle"
            title="Download Resume PDF"
            aria-label="Download Resume PDF"
          >
            <Download size={16} />
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="nf-icon-circle nf-desktop-only"
            title="GitHub: github.com/Gaurav-Builds"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="nf-icon-circle nf-desktop-only"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>

          <a
            href={twitterUrl}
            target="_blank"
            rel="noreferrer"
            className="nf-icon-circle nf-desktop-only"
            title="X / Twitter"
            aria-label="X / Twitter"
          >
            <Twitter size={15} />
          </a>

          <button
            type="button"
            className="nf-icon-circle nf-desktop-only"
            onClick={() => onJumpChapter(1.0, 'finale')}
            title="Jump to Contact"
            aria-label="Contact"
          >
            <Mail size={16} />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className={`nf-icon-circle nf-mobile-only ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle mobile navigation menu"
            title="Menu"
          >
            {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="nf-mobile-drawer nf-glass animate-modal-in"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <div className="nf-mobile-chapters">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`nf-mobile-chapter-btn ${activeChapter === ch.id ? 'active' : ''}`}
                onClick={() => handleMobileJump(ch.progress, ch.id)}
              >
                {ch.label}
              </button>
            ))}
          </div>

          <div className="nf-mobile-actions-row">
            {viewMode === '3d' && (
              <>
                <button
                  type="button"
                  className={`nf-icon-circle ${autoCruise ? 'active' : ''}`}
                  onClick={onToggleAutoCruise}
                  title="Auto-Scroll Tour"
                >
                  {autoCruise ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: 1 }} />}
                </button>
                <button
                  type="button"
                  className={`nf-icon-circle ${soundOn ? 'active' : ''}`}
                  onClick={onToggleSound}
                  title="Toggle Sound"
                >
                  {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>
              </>
            )}

            <a href={githubUrl} target="_blank" rel="noreferrer" className="nf-icon-circle" title="GitHub">
              <Github size={15} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="nf-icon-circle" title="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href={twitterUrl} target="_blank" rel="noreferrer" className="nf-icon-circle" title="X">
              <Twitter size={15} />
            </a>
            <button
              type="button"
              className="nf-icon-circle"
              onClick={() => handleMobileJump(1.0, 'finale')}
              title="Contact"
            >
              <Mail size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
