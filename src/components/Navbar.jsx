import React from 'react';

function Navbar({ activeSection }) {
  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container">
        <a className="navbar-brand" href="#hero">Portfolio</a>
        {/* Mobile Controls: Hamburger Menu */}
        <div className="navbar-mobile-controls">
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`} href="#hero">Home</a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'education' ? 'active' : ''}`} href="#education">Education</a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`} href="#skills">Skills</a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`} href="#projects">Projects</a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'hobby-future' ? 'active' : ''}`} href="#hobby-future">Hobby</a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} href="#contact">Contact</a>
            </li>
            <li className="nav-item my-2 my-lg-0">
              <a href="assets/internship-CV.pdf" download className="btn btn-primary-custom btn-sm ms-lg-3">
                Resume
                <i className="bi bi-download ms-2"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
