import React from 'react';

function Education() {
  return (
    <section id="education" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">My <span>Education</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">Academic journey and qualifications</p>
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <div className="education-card">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="education-icon">
                  <i className="bi bi-mortarboard-fill"></i>
                </div>
                <span className="education-year">2022 - 2024</span>
              </div>
              <h4 className="education-degree">SSC</h4>
              <p className="education-institute"><i class="bi bi-geo-alt me-2"></i>Govt High School Notak</p>
              <p className="education-desc">
                Built a strong foundation in Computer Science, Mathematics, and Physics. Developed logical
                thinking and problem-solving skills that sparked my passion for technology and software
                development.
              </p>
            </div>
          </div>
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
            <div className="education-card">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="education-icon">
                  <i className="bi bi-mortarboard-fill"></i>
                </div>
                <span className="education-year">Sep 2024 - Present</span>
              </div>
              <h4 className="education-degree">DAE CIT</h4>
              <p className="education-institute"><i className="bi bi-geo-alt me-2"></i>GCT Bhakkar</p>
              <p className="education-desc">
                Currently specializing in advanced computing technologies, including programming, database
                management, and networking. Gaining hands-on experience by building real-world web
                applications and software solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
