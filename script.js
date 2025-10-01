// Enhanced JavaScript for Alamlaq Concrete
document.addEventListener('DOMContentLoaded', function() {
  // Slider functionality
  const slides = document.querySelectorAll('.slide');
  let current = 0;
  
  const slideInterval = setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);

  // Typing Effect
  const companyName = "صروح الشامي المورد الاول للخرسانة في المملكة السعودية";
  let i = 0;
  const typingElement = document.getElementById('typing');
  
  function type() {
    if (i < companyName.length) {
      typingElement.innerHTML += companyName.charAt(i);
      i++;
      setTimeout(type, 120);
    }
  }
  
  // Start typing effect
  type();

  // Language Switch
  const langSwitch = document.querySelector('.language-switch');
  const langText = document.getElementById('lang-text');
  const langFlag = document.getElementById('lang-flag');
  
  let isArabic = true;
  
  langSwitch.addEventListener('click', () => {
    if (isArabic) {
      langText.textContent = 'English';
      langFlag.src = 'https://flagcdn.com/w20/gb.png';
      // Add language change logic here
    } else {
      langText.textContent = 'العربية';
      langFlag.src = 'https://flagcdn.com/w20/sa.png';
      // Add language change logic here
    }
    isArabic = !isArabic;
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add scroll effect to navbar
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(30, 58, 95, 0.95)';
      navbar.style.backdropFilter = 'blur(10px)';
    } else {
      navbar.style.background = 'var(--primary-blue)';
      navbar.style.backdropFilter = 'none';
    }
  });
});