import { useState } from 'react';
import {
  FileText,
  Shield,
  Code2,
  ExternalLink,
  X,
  GitBranch,
  GraduationCap,
  Award,
  Terminal,
  Mail,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { projects } from './data/projects';
import './App.css';

const certifications = [
  {
    title: 'Google AI Professional Certification',
    issuer: 'Google / Coursera',
    status: 'Earned',
    date: 'Nov 2026',
    detail: 'AI app architecture, prompt engineering, and workflow automation.'
  },
  {
    title: 'Cisco Packet Tracer Certification',
    issuer: 'Cisco Networking Academy',
    status: 'Earned',
    date: '2026',
    detail: 'Network topology simulation, routing/switching configuration, and packet-level troubleshooting.'
  },
  {
    title: 'AWS Getting Started with Compute Certification',
    issuer: 'Amazon Web Services',
    status: 'Earned',
    date: 'Oct 2026',
    detail: 'Cloud compute provisioning, EC2 instance architecture, and foundational AWS infrastructure.'
  },
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google / Coursera',
    status: 'In Progress',
    date: 'In Progress',
    detail: 'SIEM log analysis, threat detection, Linux/SQL security, and incident response workflows.'
  },
  {
    title: 'CompTIA Security+',
    issuer: 'CompTIA',
    status: 'In Progress',
    date: 'In Progress',
    detail: 'Core enterprise security operations, threat management, network defense, and governance.'
  }
];

