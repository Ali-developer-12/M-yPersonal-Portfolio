import React, { useState, useEffect } from 'react';

function Hero() {
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const textArray = ["Full Stack Developer", "Problem Solver", "MERN Stack Developer", "Tech Enthusiast"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;
    let timeoutId;
    let active = true;

    const typeText = () => {
      if (!active) return;
      if (charIndex < textArray[textArrayIndex].length) {
        setIsTyping(true);
        setTypedText(textArray[textArrayIndex].substring(0, charIndex + 1));
        charIndex++;
        timeoutId = setTimeout(typeText, typingDelay);
      } else {
        setIsTyping(false);
        timeoutId = setTimeout(eraseText, newTextDelay);
      }
    };

    const eraseText = () => {
      if (!active) return;
      if (charIndex > 0) {
        setIsTyping(true);
        setTypedText(textArray[textArrayIndex].substring(0, charIndex - 1));
        charIndex--;
        timeoutId = setTimeout(eraseText, erasingDelay);
      } else {
        setIsTyping(false);
        textArrayIndex = (textArrayIndex + 1) % textArray.length;
        timeoutId = setTimeout(typeText, typingDelay + 1100);
      }
    };

    // Initial trigger matching the original script.js DOMContentLoaded delay
    timeoutId = setTimeout(typeText, newTextDelay + 250);

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, []);

  const handleImageError = (e) => {
    e.currentTarget.style.display = 'none';
    const placeholder = e.currentTarget.nextElementSibling;
    if (placeholder) {
      placeholder.style.display = 'flex';
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="coding-bg">
        <span style={{ left: '10%', animationDelay: '0s' }}>&lt;div&gt;</span>
        <span style={{ left: '20%', animationDelay: '-5s' }}>{"{ coding }"}</span>
        <span style={{ left: '30%', animationDelay: '-10s' }}>function()</span>
        <span style={{ left: '45%', animationDelay: '-2s' }}>app.listen(3000);</span>
        <span style={{ left: '55%', animationDelay: '-7s' }}>&lt;p&gt;</span>
        <span style={{ left: '65%', animationDelay: '-12s' }}>mongoose.connect()</span>
        <span style={{ left: '75%', animationDelay: '-4s' }}>&lt;section&gt;</span>
        <span style={{ left: '85%', animationDelay: '-9s' }}>const server = express();</span>
        <span style={{ left: '95%', animationDelay: '-1s' }}>res.json()</span>
      </div>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 order-2 order-lg-1 hero-content" data-aos="fade-right">
            <p className="hero-subtitle">Welcome to my world</p>
            <h1 className="hero-title">Hi, I'm <span>Ali Raza</span></h1>
            <h2 className="hero-typing">
              <span className="typing-text">{typedText}</span>
              <span className={`typing-cursor ${isTyping ? 'typing' : ''}`}>|</span>
            </h2>
            <p className="hero-text">
              Full Stack Web Developer specializing in building end-to-end web applications
              using React, Node.js, Express, and MongoDB. Focused on writing clean,
              scalable code and delivering robust full-stack solutions.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary-custom">View Projects</a>
              <a href="#contact" className="btn btn-outline-custom">Get In Touch</a>
            </div>
          </div>
          <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-left" data-aos-delay="200">
            <div className="hero-photo-wrapper">
              <img
                src="assets/img/Gemini_Generated_Image_foixitfoixitfoix.png"
                alt="Profile Photo"
                className="hero-photo"
                onError={handleImageError}
              />
              <div className="hero-photo-placeholder" style={{ display: 'none' }}>
                <i className="bi bi-person-fill"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
