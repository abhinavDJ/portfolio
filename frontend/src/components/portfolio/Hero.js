import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { Button } from '../ui/button';

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        'Web Developer',
        'Python Learner',
        'Student Engineer',
        'Problem Solver',
      ],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 2000,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  const scrollToContact = () => {
    // Open Gmail compose directly
    const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=abhinavdj24@gmail.com&su=Contact%20Request&body=Hi%20Abhinav,%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch%20with%20you.%0A%0AThank%20you!';
    window.open(gmailUrl, '_blank');
  };

  const downloadCV = () => {
    // Create a link element and trigger PDF download
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Abhinav-Jadhav-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content" data-aos="fade-right">
          <div className="hero-greeting">Hello, I'm</div>
          <h1 className="hero-name">Abhinav Jadhav</h1>
          <div className="hero-title">
            <span ref={typedRef}></span>
            <span className="typing-cursor">|</span>
          </div>
          <p className="hero-description">
            Computer Science Engineering Student passionate about creating
            innovative web solutions and exploring cutting-edge technologies.
          </p>
          <div className="hero-buttons">
            <Button onClick={scrollToContact} className="btn-primary">
              <Mail size={18} />
              Get In Touch
            </Button>
            <Button variant="outline" className="btn-secondary" onClick={downloadCV}>
              <Download size={18} />
              Download CV
            </Button>
          </div>
          <div className="hero-social">
            <a href="https://github.com/abhinavjadhav" target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/abhinav-jadhav9611" target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={24} />
            </a>
            <a href="mailto:abhinavdj24@gmail.com" className="social-link">
              <Mail size={24} />
            </a>
          </div>
        </div>
        <div className="hero-image" data-aos="fade-left" data-aos-delay="200">
          <div className="image-frame">
            <img
              src="https://customer-assets.emergentagent.com/job_dev-abhinav-1/artifacts/0dnd7oot_WhatsApp%20Image%202025-12-27%20at%209.56.33%20PM.jpeg"
              alt="Abhinav Jadhav"
              className="profile-image"
            />
            <div className="image-decoration"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;