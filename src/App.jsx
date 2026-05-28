import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import CollaborativeDev from './sections/CollaborativeDev';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Projects from './sections/Projects';
import HobbyFuture from './sections/HobbyFuture';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // Theme handling - Force Dark Mode
    const html = document.documentElement;
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');

    // Initialize AOS
    if (window.AOS) {
      window.AOS.init({ duration: 800, once: true, offset: 100 });
    }

    // Initialize EmailJS
    if (window.emailjs) {
      window.emailjs.init("GyxyEZbbNToMV9sRc");
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id') || '';
        }
      });
      // Fallback to hero if scrolled to the top
      if (window.scrollY < 50) {
        current = 'hero';
      }
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <CollaborativeDev />
      <Skills />
      <Education />
      <Projects />
      <HobbyFuture />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
