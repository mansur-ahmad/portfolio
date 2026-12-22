import {
  ArrowUpRight,
  Code2,
  Monitor,
  Palette,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description:
      'Building modern and responsive web applications with React, Next.js, TypeScript and Tailwind CSS.',
    number: '01',
    color: 'purple',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Designing clean, intuitive and visually engaging interfaces with a focus on usability and user experience.',
    number: '02',
    color: 'blue',
  },
  {
    icon: Monitor,
    title: 'Web Development',
    description:
      'Turning creative ideas into functional websites and meaningful digital experiences.',
    number: '03',
    color: 'pink',
  },
];

const focusAreas = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'];

export default function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-container">
        {/* Section Heading */}
        <div className="about-heading">
          <span className="section-tag">
            <Sparkles size={15} aria-hidden="true" />
            GET TO KNOW ME
          </span>

          <h2 id="about-title">
            About <span>Me</span>
          </h2>

          <p>
            A little introduction about who I am, what I do and what inspires
            me.
          </p>
        </div>

        {/* Main About Content */}
        <div className="about-grid">
          {/* Introduction Card */}
          <div className="about-intro-card">
            <div className="about-card-top">
              <div className="about-icon">
                <GraduationCap size={25} aria-hidden="true" />
              </div>

              <span className="about-card-label">
                <span className="about-label-dot" />
                MY INTRODUCTION
              </span>
            </div>

            <div className="about-intro-content">
              <span className="about-small-title">HELLO, I'M</span>

              <h3>
                Mansur <span>Ahmed.</span>
              </h3>

              <p>
                I'm a Computer Science student and aspiring Frontend Developer
                who enjoys creating modern, responsive and interactive web
                experiences.
              </p>

              <p>
                I love exploring new technologies, improving my development
                skills and turning creative ideas into useful digital products.
                Every project is an opportunity for me to learn something new
                and grow as a developer.
              </p>
            </div>

            <div className="about-focus">
              <span className="about-focus-title">
                <Sparkles size={14} aria-hidden="true" />
                CURRENT FOCUS
              </span>

              <div className="about-focus-tags">
                {focusAreas.map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <a href="#contact" className="about-link">
              Let's Connect
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <div className="about-decoration" aria-hidden="true">
              M.
            </div>
          </div>

          {/* Highlight Cards */}
          <div className="about-highlights">
            <div className="about-highlights-heading">
              <span>WHAT I DO</span>
              <p>Turning ideas into digital experiences.</p>
            </div>

            {highlights.map(item => {
              const Icon = item.icon;

              return (
                <div
                  className={`about-highlight-card ${item.color}`}
                  key={item.title}
                >
                  <div className="about-highlight-number">{item.number}</div>

                  <div className="about-highlight-icon">
                    <Icon size={23} aria-hidden="true" />
                  </div>

                  <div className="about-highlight-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight
                    className="about-highlight-arrow"
                    size={19}
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Learning Card */}
        <div className="about-learning-card">
          <div className="about-learning-icon">
            <Sparkles size={24} aria-hidden="true" />
          </div>

          <div className="about-learning-content">
            <span>MY MINDSET</span>
            <h3>Always Learning, Always Growing</h3>
            <p>
              I'm continuously improving my development skills, exploring modern
              technologies and working towards building better digital
              experiences.
            </p>
          </div>

          <div className="about-learning-badge">
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>Keep Growing</span>
          </div>
        </div>
      </div>
    </section>
  );
}
