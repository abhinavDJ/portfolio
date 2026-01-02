import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Github size={20} />,
      url: 'https://github.com/abhinavjadhav',
      label: 'GitHub',
    },
    {
      icon: <Linkedin size={20} />,
      url: 'https://linkedin.com/in/abhinav-jadhav9611',
      label: 'LinkedIn',
    },
    {
      icon: <Mail size={20} />,
      url: 'https://mail.google.com/mail/?view=cm&fs=1&to=abhinavdj24@gmail.com',
      label: 'Email',
    },
  ];

  const quickLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Abhinav Jadhav</h3>
            <p className="footer-tagline">
              Crafting Code & Building Dreams
            </p>
            <p className="footer-description">
              A passionate student developer on the path to creating innovative
              web solutions and meaningful digital experiences.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="footer-link"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Connect With Me</h4>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="footer-contact">
              <Mail size={16} />
              abhinavdj24@gmail.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Abhinav Jadhav. All rights reserved.
          </p>
          <p className="footer-made-with">
            Made with <Heart size={14} className="heart-icon" /> and lots of coffee
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;