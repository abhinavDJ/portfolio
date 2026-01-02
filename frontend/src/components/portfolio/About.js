import React from 'react';
import { MapPin, Languages, GraduationCap, Code2 } from 'lucide-react';
import { Card } from '../ui/card';

const About = () => {
  const details = [
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Basavakalyan, India',
    },
    {
      icon: <Languages size={24} />,
      label: 'Languages',
      value: 'English, Hindi, Marathi, Kannada',
    },
    {
      icon: <GraduationCap size={24} />,
      label: 'Education',
      value: 'B.E. in Computer Engineering (2023–2026)',
    },
    {
      icon: <Code2 size={24} />,
      label: 'Institution',
      value: 'BKIT Bhalki',
    },
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">About Me</h2>
          <div className="section-divider"></div>
        </div>

        <div className="about-content">
          <div className="about-text" data-aos="fade-right">
            <p className="about-paragraph">
              I am an enthusiastic Computer Science Engineering student with a
              deep passion for web development and emerging technologies. My
              journey in tech has equipped me with hands-on experience in modern
              web technologies and programming languages.
            </p>
            <p className="about-paragraph">
              With expertise in <strong>HTML, CSS, JavaScript, Python, Flask, OpenCV,
              and MySQL</strong>, I've worked on innovative projects including an exam
              hall cheating detection system and various web-based applications.
              I'm constantly learning and exploring new technologies to solve
              real-world problems.
            </p>
            <p className="about-paragraph">
              Currently pursuing my Bachelor's degree in Computer Engineering, I'm
              focused on building practical solutions that make a difference. I'm
              eager to contribute to meaningful projects and grow as a developer.
            </p>
          </div>

          <div className="about-details" data-aos="fade-left" data-aos-delay="200">
            {details.map((detail, index) => (
              <Card key={index} className="detail-card">
                <div className="detail-icon">{detail.icon}</div>
                <div className="detail-content">
                  <div className="detail-label">{detail.label}</div>
                  <div className="detail-value">{detail.value}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;