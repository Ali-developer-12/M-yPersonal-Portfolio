import React from 'react';

function CollaborativeDev() {
  const handleImageError = (e) => {
    e.currentTarget.src = 'https://placehold.co/600x400/1a1a25/6366f1?text=Team+Photo';
  };

  return (
    <section id="collaborative-dev" className="collab-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Team <span>Work</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">Collaboration is the key to success</p>

        <div className="collab-card">
          <div className="row align-items-center justify-content-center">
            {/* Left Content */}
            <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right">
              <div className="collab-content">
                <span className="collab-badge">Collaborative Developer</span>
                <h2 className="collab-title">Building Together, <span className="highlight">Growing Together</span></h2>
                <p className="collab-text">
                  I believe in the power of community and collaboration. Working with a dedicated team allows
                  us to push boundaries, solve complex problems, and create exceptional digital experiences.
                  Check out our team's work and join us on our journey.
                </p>
                <a href="https://your-team-website.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary-custom">
                  Visit Team Website <i className="bi bi-arrow-right ms-2"></i>
                </a>
              </div>
            </div>
            {/* Right Image */}
            <div className="col-lg-6" data-aos="fade-left">
              <div className="collab-img-wrapper">
                <img
                  src="assets/img/team-photo.png"
                  alt="Collaborative Team"
                  className="img-fluid collab-img"
                  onError={handleImageError}
                />
                <div className="collab-decoration"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CollaborativeDev;
