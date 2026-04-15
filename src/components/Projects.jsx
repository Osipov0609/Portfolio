const projectData = [
  {
    id: 1,
    title: 'E-commerce Platform',
    desc: 'A full-scale e-commerce application with dynamic routing, cart management, and payment integration.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=600&q=80',
    tags: ['React', 'Redux', 'Stripe', 'Node.js'],
  },
  {
    id: 2,
    title: 'Financial Dashboard',
    desc: 'An analytical dashboard showcasing real-time data visualization with sleek dark gradients.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    tags: ['Vite', 'Recharts', 'TypeScript'],
  },
  {
    id: 3,
    title: 'Social Media App',
    desc: 'A concept mobile-first social application interface prioritizing typography and whitespace.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
    tags: ['React Native', 'Framer Motion'],
  },
  {
    id: 4,
    title: 'Corporate Blog',
    desc: 'A blog website powered by a Headless CMS with SEO optimization and high performance.',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=600&q=80',
    tags: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section container">
      <h2 className="section-title">Selected <span className="gradient-text">Works</span></h2>
      <p className="section-subtitle">A collection of my recent projects and web applications.</p>
      
      <div className="projects-grid">
        {projectData.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
            </div>
            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
