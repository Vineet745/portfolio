import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  ExternalLink,
  Globe2,
  Layers3,
  MapPin,
  Menu,
  Radio,
  Smartphone,
  X,
} from 'lucide-react'
import screenistaThumbnail from './assets/screenista-thumbnail.jpg'
import screenistaTvThumbnail from './assets/screenista-tv-thumbnail.jpg'
import rankevalThumbnail from './assets/rankeval-thumbnail.jpg'
import './App.css'

const skills = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React.js', 'React Native', 'JavaScript', 'TypeScript', 'Next.js'],
  },
  {
    title: 'Backend',
    icon: Layers3,
    items: ['Node.js', 'Express.js', 'Socket.IO', 'BullMQ'],
  },
  {
    title: 'Data & infrastructure',
    icon: Radio,
    items: ['MongoDB', 'MySQL', 'Sequelize', 'Redis', 'Docker', 'AWS EC2'],
  },
]

const projects = [
  {
    number: '01',
    category: 'WEB & MOBILE APP',
    title: 'Screenista',
    description:
      'An intelligent digital advertising platform for managing campaigns across connected screens.',
    stack: ['Web app', 'Android'],
    image: screenistaThumbnail,
    demo: 'https://app.screenista.ai/',
    app: 'https://play.google.com/store/apps/details?id=com.screenista',
  },
  {
    number: '02',
    category: 'ANDROID APP',
    title: 'Rankeval',
    description:
      'A mobile app for tracking achievements and preparing clear, promotion-ready evaluation bullets.',
    stack: ['Android', 'Google Play'],
    image: rankevalThumbnail,
    demo: 'https://play.google.com/store/apps/details?id=com.rankeval',
  },
  {
    number: '03',
    category: 'ANDROID TV APP',
    title: 'Screenista Plus TV',
    description:
      'An Android TV application published on Google Play as part of the Screenista product suite.',
    stack: ['Android TV', 'Google Play'],
    image: screenistaTvThumbnail,
    demo: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
  },
]

const applications = [
  { name: 'Screenista', type: 'Web app', icon: Globe2, url: 'https://app.screenista.ai/' },
  { name: 'Screenista', type: 'Android app', icon: Smartphone, url: 'https://play.google.com/store/apps/details?id=com.screenista' },
  { name: 'Screenista Plus TV', type: 'Android app', icon: Smartphone, url: 'https://play.google.com/store/apps/details?id=com.screenistaplustv' },
  { name: 'Rankeval', type: 'Android app', icon: Smartphone, url: 'https://play.google.com/store/apps/details?id=com.rankeval' },
]