export default function App() {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);
  const [activeSection, setActiveSection] = useState('projects');

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  return (
    <div className="studio-layout">
      {/* Persistent Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <span className="status-pill mono">
            <span className="status-dot" /> Open to Full-Time Roles &bull; Dec 2026
          </span>

          <h1 className="brand-script sidebar-name">Katrina Püssim</h1>
          <p className="sidebar-role">
            Cybersecurity &amp; Software Engineering
          </p>

          <p className="sidebar-bio">
            Computer Science senior and Java OOP Teaching Assistant at Pace University. I build
            resilient full-stack AI applications and harden network infrastructure.
          </p>

          {/* Styled Section Jump Pills */}
          <nav className="sidebar-nav" aria-label="Section navigation">
            {[
              { id: 'projects', num: '01', label: 'Selected Work' },
              { id: 'skills', num: '02', label: 'Technical Stack' },
              { id: 'certifications', num: '03', label: 'Certifications' },
              { id: 'experience', num: '04', label: 'Leadership & Teaching' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-pill ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                <span className="nav-num mono">{item.num}</span>
                <span className="nav-label">{item.label}</span>
                <span className="nav-arrow" aria-hidden="true">&rarr;</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Resume Downloads & Social Links */}
        <div className="sidebar-bottom">
          <div className="resume-stack">
            <a
              href={`${import.meta.env.BASE_URL}resumes/Katrina-Pussim-Cybersecurity.pdf`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Shield size={16} /> Cybersecurity Resume
            </a>
            <a
              href={`${import.meta.env.BASE_URL}resumes/Katrina-Pussim-SWE.pdf`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Code2 size={16} /> Software Eng Resume
            </a>
          </div>

          <div className="social-row">
            <a
              href="https://github.com/kpussim"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/katrina-pussim-8042011ba/"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="mailto:Katrina.pussim@gmail.com"
              className="icon-btn"
              aria-label="Email Katrina"
              title="Email Katrina"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </aside>

      {/* Scrollable Main Showcase */}
      <main className="main-content">
        {/* 01. Projects Section */}
        <section id="projects" className="content-section">
          <div className="section-header">
            <div>
              <p className="eyebrow mono">01 / PORTFOLIO</p>
              <h2>Featured Projects &amp; Security Labs</h2>
            </div>

            <div className="filter-group">
              {[
                { key: 'all', label: 'All (6)' },
                { key: 'security', label: 'Security & Ops' },
                { key: 'fullstack', label: 'Full-Stack & AI' },
                { key: 'ml', label: 'ML & Data' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  className={`filter-btn ${filter === tab.key ? 'active' : ''}`}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <div className="card-header-row">
                    <h3>{project.title}</h3>
                    {project.featured && <span className="featured-badge mono">Featured</span>}
                  </div>
                  <p className="card-subtitle">{project.subtitle}</p>
                  <p className="card-summary">{project.summary}</p>
                </div>

                <div className="card-footer">
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="card-actions">
                    <button className="btn-link primary-link" onClick={() => setActiveProject(project)}>
                      <FileText size={14} /> Case Study
                    </button>
                    {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-link">
                      <GitBranch size={14} /> Repo
                    </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-link primary-link">
                        <ExternalLink size={14} /> {project.id === 'porchlight' ? 'Video Demo' : 'Live'}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02. Technical Stack */}
        <section id="skills" className="content-section">
          <div className="section-header">
            <div>
              <p className="eyebrow mono">02 / CAPABILITIES</p>
              <h2>Technical Stack</h2>
            </div>
          </div>

          <div className="skills-grid">
            <div className="info-card">
              <div className="info-card-title">
                <Shield size={18} className="pink-icon" />
                <h3>Defensive Security &amp; Ops</h3>
              </div>
              <p>
                Windows Hyper-V, Wireshark, TShark, Nmap, Wazuh SIEM, Azure Monitor, Firewall &amp; Host
                Hardening, National Cyber League (NCL)
              </p>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                <Terminal size={18} className="pink-icon" />
                <h3>Software &amp; Cloud Engineering</h3>
              </div>
              <p>
                Java (OOP), React, Vite, Node.js, Firebase (Authentication &amp; Firestore Rules),
                Git/GitHub, Mapbox, Python, SQL
              </p>
            </div>
          </div>
        </section>

        {/* 03. Dedicated Certifications Section */}
        <section id="certifications" className="content-section">
          <div className="section-header">
            <div>
              <p className="eyebrow mono">03 / CREDENTIALS</p>
              <h2>Certifications</h2>
            </div>
          </div>

          <div className="cert-grid">
            {certifications.map((cert) => {
              const isEarned = cert.status === 'Earned';
              return (
                <article
                  key={cert.title}
                  className={`cert-card ${isEarned ? 'cert-earned' : 'cert-progress'}`}
                >
                  <div className="cert-top">
                    <span className={`cert-status-pill mono ${isEarned ? 'earned' : 'in-progress'}`}>
                      {isEarned ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                      {cert.status}
                    </span>
                    <span className="cert-issuer mono">{cert.issuer}</span>
                  </div>

                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-detail">{cert.detail}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 04. Leadership & Teaching */}
        <section id="experience" className="content-section">
          <div className="section-header">
            <div>
              <p className="eyebrow mono">04 / LEADERSHIP &amp; TEACHING</p>
              <h2>Academic &amp; Community Impact</h2>
            </div>
          </div>

          <div className="skills-grid">
            <div className="info-card warm-card">
              <div className="info-card-title">
                <GraduationCap size={18} className="pink-icon" />
                <h3>Java OOP Teaching Assistant</h3>
              </div>
              <p className="card-meta mono">Pace University &bull; Fall 2026</p>
              <p>
                Mentoring 30+ undergraduate Computer Science students in Object-Oriented Programming,
                debugging Java lab assignments, and reinforcing clean software design.
              </p>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                <Award size={18} className="pink-icon" />
                <h3>Women Tech Exchange LLM Mentor</h3>
              </div>
              <p className="card-meta mono">Conference Mentor &bull; Nov 2026</p>
              <p>
                Guided conference participants on applied LLM workflows, prompt engineering, and
                rapid AI prototyping.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Case Study Modal */}
      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>{activeProject.title}</h3>
                <p className="card-subtitle">{activeProject.subtitle}</p>
              </div>
              <button className="icon-btn" onClick={() => setActiveProject(null)} aria-label="Close modal">
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <h4>Problem</h4>
              <p>{activeProject.caseStudy.problem}</p>

              <h4>Architecture &amp; Security Controls</h4>
              <p>{activeProject.caseStudy.architecture}</p>

              <h4>Key Engineering Outcomes</h4>
              <ul>
                {activeProject.caseStudy.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}