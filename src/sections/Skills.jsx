import React, { useState } from 'react';

const categories = [
  { id: 'development', name: 'Development', icon: 'bi bi-code-slash' },
  { id: 'programming', name: 'Programming', icon: 'bi bi-terminal' },
  { id: 'tools', name: 'Tools & Platforms', icon: 'bi bi-tools' }
];

const skillsData = {
  development: [
    { name: 'React.js', icon: 'devicon-react-original colored', percentage: '85%', color: '#61DAFB', delay: 0 },
    { name: 'Express.js', icon: 'devicon-express-original', percentage: '75%', color: '#828282', delay: 0 },
    { name: 'Node.js', icon: 'devicon-nodejs-plain colored', percentage: '80%', color: '#339933', delay: 0 },
    { name: 'MongoDB', icon: 'devicon-mongodb-plain colored', percentage: '70%', color: '#47A248', delay: 0 },
    { name: 'Git', icon: 'devicon-git-plain colored', percentage: '80%', color: '#F05032', delay: 0 },
    { name: 'GitHub', icon: 'devicon-github-original', percentage: '82%', color: '#E0E0E0', delay: 0 }
  ],
  programming: [
    { name: 'JavaScript', icon: 'devicon-javascript-plain colored', percentage: '85%', color: '#F7DF1E', delay: 0 },
    { name: 'C++', icon: 'devicon-cplusplus-plain colored', percentage: '60%', color: '#00599C', delay: 0 },
    { name: 'Python', icon: 'devicon-python-plain colored', percentage: '65%', color: '#3776AB', delay: 0 }
  ],
  tools: [
    { name: 'Figma', icon: 'devicon-figma-plain colored', percentage: '45%', color: '#F24E1E', delay: 0 },
    { name: 'Postman', icon: 'devicon-postman-plain colored', percentage: '70%', color: '#FF6C37', delay: 0 },
    { name: 'MySQL', icon: 'devicon-mysql-plain colored', percentage: '58%', color: '#4479A1', delay: 0 },
    { name: 'Docker', icon: 'devicon-docker-plain colored', percentage: '50%', color: '#2496ED', delay: 0 }
  ]
};

function Skills() {
  const [activeTab, setActiveTab] = useState('development');
  const [animKey, setAnimKey] = useState(0);

  const handleTabClick = (tabId) => {
    if (tabId !== activeTab) {
      setActiveTab(tabId);
      setAnimKey((prev) => prev + 1);
    }
  };

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">My <span>Skills</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Technologies I work with
        </p>

        {/* Category Tabs */}
        <div className="skills-tabs-container" data-aos="fade-up" data-aos-delay="150">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleTabClick(category.id)}
              className={`skills-tab-btn ${
                activeTab === category.id ? 'btn-primary-custom' : 'btn-outline-custom'
              }`}
            >
              <i className={category.icon}></i>
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="row g-4 skill-fade-in" key={animKey}>
          {skillsData[activeTab].map((skill, index) => (
            <div className="col-md-6" key={index}>
              <div className="skill-card">
                <div className="d-flex align-items-center w-100">
                  <div className="skill-icon-wrapper">
                    <i className={`${skill.icon} skill-icon-custom`}></i>
                  </div>
                  <div className="flex-grow-1 mx-3">
                    <h5 className="skill-name mb-2">{skill.name}</h5>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: skill.percentage, backgroundColor: skill.color }}
                      ></div>
                    </div>
                  </div>
                  <div className="skill-percent" style={{ color: skill.color }}>
                    {skill.percentage}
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

export default Skills;