const navigation = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#work'],
  ['Projects', '#projects'],
  ['Apps', '#apps'],
  ['Contact', '#contact'],
]

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function GitHubIcon({ size = 17 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.11.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.335-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.21 0 1.595-.015 2.88-.015 3.27 0 .315.21.69.825.57C20.565 22.09 24 17.59 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedInIcon({ size = 17 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.025-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Vineet Agrawal, home" onClick={closeMenu}>
          <span className="wordmark-mark">VA</span>
          <span>vineet<span className="wordmark-muted">.dev</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav id="primary-navigation" className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              <span>MERN STACK · REACT NATIVE · 3.5+ YEARS</span>
            </div>
            <h1>
              Hey, I&apos;m <span className="gradient-text">Vineet</span>
              <br />
              I build for <span className="hero-highlight">web &amp; mobile.</span>
            </h1>
            <p className="hero-role">MERN Stack Developer <span>·</span> React Native Developer</p>
            <p className="hero-description">
              I&apos;m a developer with 3 years and 9 months of experience crafting thoughtful,
              reliable web and mobile applications — from first idea to launch.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View projects <ArrowRight size={17} />
              </a>
              <a className="button button-secondary" href="/vineet-agrawal-resume.txt" download>
                <ArrowDown size={16} /> Download resume
              </a>
              <a className="button button-tertiary" href="#contact">
                Contact me <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href="https://github.com/Vineet745" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon size={17} />
              </a>
              <a href="https://www.linkedin.com/in/vineet-agrawal1/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon size={17} />
              </a>
              <span className="social-divider" />
              <span className="hero-location"><MapPin size={14} /> Bhopal, India</span>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-card-top">
                <div className="profile-dots"><i /><i /><i /></div>
                <span>vineet.agrawal</span>
                <span className="profile-status"><span /> building</span>
              </div>
              <div className="profile-avatar" aria-hidden="true">
                <span>VA</span>
                <div className="avatar-orbit avatar-orbit-a" />
                <div className="avatar-orbit avatar-orbit-b" />
                <div className="avatar-spark spark-a">✳</div>
                <div className="avatar-spark spark-b">✦</div>
              </div>
              <div className="profile-info">
                <span className="profile-label">DEVELOPER / BHOPAL, IN</span>
                <strong>Making ideas<br />feel inevitable.</strong>
                <span className="profile-rule" />
                <div className="profile-meta">
                  <span><BriefcaseBusiness size={14} /> Hackerkernel</span>
                  <span><Check size={14} /> 3.5+ years building</span>
                </div>
              </div>
              <div className="floating-code"><span>const</span> ideas = <b>&quot;shipped&quot;</b></div>
            </div>
            <div className="float-chip chip-react"><span className="chip-symbol">⚛</span> React</div>
            <div className="float-chip chip-node"><span className="node-symbol">⬡</span> Node.js</div>
            <div className="hero-index">01 <span>/</span> 04</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="intro-strip" id="about">
          <div className="intro-label">
            <span className="eyebrow">A LITTLE ABOUT ME</span>
            <h2>Thoughtful software, built across the stack.</h2>
          </div>
          <p>
            I build web and mobile applications with React, React Native, Node.js, and modern
            data technologies — turning complex problems into <span>simple, useful products.</span>
          </p>
          <a className="text-link" href="#work">View experience <ArrowDownRight size={16} /></a>
        </section>

        <section className="section skills-section" id="skills">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title={<>The right tools<br /><span className="gradient-text">for the job.</span></>}
            description="A versatile stack for turning ambitious ideas into polished, production-ready products."
          />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={19} /></span>
                  <span className="skill-number">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title={<>Ideas, meet <span className="gradient-text">execution.</span></>}
              description="A few things I’ve designed, built, and shipped."
            />
            <a className="text-link all-projects-link" href="https://github.com/Vineet745" target="_blank" rel="noreferrer">
              View GitHub <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-art">
                  {project.image && (
                    <img
                      className="project-thumbnail"
                      src={project.image}
                      alt={`${project.title} app screenshot`}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span className="project-number">{project.number}</span>
                  {(project.demo || project.app) && (
                    <a className="project-arrow" href={project.demo || project.app} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    {project.app && <a href={project.app} target="_blank" rel="noreferrer" aria-label={`${project.title} on Google Play`}><Smartphone size={17} /></a>}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}><ExternalLink size={16} /></a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="work">
          <div className="experience-intro">
            <SectionHeading
              eyebrow="THE JOURNEY"
              title={<>Growing with<br /><span className="gradient-text">every build.</span></>}
            />
            <p>Curious by nature. Builder by choice. Always learning, always shipping.</p>
          </div>
          <div className="timeline">
            <div className="timeline-line" />
            <article className="timeline-item">
              <span className="timeline-dot"><BriefcaseBusiness size={15} /></span>
              <div className="timeline-date">3 YEARS 9 MONTHS <span>·</span> PRESENT</div>
              <h3>MERN Stack & React Native Developer</h3>
              <div className="timeline-company">Hackerkernel <span>·</span> Bhopal, Madhya Pradesh</div>
              <p>Building full-stack web and mobile products, contributing across frontend, backend, and the systems that bring them together.</p>
              <div className="timeline-tags"><span>Full-stack development</span><span>Mobile apps</span><span>Product delivery</span></div>
            </article>
          </div>
        </section>

        <section className="section apps-section" id="apps">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="OUT IN THE WORLD"
              title={<>Built, launched, <span className="gradient-text">live.</span></>}
              description="A few products and applications made for people to use."
            />
            <span className="live-count"><span /> 4 APP SHOWCASES</span>
          </div>
          <div className="apps-grid">
            {applications.map(({ name, type, icon: Icon, url }, index) => (
              <a className="app-card" href={url} target="_blank" rel="noreferrer" key={url}>
                <span className={`app-icon app-icon-${index + 1}`}><Icon size={20} /></span>
                <span className="app-copy">
                  <strong>{name}</strong>
                  <small>{type} <span>·</span> {type === 'Web app' ? 'Visit website' : 'Google Play Store'}</small>
                </span>
                <ExternalLink size={16} className="app-link-icon" />
              </a>
            ))}
          </div>
        </section>

        <section className="github-section" id="github">
          <div className="github-card">
            <span className="github-mark"><GitHubIcon size={22} /></span>
            <div>
              <span className="eyebrow">GITHUB</span>
              <h2>Explore my code.</h2>
              <p>Browse my public repositories and projects on GitHub.</p>
            </div>
            <a className="button button-secondary" href="https://github.com/Vineet745" target="_blank" rel="noreferrer">
              Visit GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="contact-content">
            <span className="eyebrow">HAVE A GOOD ONE IN MIND?</span>
            <h2>Let&apos;s make<br /><span className="gradient-text">it happen.</span></h2>
            <p>Have a product idea, a role, or just want to talk about what&apos;s next? Reach out on LinkedIn.</p>
            <a className="button button-primary contact-button" href="https://www.linkedin.com/in/vineet-agrawal1/" target="_blank" rel="noreferrer">
              Connect on LinkedIn <ArrowUpRight size={17} />
            </a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/vineet-agrawal1/" target="_blank" rel="noreferrer"><LinkedInIcon size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href="https://github.com/Vineet745" target="_blank" rel="noreferrer"><GitHubIcon size={17} /> GitHub <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <div className="contact-coordinate">23°15&apos; N&nbsp; 77°24&apos; E</div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home" aria-label="Vineet Agrawal, back to home"><span className="wordmark-mark">VA</span><span>vineet<span className="wordmark-muted">.dev</span></span></a>
        <span>Designed & built with care <span className="footer-heart">♥</span> by Vineet Agrawal</span>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  )
}

export default App


