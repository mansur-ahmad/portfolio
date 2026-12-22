import Image from 'next/image';

import { ArrowUpRight, FolderGit2, Sparkles } from 'lucide-react';

const projects = [
  {
    title: 'Luxora',
    category: 'E-Commerce Website',
    description:
      'A modern and elegant website with a stylish interface and smooth browsing experience.',
    image: '/projects/luxoraa.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    demo: 'https://luxora-jade-theta.vercel.app/',
  },
  {
    title: 'Zenith',
    category: 'Web Application',
    description:
      'A modern web experience featuring a clean layout and user-friendly interface.',
    image: '/projects/tanvir.jpg',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    demo: 'https://instant-zenith-u9qulpm.tmp.now/',
  },
  {
    title: 'Coffee Website',
    category: 'Coffee Shop Website',
    description:
      'A beautiful coffee website with an engaging design and enjoyable browsing experience.',
    image: '/projects/coffeee.png',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    demo: 'https://coffee-o3zq.vercel.app/',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="section-tag">
            <Sparkles size={15} />
            MY RECENT WORK
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>Explore some of my recent website projects and creative work.</p>
        </div>

        <div className="projects-grid">
          {projects.map(project => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="project-preview"
                />

                <div className="project-image-overlay">
                  <FolderGit2 size={32} />
                </div>
              </div>

              <div className="project-content">
                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-demo"
                    aria-label={`Visit ${project.title} live website`}
                  >
                    Live Website
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
