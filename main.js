document.addEventListener("DOMContentLoaded", function () {
  /**
   * Mobile Menu Toggle
   */
  const navMenu = document.getElementById('navMenu');
  const menuIcon = document.querySelector('.menu-icon');

  if (menuIcon) {
    menuIcon.addEventListener('click', function () {
      navMenu.classList.toggle('show');
      this.textContent = navMenu.classList.contains('show') ? '✖' : '☰';
    });
  }

  /**
   * Hide Header on Scroll Down
   */
  const headerWrapper = document.getElementById('headerWrapper');
  if (headerWrapper) {
    let lastScrollTop = 0;
    window.addEventListener('scroll', function () {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollTop > lastScrollTop && scrollTop > headerWrapper.offsetHeight) {
        // Scrolling down
        headerWrapper.classList.add('hide-header');
      } else {
        // Scrolling up
        headerWrapper.classList.remove('hide-header');
      }
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
  }

  /**
   * Animated Counter with Intersection Observer
   */
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const animateCounters = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('.counter');
          counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const updateCount = () => {
              const increment = target / 100; // Animation speed
              count += increment;
              if (count < target) {
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCount);
              } else {
                counter.innerText = target;
              }
            };
            updateCount();
          });
          observer.unobserve(entry.target); // Animate only once
        }
      });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
      threshold: 0.5
    });
    counterObserver.observe(statsSection);
  }

  /**
 * Hero Slider with Manual Controls
 */
const heroSlider = document.querySelector('.hero-slider');
if (heroSlider) {
  const slides = heroSlider.querySelectorAll('.slide');
  const dotsContainer = heroSlider.querySelector('.dots');
  let currentSlide = 0;
  let slideInterval;

  // Create navigation buttons
  const navButtons = `
    <button class="slider-prev" aria-label="Previous slide">‹</button>
    <button class="slider-next" aria-label="Next slide">›</button>
  `;
  heroSlider.insertAdjacentHTML('beforeend', navButtons);

  // Initialize dots if they don't exist
  if (!dotsContainer) {
    const dotsWrapper = document.createElement('div');
    dotsWrapper.className = 'dots';
    heroSlider.appendChild(dotsWrapper);
    
    slides.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.dataset.index = index;
      dotsWrapper.appendChild(dot);
    });
  }

  const dots = heroSlider.querySelectorAll('.dot');

  function showSlide(index) {
    // Wrap around if at ends
    if (index >= slides.length) currentSlide = 0;
    if (index < 0) currentSlide = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(nextSlide, 6000);
  }

  function stopAutoplay() {
    clearInterval(slideInterval);
  }

  // Manual controls
  heroSlider.querySelector('.slider-next').addEventListener('click', () => {
    stopAutoplay();
    nextSlide();
    startAutoplay();
  });

  heroSlider.querySelector('.slider-prev').addEventListener('click', () => {
    stopAutoplay();
    prevSlide();
    startAutoplay();
  });

  // Dot navigation
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAutoplay();
      currentSlide = parseInt(dot.dataset.index);
      showSlide(currentSlide);
      startAutoplay();
    });
  });

  // Pause on hover
  heroSlider.addEventListener('mouseenter', stopAutoplay);
  heroSlider.addEventListener('mouseleave', startAutoplay);

  // Initialize
  showSlide(0);
  startAutoplay();
}
  
});




/*----------------why us section--------------------*/


document.addEventListener("DOMContentLoaded", () => {
    
    // Select the section to observe
    const sectionToObserve = document.querySelector('#wcu-section');
    if (!sectionToObserve) return;

    // --- Counter Animation Function ---
    const startCounterAnimation = (entries, observer) => {
        entries.forEach(entry => {
            // Check if the section is intersecting (visible)
            if (entry.isIntersecting) {
                const numberElements = document.querySelectorAll('.wcu-card__number');
                
                numberElements.forEach(numEl => {
                    const target = +numEl.getAttribute('data-target');
                    const duration = 2000; // Animation duration in milliseconds
                    let current = 0;
                    const increment = target / (duration / 16); // ~60 frames per second

                    const updateCount = () => {
                        current += increment;
                        if (current < target) {
                            numEl.innerText = `${Math.ceil(current)}+`;
                            requestAnimationFrame(updateCount);
                        } else {
                            numEl.innerText = `${target}+`;
                        }
                    };
                    
                    updateCount();
                });
                
                // Stop observing after the animation has run once
                observer.unobserve(sectionToObserve);
            }
        });
    };

    // --- Intersection Observer Setup ---
    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        threshold: 0.1 // trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver(startCounterAnimation, observerOptions);
    observer.observe(sectionToObserve);

});

