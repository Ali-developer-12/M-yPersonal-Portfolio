import React from 'react';

const projectsData = [
  {
    title: 'College Management System',
    desc: 'A modern College Management System frontend designed for efficiency, with an interactive dashboard and clean UI.',
    img: 'assets/img/cms.PNG',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/Ali-developer-12/College_MGM_System',
    live: 'https://gct-bhakkar-mgm-system.netlify.app/',
    delay: 100
  },
  {
    title: 'Task Manager App',
    desc: 'A productivity app for managing tasks with drag-and-drop, categories, and deadline reminders.',
    img: 'https://placehold.co/600x400/1a1a25/6366f1?text=Task+App',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    live: '#',
    delay: 200
  },
  {
    title: 'Tic Tac Toe Game',
    desc: 'An interactive two-player game with turn-based gameplay and a fully responsive design.',
    img: 'assets/img/tictac.PNG',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Ali-developer-12/Tic-Tac-Toe-Game',
    live: 'https://ali-developer-12.github.io/Tic-Tac-Toe-Game/',
    delay: 300
  }
];

function Projects() {
  return (
    <section id="projects" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">My <span>Projects</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">Some of my recent work</p>
        <div className="row g-4">
          {projectsData.map((project, index) => (
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={project.delay} key={index}>
              <div className="project-card">
                <div className="project-img-wrapper">
                  <img src={project.img} alt={project.title} className="project-img-real" />
                </div>
                <div className="project-content">
                  <h5 className="project-title">{project.title}</h5>
                  <p className="project-desc">{project.desc}</p>

                  <div className="tech-stack-container">
                    {project.tech.map((t, idx) => (
                      <span className="tech-badge" key={idx}>{t}</span>
                    ))}
                  </div>

                  <hr className="project-divider" />

                  <div className="project-action-buttons">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-github">
                      <i className="bi bi-github me-1"></i> GitHub
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-live">
                      <i className="bi bi-box-arrow-up-right me-1"></i> Live Demo
                    </a>
                  </div>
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
