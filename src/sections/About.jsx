import React from 'react';

function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">About <span>Me</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">Get to know me better</p>
        <div className="row align-items-center">
          {/* Left Side: Text & Traits */}
          <div className="col-lg-6" data-aos="fade-right">
            <div className="about-text-content">
              <h3 className="mb-3">Who I Am</h3>
              <p className="about-intro">
                I am a Full Stack Web Developer proficient in React.js, Node.js, Express, and MongoDB,
                building dynamic, scalable web applications from frontend to backend. I enjoy
                architecting complete solutions that provide seamless user experiences.
              </p>
              <p className="about-text-secondary text-secondary">
                I am constantly exploring new technologies across the full stack to sharpen my skills.
                In the future, I plan to deepen my expertise in Cloud Computing, DevOps, and AI Engineering.
                I am a reliable and dedicated developer ready to take on complex, end-to-end challenges.
              </p>
              <div className="traits-container d-flex flex-wrap gap-3 mt-4">
                <div className="trait-btn">
                  <i className="bi bi-puzzle"></i> Problem Solver
                </div>
                <div className="trait-btn">
                  <i className="bi bi-lightning-charge"></i> Fast Learner
                </div>
                <div className="trait-btn">
                  <i className="bi bi-people"></i> Team Player
                </div>
              </div>
            </div>
          </div>
          {/* Right Side: Code Card */}
          <div className="col-lg-6 mt-5 mt-lg-0" data-aos="fade-left">
            <div className="code-card">
              <div className="card-header">
                <div className="window-controls">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="file-name">about.js</div>
              </div>
              <div className="card-body">
                <div className="code-content">
                  <span className="keyword">const</span> <span className="variable">about</span> <span className="operator">=</span> <span className="brace">{"{"}</span>
                  <div className="indent">
                    <span className="property">name</span>: <span className="string">'Ali Raza'</span>,<br />
                    <span className="property">skills</span>: [<span className="string">'React'</span>, <span className="string">'Node'</span>, <span className="string">'Express'</span>, <span className="string">'MongoDB'</span>],<br />
                    <span className="property">location</span>: <span className="string">'Bhakkar, Pakistan'</span>,<br />
                    <span className="property">available</span>: <span className="boolean">true</span>,<br />
                    <span className="property">title</span>: <span className="string">'Full Stack Developer'</span>
                  </div>
                  <span className="brace">{"};"}</span>
                </div>
                <div className="mt-4 border-top border-secondary pt-3">
                  <span className="comment">// building end-to-end web solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