/*-------------------------------------*/

/*------------------------------------------*/

document.addEventListener("DOMContentLoaded", function() {
  const carouselWrapper = document.querySelector('.services .carousel-wrapper');
  const carousel = document.querySelector('.services .carousel-track');
  const prevBtn = document.querySelector('.services .carousel-prev');
  const nextBtn = document.querySelector('.services .carousel-next');
  const cards = document.querySelectorAll('.services .service-card');
  const dotsContainer = document.querySelector('.carousel-dots-container');
  
  if (!carousel || !carouselWrapper) return;

  // Only activate for mobile view
  if (window.innerWidth > 767) {
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (dotsContainer) dotsContainer.style.display = 'none';
    return;
  }

  let currentIndex = 0;
  let autoScrollInterval;
  const cardWidth = cards[0].offsetWidth;
  const totalCards = cards.length;

  // Create dots
  function createDots() {
    if (!dotsContainer) return;
    
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalCards; i++) {
      const dot = document.createElement('div');
      dot.classList.add('carousel-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToCard(i);
        resetAutoScroll();
      });
      dotsContainer.appendChild(dot);
    }
  }

  // Update dots
  function updateDots(index) {
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  // Scroll to specific card
  function goToCard(index) {
    currentIndex = (index + totalCards) % totalCards;
    carousel.scrollTo({
      left: currentIndex * cardWidth,
      behavior: 'smooth'
    });
    updateDots(currentIndex);
  }

  // Next card
  function nextCard() {
    goToCard(currentIndex + 1);
  }

  // Previous card
  function prevCard() {
    goToCard(currentIndex - 1);
  }

  // Auto-scroll control
  function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
      nextCard();
    }, 3000);
  }

  function resetAutoScroll() {
    clearInterval(autoScrollInterval);
    startAutoScroll();
  }

  // Event listeners
  nextBtn.addEventListener('click', () => {
    resetAutoScroll();
    nextCard();
  });

  prevBtn.addEventListener('click', () => {
    resetAutoScroll();
    prevCard();
  });

  // Touch/swipe support
  let touchStartX = 0;
  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    clearInterval(autoScrollInterval);
  }, {passive: true});

  carousel.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    if (touchEndX < touchStartX - 50) nextCard();
    if (touchEndX > touchStartX + 50) prevCard();
    startAutoScroll();
  }, {passive: true});

  // Initialize
  createDots();
  startAutoScroll();

  // Pause on hover
  carouselWrapper.addEventListener('mouseenter', () => {
    clearInterval(autoScrollInterval);
  });

  carouselWrapper.addEventListener('mouseleave', () => {
    startAutoScroll();
  });

  // Handle window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 767) {
      clearInterval(autoScrollInterval);
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      if (dotsContainer) dotsContainer.style.display = 'none';
    } else {
      if (prevBtn) prevBtn.style.display = 'flex';
      if (nextBtn) nextBtn.style.display = 'flex';
      if (dotsContainer) dotsContainer.style.display = 'flex';
      resetAutoScroll();
    }
  });
});

/*------------------------------------------*/



/*----------------------------why choose us section--------------------*/

document.addEventListener('DOMContentLoaded', function() {

    // Select all the feature items to be animated
    const featureItems = document.querySelectorAll('.wcu-feature-item');

    // Configuration for the Intersection Observer
    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        rootMargin: '0px',
        threshold: 0.3 // Trigger when 30% of the item is visible
    };

    // Create the observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If the item is intersecting (visible)
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger the CSS animation
                entry.target.classList.add('visible');
                // Stop observing the item once it has become visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Attach the observer to each feature item
    featureItems.forEach(item => {
        observer.observe(item);
    });

});


//---------------------------------
