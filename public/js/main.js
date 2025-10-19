// ===== Smooth scrolling for navbar links =====
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');

    if (href.startsWith('#')) {
      e.preventDefault();
      const section = document.querySelector(href);
      if (section) {
        window.scrollTo({
          top: section.offsetTop - 60, // adjust for navbar height
          behavior: 'smooth'
        });
      }
    }
  });
});

// ===== Navbar background color change on scroll =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    navbar.style.transition = 'background 0.3s ease';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.7)';
  }

  // ===== Scroll-triggered fade-in for sections =====
  document.querySelectorAll('.section').forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100; // trigger before fully visible
    if (sectionTop < triggerPoint) {
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
      section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
  });
});

// ===== Typing animation for hero section =====
const typedText = document.querySelector('.hero-text p');
const phrases = [
  "Full Stack Web Developer",
  "Blockchain Enthusiast",
  "IT Support Specialist",
  "Open Source Contributor"
];

let currentPhrase = 0;
let currentChar = 0;
let typing = true;

function typeEffect() {
  if (typing) {
    if (currentChar < phrases[currentPhrase].length) {
      typedText.textContent += phrases[currentPhrase].charAt(currentChar);
      currentChar++;
      setTimeout(typeEffect, 100);
    } else {
      typing = false;
      setTimeout(typeEffect, 2000);
    }
  } else {
    if (currentChar > 0) {
      typedText.textContent = phrases[currentPhrase].substring(0, currentChar - 1);
      currentChar--;
      setTimeout(typeEffect, 50);
    } else {
      typing = true;
      currentPhrase = (currentPhrase + 1) % phrases.length;
      setTimeout(typeEffect, 500);
    }
  }
}

// ===== Start animations after page loads =====
window.addEventListener('load', () => {
  typedText.textContent = ''; // clear existing text
  typeEffect();

  // Hero text fade-in
  const heroText = document.querySelector('.hero-text');
  heroText.style.opacity = 0;
  let opacity = 0;
  const fadeIn = setInterval(() => {
    if (opacity >= 1) clearInterval(fadeIn);
    heroText.style.opacity = opacity;
    opacity += 0.02;
  }, 30);

  // Trigger fade-in for sections already in view
  document.querySelectorAll('.section').forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;
    if (sectionTop < triggerPoint) {
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
      section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
  });
});
