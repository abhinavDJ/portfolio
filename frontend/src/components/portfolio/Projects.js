import React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { ExternalLink, Github, Info } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Exam Proctoring System',
      description:
        'An intelligent system for real-time cheating detection during online exams using computer vision. Features multi-face recognition, suspicious activity detection, and an admin dashboard with real-time alerts.',
      technologies: ['Python', 'Flask', 'OpenCV', 'MySQL'],
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop',
      github: 'https://github.com/abhinavjadhav/exam-proctoring',
      demo: 'https://exam-proctoring-demo.com',
      featured: true,
    },
    {
      title: 'Omini Food – Food Ordering App',
      description:
        'A modern, responsive web application for browsing restaurant menus and ordering food online. Features interactive menu design, smooth animations, and an intuitive user interface for seamless food ordering experience.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop',
      github: 'https://github.com/abhinavjadhav/omini-food',
      demo: 'https://omini-food-demo.com',
      featured: true,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="project-card"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="project-image-container">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-overlay">
                  <div className="overlay-buttons">
                    <Button className="overlay-btn" size="sm">
                      <ExternalLink size={18} />
                      Live Demo
                    </Button>
                    <Button variant="outline" className="overlay-btn" size="sm">
                      <Github size={18} />
                      Code
                    </Button>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  <Button className="action-btn" size="sm">
                    <Info size={16} />
                    View Details
                  </Button>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="action-btn" size="sm">
                      <Github size={16} />
                      GitHub
                    </Button>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="action-btn" size="sm">
                      <ExternalLink size={16} />
                      Live Demo
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;