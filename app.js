/**
 * =========================================
 * PREMIUM MINIMALIST PORTFOLIO SCRIPT
 * Handling interactive micro-animations, counters, sliders, and filters
 * =========================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initSkillBars();
  initCounters();
  initPortfolioFilter();
  initLightbox();
  initTestimonialsSlider();
  initContactForm();
  initActiveNavLink();
});

/**
 * 1. Header Scroll Effect
 */
function initHeader() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/**
 * 2. Mobile Menu Navigation Toggle
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('active');
    
    // Toggle menu icon between burger and close
    const icon = toggleBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.setAttribute('data-lucide', 'x');
    } else {
      icon.setAttribute('data-lucide', 'menu');
    }
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  // Close menu when clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = toggleBtn.querySelector('i');
      icon.setAttribute('data-lucide', 'menu');
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      navMenu.classList.remove('active');
      const icon = toggleBtn.querySelector('i');
      icon.setAttribute('data-lucide', 'menu');
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  });
}

/**
 * 3. Active Nav Link Highlighter on scroll
 */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 200; // Offset

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * 4. Intersection Observer for Scroll Reveal Animations
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-scale');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 5. Dynamic Skills Progress Bar Animation
 */
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar');
  const skillsSection = document.querySelector('#konikmalar');
  
  if (!skillsSection || skillBars.length === 0) return;

  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          const targetPercent = bar.getAttribute('data-percent') || '0%';
          bar.style.width = targetPercent;
        });
        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  skillsObserver.observe(skillsSection);
}

/**
 * 6. Achievements Stat Counters Animation
 */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const statsSection = document.querySelector('#yutuqlar');

  if (!statsSection || counters.length === 0) return;

  const countUp = (counter) => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const speed = parseFloat(counter.getAttribute('data-speed')) || 2000; // in ms
    const suffix = counter.getAttribute('data-suffix') || '';
    const decimals = parseInt(counter.getAttribute('data-decimals') || '0');
    
    let startTimestamp = null;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / speed, 1);
      const currentVal = progress * target;
      
      counter.innerText = currentVal.toFixed(decimals) + suffix;
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        counter.innerText = target.toFixed(decimals) + suffix;
      }
    };
    
    window.requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => countUp(counter));
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  statsObserver.observe(statsSection);
}

/**
 * 7. Portfolio Filtering Logic
 */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const portfolioGrid = document.querySelector('.portfolio-grid');

  if (filterBtns.length === 0 || portfolioItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // Fade out grid first
      if (portfolioGrid) portfolioGrid.style.opacity = '0.3';

      setTimeout(() => {
        portfolioItems.forEach(item => {
          const categories = item.getAttribute('data-category').split(' ');
          if (filterValue === 'all' || categories.includes(filterValue)) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
        // Fade in grid
        if (portfolioGrid) portfolioGrid.style.opacity = '1';
      }, 250);
    });
  });
}

/**
 * 8. Lightbox Video Modal
 */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = lightbox ? lightbox.querySelector('.lightbox-video') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  const portfolioItems = document.querySelectorAll('.portfolio-item[data-video-url]');

  if (!lightbox || !lightboxClose) return;

  portfolioItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const videoUrl = item.getAttribute('data-video-url');
      if (!videoUrl) return;

      // Set video source (supports youtube embed format)
      lightboxVideo.setAttribute('src', videoUrl);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightboxVideo.setAttribute('src', '');
    document.body.style.overflow = 'auto'; // Restore background scrolling
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // ESC key closes lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/**
 * 9. Testimonials Slider (Carousel)
 */
function initTestimonialsSlider() {
  const track = document.querySelector('.testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const nextBtn = document.querySelector('.slider-next');
  const prevBtn = document.querySelector('.slider-prev');
  const dotsContainer = document.querySelector('.slider-dots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const autoplayDelay = 3500;

  // Create dot indicators
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('slider-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(index);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.slider-dot');

  const updateSlider = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  };

  const goToSlide = (index) => {
    currentIndex = index;
    updateSlider();
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  };

  // Nav buttons
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  // Autoplay
  const startAutoplay = () => {
    autoplayTimer = setInterval(nextSlide, autoplayDelay);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayTimer);
    startAutoplay();
  };

  // Touch Support
  let startX = 0;
  let isSwiping = false;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isSwiping = true;
    clearInterval(autoplayTimer);
  });

  track.addEventListener('touchmove', (e) => {
    if (!isSwiping) return;
    const diffX = e.touches[0].clientX - startX;
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
      isSwiping = false;
    }
  });

  track.addEventListener('touchend', () => {
    isSwiping = false;
    startAutoplay();
  });

  startAutoplay();
}

/**
 * 10. Premium Contact Form Handling
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Animate to loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="lucide-loader-2 animate-spin" style="animation: spin 1.5s linear infinite;"></i> Yuborilmoqda...`;

    // Simple mockup response delay
    setTimeout(() => {
      // Create and display elegant status alert
      const alertBox = document.createElement('div');
      alertBox.className = 'glass-card reveal reveal-scale active';
      alertBox.style.position = 'fixed';
      alertBox.style.bottom = '2rem';
      alertBox.style.right = '2rem';
      alertBox.style.zIndex = '9999';
      alertBox.style.padding = '1.5rem 2rem';
      alertBox.style.borderColor = 'var(--gold-primary)';
      alertBox.style.background = 'rgba(15, 15, 18, 0.95)';
      alertBox.style.boxShadow = '0 10px 40px rgba(212, 175, 55, 0.15)';
      alertBox.innerHTML = `
        <div style="display:flex; align-items:center; gap: 1rem;">
          <div style="width:36px; height:36px; border-radius:50%; background:rgba(212,175,55,0.1); border:1px solid var(--gold-primary); display:flex; align-items:center; justify-content:center; color:var(--gold-primary);">
            <i data-lucide="check-circle-2"></i>
          </div>
          <div>
            <h4 style="margin-bottom:0.2rem; color:var(--text-primary);">Xabar yuborildi!</h4>
            <p style="font-size:0.85rem; color:var(--text-secondary);">Tez orada siz bilan bog'lanamiz.</p>
          </div>
        </div>
      `;

      document.body.appendChild(alertBox);
      if (window.lucide) {
        window.lucide.createIcons();
      }

      // Reset form and button
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Remove alert box after 4 seconds
      setTimeout(() => {
        alertBox.style.opacity = '0';
        alertBox.style.transform = 'translateY(20px)';
        alertBox.style.transition = 'all 0.5s ease';
        setTimeout(() => alertBox.remove(), 500);
      }, 4000);

    }, 1800);
  });
}

// Add CSS keyframe rotation dynamic styles for Loader
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);
