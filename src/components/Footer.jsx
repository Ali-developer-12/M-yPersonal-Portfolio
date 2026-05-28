import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="container">
        {/* Footer Top */}
        <div className="footer-top">
          <div className="row g-4">
            {/* About Column */}
            <div className="col-lg-4 col-md-6">
              <h3 className="footer-brand">Portfolio</h3>
              <p className="footer-text">
                A passionate Full Stack Web Developer & Designer dedicated to building beautiful,
                scalable, and high-performance web applications. Let's build something amazing together!
              </p>
              <div className="social-links">
                <a href="https://github.com/Ali-developer-12" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <i className="bi bi-github"></i>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <i className="bi bi-linkedin"></i>
                </a>
                <a href="https://x.com/dev_aliraza" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <i className="bi bi-twitter-x"></i>
                </a>
                <a href="https://www.instagram.com/ali.raza3401/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
              </div>
            </div>
            {/* Quick Links Column */}
            <div className="col-lg-2 col-md-6">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#hero"><i className="bi bi-chevron-right"></i>Home</a></li>
                <li><a href="#about"><i className="bi bi-chevron-right"></i>About</a></li>
                <li><a href="#skills"><i className="bi bi-chevron-right"></i>Skills</a></li>
                <li><a href="#projects"><i className="bi bi-chevron-right"></i>Projects</a></li>
                <li><a href="#contact"><i className="bi bi-chevron-right"></i>Contact</a></li>
              </ul>
            </div>
            {/* Services Column */}
            <div className="col-lg-3 col-md-6">
              <h4 className="footer-title">Services</h4>
              <ul className="footer-links">
                <li><a href="#"><i className="bi bi-chevron-right"></i>Full-Stack Web Development</a></li>
                <li><a href="#"><i className="bi bi-chevron-right"></i>REST API Development</a></li>
                <li><a href="#"><i className="bi bi-chevron-right"></i>Database Design</a></li>
                <li><a href="#"><i className="bi bi-chevron-right"></i>Responsive Design</a></li>
              </ul>
            </div>
            {/* Contact Column */}
            <div className="col-lg-3 col-md-6">
              <h4 className="footer-title">Contact Info</h4>
              <div className="footer-contact-item">
                <i className="bi bi-geo-alt-fill"></i>
                <span>Bhakkar, Pakistan</span>
              </div>
              <div className="footer-contact-item">
                <i className="bi bi-envelope-fill"></i>
                <a href="mailto:aliraza.dev.crusader@gmail.com">aliraza.dev.crusader@gmail.com</a>
              </div>
              <div className="footer-contact-item">
                <i className="bi bi-phone-fill"></i>
                <a href="tel:+923417449374">+923 417449374</a>
              </div>
              <div className="footer-contact-item">
                <i className="bi bi-clock-fill"></i>
                <span>24/7</span>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} <a href="#hero">Ali Raza</a>. All Rights Reserved. Crafted with{' '}
            <i className="bi bi-heart-fill" style={{ color: '#ef4444' }}></i>
          </p>
          <a href="#hero" className="back-to-top">
            Back to Top <i className="bi bi-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
