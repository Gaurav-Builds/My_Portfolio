import {
  Award,
  Box,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Github,
  GraduationCap,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Play,
  Plus,
  ThumbsUp,
  Twitter,
} from 'lucide-react';
import { useState } from 'react';
import ContactFormCard from './ContactFormCard';

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
};

export default function ClassicView({
  data,
  orderedProjects,
  activeViewerProfile,
  onSelectViewerProfile,
  selectedSkill,
  onSelectSkill,
  savedIds,
  likedIds,
  onToggleSave,
  onToggleLike,
  onOpenProject,
  onSwitchTo3D,
  onNotify,
  webglUnavailable,
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.profile.email);
      setCopiedEmail(true);
      onNotify?.(`Copied ${data.profile.email}`);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify?.(data.profile.email);
    }
  };

  return (
    <div className="classic-shell">
      {/* Classic Hero Section */}
      <section id="classic-intro" className="classic-section classic-hero">
        <div className="classic-hero-grid">
          <div>
            <div className="n-badge" style={{ marginBottom: '0.9rem' }}>
              <span>{data.brand.seriesTag}</span>
            </div>

            <h1 className="font-display classic-title">
              {data.profile.name}
              <span style={{ display: 'block', color: '#E50914', fontSize: '0.52em', marginTop: 4 }}>
                {data.profile.currentCompany}
              </span>
            </h1>

            <p style={{ margin: '0.85rem 0 1.1rem', color: '#d4d4d8', fontSize: '1rem', lineHeight: 1.6 }}>
              {activeViewerProfile.pitch}
            </p>

            {/* Functional Persona Switcher */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div
                className="font-mono-tech"
                style={{ fontSize: '0.72rem', color: '#a1a1aa', marginBottom: '0.45rem' }}
              >
                TAILOR ORDER FOR: {activeViewerProfile.focus.toUpperCase()}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {data.viewerProfiles.map((vp) => (
                  <button
                    key={vp.id}
                    type="button"
                    className={`profile-chip ${activeViewerProfile.id === vp.id ? 'active' : ''}`}
                    onClick={() => onSelectViewerProfile(vp)}
                  >
                    <span className="profile-avatar-dot" style={{ background: vp.color }} />
                    {vp.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem' }}>
              <a
                href={data.profile.resumeUrl}
                download={data.profile.resumeFileName}
                className="nf-btn-red"
                onClick={() => onNotify?.('Downloading Gaurav_Kumar_Resume.pdf')}
              >
                <Download size={16} />
                Download Resume PDF
              </a>

              {!webglUnavailable && (
                <button type="button" className="nf-btn-primary" onClick={onSwitchTo3D}>
                  <Box size={16} />
                  Launch 3D Tunnel
                </button>
              )}

              {data.socials.map((soc) => {
                const Icon = SOCIAL_ICON_MAP[soc.id] || ExternalLink;
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target={soc.id === 'email' ? undefined : '_blank'}
                    rel="noreferrer"
                    className="nf-icon-circle"
                    title={`${soc.label}: ${soc.handle}`}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 3 Red-Black Portraits Showcase */}
          <div className="classic-portrait-trio">
            <img
              src={data.profile.images.suit}
              alt="Gaurav Kumar studio portrait"
              className="classic-portrait-main"
            />
            <div className="classic-portrait-stack">
              <img
                src={data.profile.images.blazer}
                alt="Gaurav Kumar blazer portrait"
                className="classic-portrait-sub"
              />
              <img
                src={data.profile.images.stage}
                alt="Gaurav Kumar speaking at Parul University"
                className="classic-portrait-sub"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section (Dynamic Persona Order) */}
      <section id="classic-projects" className="classic-section">
        <div className="classic-section-header">
          <div>
            <span className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#E50914' }}>
              ORDERED FOR {activeViewerProfile.label.toUpperCase()}
            </span>
            <h2 className="font-display" style={{ margin: '0.2rem 0 0', fontSize: '2.4rem' }}>
              ENGINEERING PROJECTS ({orderedProjects.length})
            </h2>
          </div>
        </div>

        <div className="classic-projects-grid">
          {orderedProjects.map((project, idx) => (
            <article key={project.id} className="nf-glass classic-project-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span
                  className="font-mono-tech"
                  style={{
                    background: 'rgba(229, 9, 20, 0.2)',
                    border: '1px solid #E50914',
                    color: '#FF5A63',
                    padding: '0.16rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}
                >
                  #{String(idx + 1).padStart(2, '0')} • {project.category.toUpperCase()}
                </span>
                <span className="meta-match" style={{ fontSize: '0.74rem' }}>
                  {project.statusBadge}
                </span>
              </div>

              <h3 className="font-display" style={{ margin: 0, fontSize: '1.85rem' }}>
                {project.title}
              </h3>
              <p style={{ margin: '0.25rem 0 0.6rem', color: '#f4f4f5', fontSize: '0.88rem', fontWeight: 600 }}>
                {project.subtitle}
              </p>
              <p style={{ margin: '0 0 0.85rem', color: '#d4d4d8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                {project.summary}
              </p>

              {/* Architecture Flow Preview */}
              {project.architectureFlow && (
                <div
                  className="font-mono-tech"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.35rem',
                    fontSize: '0.7rem',
                    color: '#a1a1aa',
                    marginBottom: '0.85rem',
                  }}
                >
                  <GitBranch size={12} color="#E50914" />
                  <span>{project.architectureFlow.join(' → ')}</span>
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginTop: 'auto' }}>
                <button
                  type="button"
                  className="nf-btn-primary"
                  style={{ padding: '0.55rem 0.95rem', fontSize: '0.82rem' }}
                  onClick={() => onOpenProject(project)}
                >
                  {project.liveUrl ? <Play size={14} fill="#0b0b0d" /> : <Info size={14} />}
                  Architecture &amp; Details
                </button>

                <button
                  type="button"
                  className={`nf-icon-circle ${savedIds.includes(project.id) ? 'active' : ''}`}
                  onClick={() => onToggleSave(project.id)}
                  title={savedIds.includes(project.id) ? 'In My List' : 'Add to My List'}
                >
                  {savedIds.includes(project.id) ? <Check size={15} /> : <Plus size={15} />}
                </button>

                <button
                  type="button"
                  className={`nf-icon-circle ${likedIds.includes(project.id) ? 'active' : ''}`}
                  onClick={() => onToggleLike(project.id)}
                  title="Like Project"
                >
                  <ThumbsUp size={14} />
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nf-icon-circle"
                  title={project.repoLabel || 'Browse on GitHub'}
                >
                  <Github size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Top 10 Honest Skill Tiers */}
      <section id="classic-stack" className="classic-section">
        <div className="classic-section-header">
          <div>
            <span className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#E50914' }}>
              HONEST PROFICIENCY TIERS • RECOMMENDED FOR {activeViewerProfile.label.toUpperCase()}
            </span>
            <h2 className="font-display" style={{ margin: '0.2rem 0 0', fontSize: '2.4rem' }}>
              TOP 10 TECHNICAL STACK
            </h2>
          </div>
          <span className="tag-pill">
            #{String(selectedSkill.rank).padStart(2, '0')} {selectedSkill.name} • {selectedSkill.tier}
          </span>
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
                      fontSize: '0.84rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {skill.name}
                  </div>
                  <div className="font-mono-tech" style={{ fontSize: '0.68rem', color: '#a1a1aa', marginTop: 2 }}>
                    {skill.category} • <span style={{ color: '#46d369' }}>{skill.tier}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Complete Resume Section (Ctrl+F searchable) */}
      <section id="classic-resume" className="classic-section">
        <div className="nf-glass" style={{ padding: '1.8rem', borderRadius: '18px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              paddingBottom: '1.1rem',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <img
                src={data.profile.images.blazer}
                alt="Gaurav Kumar"
                style={{
                  width: 60,
                  height: 68,
                  borderRadius: '10px',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  border: '1.5px solid #E50914',
                }}
              />
              <div>
                <div className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#E50914' }}>
                  <FileText size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  OFFICIAL RESUME DOSSIER
                </div>
                <h2 className="font-display" style={{ margin: '0.15rem 0 0', fontSize: '2.2rem' }}>
                  EXPERIENCE, EDUCATION &amp; CREDENTIALS
                </h2>
                <div style={{ fontSize: '0.8rem', color: '#a1a1aa', marginTop: 2 }}>
                  <MapPin size={12} color="#E50914" style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {data.profile.location} • {data.profile.email}
                </div>
              </div>
            </div>

            <a
              href={data.profile.resumeUrl}
              download={data.profile.resumeFileName}
              className="nf-btn-red"
              onClick={() => onNotify?.('Downloading Gaurav_Kumar_Resume.pdf')}
            >
              <Download size={16} />
              Download Resume PDF
            </a>
          </div>

          <p style={{ margin: '0 0 1.25rem', color: '#d4d4d8', fontSize: '0.92rem', lineHeight: 1.6 }}>
            {data.resume.summary}
          </p>

          <div className="classic-resume-grid">
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#a1a1aa' }}>
                <Briefcase size={14} color="#E50914" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                WORK EXPERIENCE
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
                    <strong style={{ fontSize: '0.92rem' }}>
                      {exp.role} — {exp.company}
                    </strong>
                    <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#46d369', flexShrink: 0 }}>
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

            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#a1a1aa' }}>
                <GraduationCap size={14} color="#E50914" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                EDUCATION &amp; CERTIFICATIONS
              </div>
              {data.resume.education.map((edu) => (
                <div
                  key={edu.degree}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    padding: '0.72rem 0.95rem',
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

              <div
                style={{
                  padding: '0.85rem 0.95rem',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#E50914', marginBottom: 6 }}>
                  CERTIFICATIONS &amp; LEADERSHIP
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'grid', gap: '0.35rem' }}>
                  {data.resume.certificationsAndLeadership.map((c) => (
                    <li key={c} style={{ fontSize: '0.8rem', color: '#d4d4d8', lineHeight: 1.45 }}>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="classic-finale" className="classic-section" style={{ paddingBottom: '4rem' }}>
        <div className="finale-hud" style={{ maxWidth: 'none' }}>
          <div className="nf-glass" style={{ padding: '1.6rem', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <Award size={16} color="#E50914" />
              <span className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#d4d4d8' }}>
                DIRECT CHANNELS
              </span>
            </div>
            <h2 className="font-display" style={{ margin: '0 0 0.85rem', fontSize: '2.2rem' }}>
              LET&apos;S CONNECT
            </h2>
            <p style={{ margin: '0 0 1.15rem', color: '#d4d4d8', fontSize: '0.9rem', lineHeight: 1.55 }}>
              Reach out for Software Engineering, Cloud/DevOps, or Python/AI engineering conversations.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
              {data.socials.map((soc) => {
                const Icon = SOCIAL_ICON_MAP[soc.id] || ExternalLink;
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target={soc.id === 'email' ? undefined : '_blank'}
                    rel="noreferrer"
                    className="nf-icon-circle"
                    title={`${soc.label}: ${soc.handle}`}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
              <button type="button" className="nf-btn-secondary" onClick={handleCopyEmail}>
                {copiedEmail ? <Check size={14} color="#46d369" /> : <Copy size={14} />}
                {data.profile.email}
              </button>
            </div>
          </div>

          <ContactFormCard profile={data.profile} onNotify={onNotify} showStageBanner={true} />
        </div>
      </section>
    </div>
  );
}
