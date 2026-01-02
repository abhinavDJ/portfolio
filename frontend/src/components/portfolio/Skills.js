import React from 'react';
import { Card } from '../ui/card';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend Development',
      skills: [
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 85 },
        { name: 'JavaScript', level: 80 },
      ],
    },
    {
      category: 'Backend & Databases',
      skills: [
        { name: 'Python', level: 85 },
        { name: 'Flask', level: 75 },
        { name: 'MySQL', level: 80 },
      ],
    },
    {
      category: 'Tools & Technologies',
      skills: [
        { name: 'OpenCV', level: 70 },
        { name: 'Git & GitHub', level: 75 },
        { name: 'Responsive Design', level: 85 },
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className="skill-category-card"
              data-aos="fade-up"
              data-aos-delay={categoryIndex * 100}
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;