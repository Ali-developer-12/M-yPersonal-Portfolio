import React from 'react';

function HobbyFuture() {
  return (
    <section className="hobby-future" id="hobby-future">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Hobby & <span>Future Goals</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">What I enjoy and aspire to learn</p>
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5" data-aos="fade-right" data-aos-delay="200">
            <div className="hobby-future-card">
              <i className="bi bi-controller hobby-icon"></i>
              <h4 className="hobby-title">My Favourite Hobby</h4>
              <div className="hobby-text">
                <ul>
                  <li>Strong Hold Crusader Game</li>
                  <li>Cricket</li>
                  <li>Chess</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-2 d-none d-lg-flex align-items-center justify-content-center">
            <div className="vertical-divider" data-aos="fade-up" data-aos-delay="300"></div>
          </div>
          <div className="col-lg-5" data-aos="fade-left" data-aos-delay="200">
            <div className="hobby-future-card">
              <i className="bi bi-rocket-takeoff hobby-icon"></i>
              <h4 className="hobby-title">Future Skills I Want to Learn</h4>
              <div className="mt-3">
                <span className="future-skill-badge">Full Stack Web Development</span>
                <span class="future-skill-badge">Block Chain</span>
                <span className="future-skill-badge">Data Science</span>
                <span className="future-skill-badge">AI Engineering</span>
                <span className="future-skill-badge">AWS</span>
                <span className="future-skill-badge">Docker</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HobbyFuture;
