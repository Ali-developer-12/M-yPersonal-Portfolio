AOS.init({ duration: 800, once: true, offset: 100 });

// Theme handling - Force Dark Mode
const html = document.documentElement;
html.setAttribute('data-theme', 'dark');
localStorage.setItem('theme', 'dark');

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

emailjs.init("GyxyEZbbNToMV9sRc");

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    emailjs.sendForm('service_gt1tyaa', 'template_q8i9yyu', this)
        .then(() => {
            alert('Message sent successfully!');
            this.reset();
        }, (error) => {
            alert('Failed to send message. Please try again.');
            console.error(error);
        });
});

// Typing Effect
const typedTextSpan = document.querySelector(".typing-text");
const cursorSpan = document.querySelector(".typing-cursor");

const textArray = ["Web Developer", "Problem Solver", "UI/UX Designer", "Tech Enthusiast"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (typedTextSpan) setTimeout(type, newTextDelay + 250);
});