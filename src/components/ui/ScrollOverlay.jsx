import { useState } from 'react';
import {
  ArrowDown,
  Award,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Film,
  Github,
  GraduationCap,
  Info,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  Play,
  Plus,
  RotateCcw,
  ThumbsUp,
  Twitter,
} from 'lucide-react';
import ContactFormCard from './ContactFormCard';

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
};

export default function ScrollOverlay({
  data,
  orderedProjects,
  activeChapter,
  activeProjectIndex,
  activeViewerProfile,
  onSelectViewerProfile,
  selectedSkill,
  onSelectSkill,
  savedIds,
  likedIds,
  onToggleSave,
  onToggleLike,
  onOpenProject,
  onJumpChapter,
  onStartTour,
  onSwitchToClassic,
  onNotify,
}) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [resumeTab, setResumeTab] = useState('overview');

  const currentProject =
    activeProjectIndex >= 0 ? orderedProjects[activeProjectIndex] : null;
  const isOddProject = activeProjectIndex % 2 === 1;

  const handleCopy = async (key, value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify?.(`Copied ${label}: ${value}`);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      onNotify?.(value);
    }
  };

  return (
    <div className="hud-stage">
      {/* ACT 1: INTRO & 3D PORTRAIT GALLERY */}
      {activeChapter === 'intro' && (
        <section className="hud-panel intro-container" aria-label="Intro">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.65rem' }}>
            <div className="n-badge">
              <Film size={13} color="#E50914" />
              <span>{data.brand.seriesTag}</span>
            </div>
          </div>

          <h1 className="intro-title">
            {data.profile.name}
            <span
              style={{
                display: 'block',
                color: '#E50914',
                fontSize: '0.42em',
                lineHeight: 1.15,
                marginTop: 4,
              }}
            >
              {data.profile.currentCompany}
            </span>
          </h1>

          {/* Functional Persona Selector (reorders projects & highlights skills) */}
          <div className="profile-chip-row" style={{ marginTop: 0 }}>
            {data.viewerProfiles.map((vp) => (
              <button
                key={vp.id}
                type="button"
                className={`profile-chip ${activeViewerProfile.id === vp.id ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.72rem', fontSize: '0.76rem' }}
                onClick={() => onSelectViewerProfile(vp)}
              >
                <span className="profile-avatar-dot" style={{ background: vp.color }} />
                {vp.label}
              </button>
            ))}
          </div>

          {/* Primary Play / Resume Download / Classic Ctrl+F / Social Clickable Icons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.55rem',
              marginTop: '0.15rem',
            }}
          >
            <button type="button" className="nf-btn-primary" style={{ padding: '0.58rem 1.1rem', fontSize: '0.84rem' }} onClick={onStartTour}>
              <Play size={15} fill="#0b0b0d" />
              Play 3D Journey
            </button>

            <a
              href={data.profile.resumeUrl}
              download={data.profile.resumeFileName}
              className="nf-btn-red"
              style={{ padding: '0.58rem 1.1rem', fontSize: '0.84rem' }}
              onClick={() => onNotify?.('Downloading Gaurav_Kumar_Resume.pdf')}
            >
              <Download size={15} />
              Download Resume
            </a>

            <button
              type="button"
              className="nf-btn-secondary"
              style={{ padding: '0.58rem 0.98rem', fontSize: '0.84rem' }}
              onClick={() => onJumpChapter(0.83, 'resume')}
            >
              <FileText size={15} />
              Resume
            </button>

            <button
              type="button"
              className="nf-btn-secondary"
              style={{ padding: '0.58rem 0.95rem', fontSize: '0.84rem' }}
              onClick={onSwitchToClassic}
              title="Fast 2D view with full Ctrl+F search"
            >
              <LayoutGrid size={15} />
              Classic View
            </button>

            {data.socials.map((soc) => {
              const Icon = SOCIAL_ICON_MAP[soc.id] || ExternalLink;
              return (
                <a
                  key={soc.id}
                  href={soc.url}
                  target={soc.id === 'email' ? undefined : '_blank'}
                  rel="noreferrer"
                  className="nf-icon-circle"
                  style={{ width: 34, height: 34 }}
                  title={`${soc.label}: ${soc.handle}`}
                  aria-label={soc.label}
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>

          <div
            className="animate-scroll-cue"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#a1a1aa',
              fontSize: '0.72rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            <ArrowDown size={14} color="#E50914" />
            <span>Scroll to Fly Through the 3D Tunnel</span>
          </div>
        </section>
      )}

      {/* ACT 2: FEATURED 3D HERO BILLBOARD */}
      {activeChapter === 'billboard' && (
        <section className="hud-panel nf-glass billboard-hud" aria-label="Featured Hero">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '0.65rem',
            }}
          >
            <img
              src={data.profile.images.suit}
              alt="Gaurav Kumar"
              className="nf-avatar-ring"
              style={{ width: 32, height: 32 }}
            />
            <span
              className="font-mono-tech"
              style={{ fontSize: '0.74rem', letterSpacing: '0.18em', color: '#d4d4d8' }}
            >
              TAILORED FOR {activeViewerProfile.label.toUpperCase()} • {data.profile.location.toUpperCase()}
            </span>
          </div>

          <h2
            className="font-display"
            style={{ margin: 0, fontSize: 'clamp(1.95rem, 3.8vw, 2.95rem)', lineHeight: 0.96 }}
          >
            {data.profile.heroTitle}
          </h2>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.7rem',
              margin: '0.7rem 0',
            }}
          >
            <span className="meta-match">{data.profile.currentCompany}</span>
            <span
              className="font-mono-tech"
              style={{
                border: '1px solid rgba(255,255,255,0.28)',
                padding: '0.1rem 0.42rem',
                borderRadius: '4px',
                fontSize: '0.72rem',
              }}
            >
              {data.profile.credentialTag}
            </span>
          </div>

          <p style={{ margin: '0 0 1.15rem', color: '#d4d4d8', fontSize: '0.9rem', lineHeight: 1.55 }}>
            {activeViewerProfile.pitch}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              className="nf-btn-primary"
              onClick={() => onOpenProject(orderedProjects[0])}
            >
              <Play size={16} fill="#0b0b0d" />
              Top Pick: {orderedProjects[0].title.split(' ')[0]}
            </button>

            <a
              href={data.profile.resumeUrl}
              download={data.profile.resumeFileName}
              className="nf-btn-red"
              onClick={() => onNotify?.('Downloading Gaurav_Kumar_Resume.pdf')}
            >
              <Download size={15} />
              Resume PDF
            </a>

            <button
              type="button"
              className={`nf-icon-circle ${savedIds.includes(orderedProjects[0].id) ? 'active' : ''}`}
              onClick={() => onToggleSave(orderedProjects[0].id)}
              title="Bookmark Top Project"
            >
              {savedIds.includes(orderedProjects[0].id) ? <Check size={16} /> : <Plus size={16} />}
            </button>

            <button
              type="button"
              className="nf-icon-circle"
              onClick={() => handleCopy('email', data.profile.email, 'Email')}
              title="Copy Email"
            >
              {copiedKey === 'email' ? <Check size={15} /> : <Mail size={15} />}
            </button>
          </div>
        </section>
      )}

      {/* ACT 3: 3D CINEMA TUNNEL — ALTERNATING PROJECT EPISODE CARDS */}
      {activeChapter === 'projects' && currentProject && (
        <div
          className={`project-hud-wrapper ${isOddProject ? 'align-left' : 'align-right'}`}
          aria-label="Project Tunnel Episode"
        >
          <article className="hud-panel nf-glass project-hud-card" key={currentProject.id}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.6rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  className="font-mono-tech"
                  style={{
                    background: 'rgba(229, 9, 20, 0.2)',
                    border: '1px solid #E50914',
                    color: '#FF5A63',
                    padding: '0.18rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}
                >
                  {String(activeProjectIndex + 1).padStart(2, '0')} / 0{orderedProjects.length}
                </span>
                <span style={{ color: '#a1a1aa', fontSize: '0.74rem', fontWeight: 600 }}>
                  {currentProject.category.toUpperCase()}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  className="nf-icon-circle"
                  style={{ width: 30, height: 30 }}
                  disabled={activeProjectIndex === 0}
                  onClick={() => onJumpChapter(0.28 + Math.max(0, activeProjectIndex - 1) * 0.045, 'projects')}
                  title="Previous Project"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  className="nf-icon-circle"
                  style={{ width: 30, height: 30 }}
                  disabled={activeProjectIndex === orderedProjects.length - 1}
                  onClick={() =>
                    onJumpChapter(
                      0.28 + Math.min(orderedProjects.length - 1, activeProjectIndex + 1) * 0.045,
                      'projects'
                    )
                  }
                  title="Next Project"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <h2
              className="font-display"
              style={{ margin: 0, fontSize: '2.15rem', lineHeight: 0.96 }}
            >
              {currentProject.title}
            </h2>
            <p
              style={{
                margin: '0.35rem 0 0.65rem',
                color: '#f4f4f5',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              {currentProject.subtitle}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '0.7rem',
                fontSize: '0.78rem',
              }}
            >
              <span className="meta-match">{currentProject.statusBadge}</span>
              <span style={{ color: '#a1a1aa' }}>{currentProject.year}</span>
              <span style={{ color: '#d4d4d8' }}>{currentProject.stackBadge}</span>
            </div>

            <p
              style={{
                margin: '0 0 0.85rem',
                color: '#d4d4d8',
                fontSize: '0.85rem',
                lineHeight: 1.55,
              }}
            >
              {currentProject.summary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
              {currentProject.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem' }}>
              <button
                type="button"
                className="nf-btn-primary"
                style={{ padding: '0.6rem 1.05rem', fontSize: '0.84rem' }}
                onClick={() => onOpenProject(currentProject)}
              >
                <Info size={15} />
                Architecture &amp; Details
              </button>

              <button
                type="button"
                className={`nf-icon-circle ${savedIds.includes(currentProject.id) ? 'active' : ''}`}
                onClick={() => onToggleSave(currentProject.id)}
                title={savedIds.includes(currentProject.id) ? 'In My List' : 'Add to My List'}
              >
                {savedIds.includes(currentProject.id) ? <Check size={16} /> : <Plus size={16} />}
              </button>

              <button
                type="button"
                className={`nf-icon-circle ${likedIds.includes(currentProject.id) ? 'active' : ''}`}
                onClick={() => onToggleLike(currentProject.id)}
                title="Like Project"
              >
                <ThumbsUp size={15} />
              </button>

              <a
                href={currentProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="nf-icon-circle"
                title={currentProject.repoLabel || 'Browse on GitHub'}
              >
                <Github size={15} />
              </a>

              {currentProject.liveUrl && (
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nf-icon-circle"
                  title="Open Live Demo"
                >
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </article>
        </div>
      )}

      {/* ACT 4: TOP 10 TECH STACK AMPHITHEATER (HONEST TIERS) */}
      {activeChapter === 'stack' && (
        <section className="hud-panel top10-hud" aria-label="Top 10 Tech Stack">
          <div
            className="nf-glass"
            style={{
              padding: '1.1rem 1.35rem',
              borderRadius: '14px',
              marginBottom: '0.8rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    background: '#E50914',
                    color: '#ffffff',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.18rem 0.45rem',
                    borderRadius: '4px',
                    letterSpacing: '0.08em',
                  }}
                >
                  TOP 10
                </span>
                <span style={{ color: '#a1a1aa', fontSize: '0.78rem', fontWeight: 600 }}>
                  CLICK ANY 3D MONOLITH OR CARD • HIGHLIGHTED FOR {activeViewerProfile.label.toUpperCase()}
                </span>
              </div>
              <h2
                className="font-display"
                style={{ margin: '0.25rem 0 0', fontSize: '1.95rem', lineHeight: 1 }}
              >
                #{String(selectedSkill.rank).padStart(2, '0')} {selectedSkill.name} —{' '}
                <span style={{ color: '#46d369' }}>{selectedSkill.tier.toUpperCase()}</span>
              </h2>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span className="tag-pill">{selectedSkill.category}</span>
              <p style={{ margin: '0.35rem 0 0', color: '#d4d4d8', fontSize: '0.84rem' }}>
                {selectedSkill.desc}
              </p>
            </div>
          </div>

          <div className="top10-strip">
            {data.topSkills.map((skill) => {
              const active = selectedSkill.rank === skill.rank;
              const recommended = activeViewerProfile.highlightSkills.includes(skill.rank);
              return (
                <button
                  key={skill.rank}
                  type="button"
                  className={`top10-card ${active ? 'active' : ''}`}
                  style={{
                    borderColor: !active && recommended ? 'rgba(229, 9, 20, 0.45)' : undefined,
                  }}
                  onClick={() => onSelectSkill(skill)}
                >
                  <span className="top10-number">{skill.rank}</span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '0.83rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {skill.name}
                    </div>
                    <div
                      className="font-mono-tech"
                      style={{ fontSize: '0.68rem', color: '#a1a1aa', marginTop: 2 }}
                    >
                      {skill.category} • <span style={{ color: '#46d369' }}>{skill.tier}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* ACT 5: INTERACTIVE RESUME DOSSIER & DOWNLOAD SECTION */}
      {activeChapter === 'resume' && (
        <section className="hud-panel nf-glass resume-hud" aria-label="Resume Section">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '0.85rem',
              paddingBottom: '0.9rem',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <img
                src={data.profile.images.blazer}
                alt="Gaurav Kumar"
                style={{
                  width: 58,
                  height: 64,
                  borderRadius: '10px',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  border: '1.5px solid #E50914',
                  boxShadow: '0 0 18px rgba(229, 9, 20, 0.35)',
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <FileText size={15} color="#E50914" />
                  <span
                    className="font-mono-tech"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: '#d4d4d8' }}
                  >
                    OFFICIAL RESUME DOSSIER
                  </span>
                </div>
                <h2 className="font-display" style={{ margin: '0.2rem 0 0', fontSize: '2.25rem', lineHeight: 0.95 }}>
                  {data.profile.name.toUpperCase()}
                </h2>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '0.75rem',
                    marginTop: '0.3rem',
                    fontSize: '0.78rem',
                    color: '#a1a1aa',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={13} color="#E50914" /> {data.profile.location}
                  </span>
                  <span>{data.profile.email}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
              <a
                href={data.profile.resumeUrl}
                download={data.profile.resumeFileName}
                className="nf-btn-red"
                style={{ padding: '0.62rem 1.05rem', fontSize: '0.84rem' }}
                onClick={() => onNotify?.('Downloading Gaurav_Kumar_Resume.pdf')}
              >
                <Download size={15} />
                Download Resume
              </a>

              <a
                href={data.profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="nf-icon-circle"
                title="Open Resume PDF in New Tab"
              >
                <ExternalLink size={15} />
              </a>

              <button
                type="button"
                className="nf-icon-circle"
                onClick={() => handleCopy('email-res', data.profile.email, 'Email')}
                title="Copy Email"
              >
                {copiedKey === 'email-res' ? <Check size={15} /> : <Mail size={15} />}
              </button>
            </div>
          </div>

          <div className="resume-tabs" style={{ marginTop: '0.85rem' }}>
            <button
              type="button"
              className={`resume-tab ${resumeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setResumeTab('overview')}
            >
              Experience &amp; Education
            </button>
            <button
              type="button"
              className={`resume-tab ${resumeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setResumeTab('skills')}
            >
              Skills &amp; Certs
            </button>
            <button
              type="button"
              className={`resume-tab ${resumeTab === 'projects' ? 'active' : ''}`}
              onClick={() => setResumeTab('projects')}
            >
              Key Projects ({data.allResumeProjects.length})
            </button>
          </div>

          <div className="resume-scroll-body">
            {resumeTab === 'overview' && (
              <div style={{ display: 'grid', gap: '0.95rem' }}>
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#d4d4d8', lineHeight: 1.55 }}>
                  {data.resume.summary}
                </p>

                <div style={{ display: 'grid', gap: '0.7rem' }}>
                  <div
                    className="font-mono-tech"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.74rem',
                      color: '#a1a1aa',
                      letterSpacing: '0.1em',
                    }}
                  >
                    <Briefcase size={15} color="#E50914" /> EXPERIENCE
                  </div>
                  {data.resume.experiences.map((exp) => (
                    <div
                      key={`${exp.company}-${exp.role}`}
                      style={{
                        padding: '0.95rem 1.05rem',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.04)',
                        borderLeft: '3px solid #E50914',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                          {exp.role} — {exp.company}
                        </span>
                        <span className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#46d369', flexShrink: 0 }}>
                          {exp.duration}
                        </span>
                      </div>
                      <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.15rem', display: 'grid', gap: '0.35rem' }}>
                        {exp.points.map((pt) => (
                          <li key={pt} style={{ fontSize: '0.82rem', color: '#d4d4d8', lineHeight: 1.45 }}>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div>
                  <div
                    className="font-mono-tech"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.74rem',
                      color: '#a1a1aa',
                      marginBottom: '0.55rem',
                      letterSpacing: '0.1em',
                    }}
                  >
                    <GraduationCap size={15} color="#E50914" /> EDUCATION
                  </div>
                  <div style={{ display: 'grid', gap: '0.55rem' }}>
                    {data.resume.education.map((edu) => (
                      <div
                        key={edu.degree}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                          padding: '0.68rem 0.9rem',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{edu.degree}</div>
                          <div style={{ fontSize: '0.78rem', color: '#a1a1aa' }}>{edu.school}</div>
                        </div>
                        <span className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#E50914', flexShrink: 0 }}>
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {resumeTab === 'skills' && (
              <div style={{ display: 'grid', gap: '0.9rem' }}>
                <div style={{ display: 'grid', gap: '0.55rem' }}>
                  {data.resume.skillGroups.map((sg) => (
                    <div
                      key={sg.group}
                      style={{
                        padding: '0.7rem 0.9rem',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#E50914', fontWeight: 700 }}>
                        {sg.group.toUpperCase()}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: '#e4e4e7', marginTop: 3 }}>{sg.items}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div
                    className="font-mono-tech"
                    style={{ fontSize: '0.74rem', color: '#a1a1aa', marginBottom: '0.45rem' }}
                  >
                    CERTIFICATIONS &amp; LEADERSHIP
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.4rem' }}>
                    {data.resume.certificationsAndLeadership.map((item) => (
                      <li key={item} style={{ fontSize: '0.82rem', color: '#d4d4d8', lineHeight: 1.45 }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {data.resume.strengths.map((st) => (
                    <span key={st} className="tag-pill">
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {resumeTab === 'projects' && (
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                {data.allResumeProjects.map((proj, idx) => (
                  <div
                    key={proj.title}
                    style={{
                      padding: '0.72rem 0.9rem',
                      borderRadius: '8px',
                      background: 'rgba(255,255,255,0.04)',
                      borderLeft: '2.5px solid #E50914',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                      {String(idx + 1).padStart(2, '0')}. {proj.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#d4d4d8', marginTop: 2 }}>{proj.desc}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ACT 6: SEASON FINALE — TIMELINE & REAL CONTACT */}
      {activeChapter === 'finale' && (
        <section className="hud-panel finale-hud" aria-label="Experience and Contact">
          <div className="nf-glass" style={{ padding: '1.55rem', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <Award size={16} color="#E50914" />
              <span
                className="font-mono-tech"
                style={{ fontSize: '0.74rem', letterSpacing: '0.16em', color: '#d4d4d8' }}
              >
                SEASON FINALE • CREDITS &amp; CONTACT
              </span>
            </div>

            <h2 className="font-display" style={{ margin: '0 0 0.85rem', fontSize: '2.25rem', lineHeight: 0.95 }}>
              LET&apos;S BUILD YOUR NEXT SYSTEM
            </h2>

            <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1.1rem' }}>
              {data.timeline.map((item) => (
                <div
                  key={item.season}
                  style={{
                    padding: '0.75rem 0.95rem',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.04)',
                    borderLeft: '3px solid #E50914',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.88rem' }}>{item.role}</strong>
                    <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: '#E50914' }}>
                      {item.season}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#a1a1aa', marginTop: 2 }}>
                    {item.company}
                  </div>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem', color: '#d4d4d8', lineHeight: 1.4 }}>
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem' }}>
              {data.socials.map((soc) => {
                const Icon = SOCIAL_ICON_MAP[soc.id] || ExternalLink;
                const isExternal = soc.id !== 'email';
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target={isExternal ? '_blank' : undefined}
                    rel="noreferrer"
                    className="nf-icon-circle"
                    title={`${soc.label}: ${soc.handle}`}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}

              <a
                href={data.profile.resumeUrl}
                download={data.profile.resumeFileName}
                className="nf-btn-red"
                style={{ padding: '0.58rem 1rem', fontSize: '0.82rem' }}
                onClick={() => onNotify?.('Downloading Gaurav_Kumar_Resume.pdf')}
              >
                <Download size={15} />
                Download Resume
              </a>

              <button
                type="button"
                className="nf-icon-circle"
                onClick={() => onJumpChapter(0, 'intro')}
                title="Replay From Beginning"
              >
                <RotateCcw size={15} />
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                className="nf-btn-secondary"
                style={{ padding: '0.5rem 0.85rem', fontSize: '0.78rem' }}
                onClick={() => handleCopy('email', data.profile.email, 'Email')}
              >
                {copiedKey === 'email' ? <Check size={14} color="#46d369" /> : <Copy size={14} />}
                {data.profile.email}
              </button>
            </div>
          </div>

          <ContactFormCard profile={data.profile} onNotify={onNotify} showStageBanner={true} />
        </section>
      )}
    </div>
  );
}
