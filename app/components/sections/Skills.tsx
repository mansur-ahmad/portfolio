import { Code2, Palette, Database, Wrench, Sparkles } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Code2,
    color: 'purple',
    skills: [
      { name: 'HTML5', level: 'Comfortable' },
      { name: 'CSS3', level: 'Comfortable' },
      { name: 'JavaScript', level: 'Learning' },
      { name: 'React.js', level: 'Learning' },
      { name: 'Next.js', level: 'Learning' },
      { name: 'Tailwind CSS', level: 'Comfortable' },
      { name: 'TypeScript', level: 'Learning' },
    ],
  },

  {
    title: 'UI/UX & Design',
    icon: Palette,
    color: 'blue',
    skills: [
      { name: 'UI Design', level: 'Learning' },
      { name: 'UX Design', level: 'Learning' },
      { name: 'Figma', level: 'Learning' },
      { name: 'Graphic Design', level: 'Learning' },
    ],
  },
  {
    title: 'Backend & Database',
    icon: Database,
    color: 'purple',
    skills: [
      { name: 'Node.js', level: 'Exploring' },
      { name: 'Express.js', level: 'Exploring' },
      { name: 'MongoDB', level: 'Exploring' },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    color: 'blue',
    skills: [
      { name: 'Git', level: 'Learning' },
      { name: 'GitHub', level: 'Learning' },
      { name: 'VS Code', level: 'Comfortable' },
      { name: 'WordPress', level: 'Comfortable' },
      { name: 'npm', level: 'Learning' },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-title"
    >
      <div className="skills-container">
        {/* Section Heading */}
        <div className="skills-heading">
          <span className="section-tag">
            <Sparkles size={15} aria-hidden="true" />
            MY EXPERTISE
          </span>

          <h2 id="skills-title">
            My <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I use while learning and building modern
            digital experiences.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skillCategories.map(category => {
            const Icon = category.icon;

            return (
              <article
                className={`skill-card ${category.color}`}
                key={category.title}
              >
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <h3>{category.title}</h3>
                </div>

                <div className="skill-list">
                  {category.skills.map(skill => (
                    <div className="skill-item" key={skill.name}>
                      <span className="skill-name">{skill.name}</span>

                      <span className="skill-level">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Learning Card */}
        <div className="skills-bottom">
          <div className="skills-bottom-icon">
            <Sparkles size={23} aria-hidden="true" />
          </div>

          <div className="skills-bottom-content">
            <h3>Learning & Growing Every Day</h3>

            <p>
              I believe in continuous learning, improving my skills and
              exploring new technologies to create better digital experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
