import React, { useMemo, useState } from 'react';
import projects from '../data/projects';

const categories = ['All', 'React', 'Bootstrap', 'AOS'];

function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((project) => project.tech.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="section-section py-5">
      <div className="container">
        <div className="section-heading text-center mb-4" data-aos="fade-up">
          <span className="eyebrow">Projects</span>
          <h2>Selected Work</h2>
        </div>
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4" data-aos="fade-up" data-aos-delay="50">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn btn-sm ${filter === category ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="row g-4">
          {filtered.map((project) => (
            <div className="col-md-6 col-xl-4" key={project.id} data-aos="fade-up" data-aos-delay="100">
              <div className="project-card h-100 p-4">
                <img src={project.image} alt={project.title} className="img-fluid rounded mb-3" />
                <h5>{project.title}</h5>
                <p className="text-muted">{project.description}</p>
                <div className="mb-3">
                  {project.tech.map((tag) => (
                    <span key={tag} className="badge bg-secondary me-2 mb-2">{tag}</span>
                  ))}
                </div>
                <div className="d-flex gap-2 flex-wrap">
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm">GitHub</a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">Live Demo</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
