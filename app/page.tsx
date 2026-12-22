import ProfessionText from './components/sections/ProfessionText';
import Projects from './components/sections/Projects';
import Loader from './components/sections/Loader';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

import Skills from './components/sections/Skills';
import About from './components/sections/About';

import Image from 'next/image';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Mail,
  Sparkles,
  Monitor,
  Zap,
} from 'lucide-react';

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const skills = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'JavaScript',
  'HTML5',
  'CSS3',
  'WordPress',
  'Git',
  'GitHub',
  'Figma',
];

export default function Home() {
  return (
    <>
      <Loader />
      <main className="portfolio-main min-h-screen overflow-x-clip text-white">
        {/* Background */}
        <div className="background-effects" aria-hidden="true">
          <div className="background-glow glow-left" />
          <div className="background-glow glow-right" />
          <div className="background-grid" />
        </div>

        {/* Navbar */}
        <header className="site-header">
          <nav className="site-nav">
            <a href="#home" className="brand">
              <span className="brand-logo">M</span>
              <span>
                Mansur<span className="brand-dot">.</span>
              </span>
            </a>

            <div className="nav-links">
              {navigation.map(item => (
                <a key={item.name} href={item.href}>
                  {item.name}
                </a>
              ))}
            </div>

            <a href="#contact" className="nav-contact">
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <div className="welcome-pill">
                <span className="status-dot" />
                <span>Welcome to my portfolio</span>
                <Sparkles size={15} />
              </div>

              <p className="hero-greeting">Hello, I'm</p>

              <h1 className="hero-title">
                Mansur
                <span>Ahmad.</span>
              </h1>

              <div className="profession-line">
                <span className="profession-intro">I'm a</span>
                <div className="profession-window">
                  <ProfessionText />
                </div>
              </div>

              <p className="hero-description">
                I build modern, responsive and user-friendly web experiences. I
                enjoy turning creative ideas into beautiful digital products
                with clean, maintainable code and thoughtful design.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="button-primary">
                  Let's Work Together
                  <ArrowUpRight size={19} />
                </a>

                <a href="#projects" className="button-secondary">
                  Explore Projects
                  <ArrowDown size={18} />
                </a>
              </div>

              <div className="hero-socials">
                <span className="social-label">Find me on</span>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="social-link"
                >
                  GH
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="social-link"
                >
                  in
                </a>

                <a
                  href="mailto:your-email@example.com"
                  aria-label="Email"
                  className="social-link"
                >
                  <Mail size={19} />
                </a>
              </div>
            </div>

            {/* Profile */}
            <div className="hero-visual">
              <div className="visual-orb orb-one" />
              <div className="visual-orb orb-two" />

              <div className="profile-stage">
                <div className="profile-ring ring-outer">
                  <span className="ring-point point-one" />
                </div>

                <div className="profile-ring ring-middle">
                  <span className="ring-point point-two" />
                </div>

                <div className="profile-ring ring-inner" />

                <div className="profile-halo" />

                <div className="profile-image-wrap">
                  <Image
                    src="/image/mansur.png"
                    alt="Mansur Ahmad"
                    width={600}
                    height={700}
                    priority
                    className="profile-image"
                    sizes="(max-width: 768px) 80vw, 430px"
                  />
                </div>

                <div className="profile-caption">
                  <span className="caption-icon">
                    <Code2 size={17} />
                  </span>
                  <span>
                    <strong>Mansur Ahmad</strong>
                    <small>Frontend Developer</small>
                  </span>
                </div>

                <div className="floating-card card-developer">
                  <span className="floating-icon purple-icon">
                    <Code2 size={19} />
                  </span>
                  <span>
                    <strong>Developer</strong>
                    <small>Clean code</small>
                  </span>
                </div>

                <div className="floating-card card-creative">
                  <span className="floating-icon blue-icon">
                    <Sparkles size={19} />
                  </span>
                  <span>
                    <strong>Creative Mind</strong>
                    <small>Fresh ideas</small>
                  </span>
                </div>

                <div className="floating-card card-web">
                  <Monitor size={19} className="web-icon" />
                  <span>Building for web</span>
                </div>
              </div>

              <div className="welcome-pill availability-pill">
                <span className="status-dot" />
                <span>Always learning. Always building.</span>
                <Sparkles size={15} />
              </div>
            </div>
          </div>
        </section>

        {/* Animated Skills Strip */}
        <section className="technology-section">
          <div className="technology-inner">
            <div className="technology-heading">
              <span>MY TOOLKIT</span>
              <p>Technologies I work with</p>
            </div>

            <div className="technology-list">
              <div className="technology-track">
                <div className="technology-group">
                  {skills.map(skill => (
                    <div key={skill} className="technology-item">
                      <Zap size={16} />
                      {skill}
                    </div>
                  ))}
                </div>

                <div className="technology-group" aria-hidden="true">
                  {skills.map(skill => (
                    <div key={skill} className="technology-item">
                      <Zap size={16} />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Sections */}
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
