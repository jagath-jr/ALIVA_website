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





document.addEventListener("DOMContentLoaded", () => {
    // Select all cards that should have the fade-in animation
    const animatedCards = document.querySelectorAll('.service-card, .product-card');

    // Add the initial animation class to hide them
    animatedCards.forEach(card => {
        card.classList.add('fade-in');
    });

    /**
     * Intersection Observer to add 'is-visible' class when an element enters the viewport.
     * This triggers the fade-in animation defined in the CSS.
     */
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If the element is in view
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Stop observing the element once it's visible to save resources
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, // observes intersections relative to the viewport
        threshold: 0.1 // triggers when 10% of the element is visible
    });

    // Start observing each card
    animatedCards.forEach(card => {
        observer.observe(card);
    });
});



/*------------------------------------------*/
/*------------------------------------------*/

document.addEventListener("DOMContentLoaded", () => {
    
    // --- Card Fade-In Animation Logic ---
    const animatedCards = document.querySelectorAll('.service-card, .product-card');

    if (animatedCards.length > 0) {
        animatedCards.forEach(card => {
            card.classList.add('fade-in');
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        animatedCards.forEach(card => {
            observer.observe(card);
        });
    }

    // --- Scroll to Top Button Logic ---
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    if (scrollTopBtn) {
        // Show or hide the button based on scroll position
        window.onscroll = () => {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        };

        // Scroll smoothly to the top when the button is clicked
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});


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
document.addEventListener("DOMContentLoaded", function() {
  const initServicesCarousel = () => {
    const carouselWrapper = document.querySelector('.services .carousel-wrapper');
    if (!carouselWrapper) return;

    const carouselTrack = carouselWrapper.querySelector('.carousel-track');
    const dotsContainer = carouselWrapper.querySelector('.carousel-dots');
    const serviceCards = carouselTrack.querySelectorAll('.service-card');
    
    if (!carouselTrack || serviceCards.length === 0) return;

    // Variables
    let currentIndex = 0;
    let autoPlayInterval;
    const cardCount = serviceCards.length;
    const cardWidth = serviceCards[0].offsetWidth;
    const cardMargin = parseInt(window.getComputedStyle(serviceCards[0]).marginRight) || 0;
    const cardTotalWidth = cardWidth + cardMargin;

    // Clone cards for seamless looping
    const firstCard = serviceCards[0].cloneNode(true);
    const secondCard = serviceCards[1].cloneNode(true);
    carouselTrack.appendChild(firstCard);
    carouselTrack.appendChild(secondCard);

    // Create dots
    dotsContainer.innerHTML = '';
    for (let i = 0; i < cardCount; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      dot.dataset.index = i;
      dotsContainer.appendChild(dot);
    }

    // Create navigation buttons
    const navHTML = `
      <button class="carousel-prev" aria-label="Previous slide">‹</button>
      <button class="carousel-next" aria-label="Next slide">›</button>
    `;
    carouselWrapper.insertAdjacentHTML('beforeend', navHTML);

    // Update carousel position
    const updateCarousel = (animate = true) => {
      carouselTrack.style.transition = animate ? `transform ${animate === 'fast' ? 0.3 : 0.5}s ease` : 'none';
      carouselTrack.style.transform = `translateX(-${currentIndex * cardTotalWidth}px)`;

      // Update active dot
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === (currentIndex % cardCount));
      });
    };

    // Next slide function
    const nextSlide = () => {
      currentIndex++;
      updateCarousel();
      
      // If we've reached the cloned cards, instantly reset without animation
      if (currentIndex >= cardCount) {
        setTimeout(() => {
          currentIndex = 0;
          updateCarousel(false); // No animation for instant reset
        }, 500); // Match this with your transition duration
      }
    };

    // Previous slide function
    const prevSlide = () => {
      if (currentIndex <= 0) {
        // Jump to cloned cards at the end (hidden from view)
        currentIndex = cardCount;
        updateCarousel(false); // No animation
        
        // Then animate back to last real card
        setTimeout(() => {
          currentIndex = cardCount - 1;
          updateCarousel('fast'); // Faster transition for this special case
        }, 10);
      } else {
        currentIndex--;
        updateCarousel();
      }
    };

    // Start autoplay
    const startAutoplay = () => {
      stopAutoplay();
      autoPlayInterval = setInterval(nextSlide, 3000);
    };

    // Stop autoplay
    const stopAutoplay = () => {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
      }
    };

    // Event listeners
    carouselWrapper.querySelector('.carousel-next').addEventListener('click', () => {
      stopAutoplay();
      nextSlide();
      startAutoplay();
    });

    carouselWrapper.querySelector('.carousel-prev').addEventListener('click', () => {
      stopAutoplay();
      prevSlide();
      startAutoplay();
    });

    dotsContainer.addEventListener('click', (e) => {
      if (e.target.classList.contains('dot')) {
        stopAutoplay();
        currentIndex = parseInt(e.target.dataset.index);
        updateCarousel();
        startAutoplay();
      }
    });

    // Pause on hover
    carouselWrapper.addEventListener('mouseenter', stopAutoplay);
    carouselWrapper.addEventListener('mouseleave', startAutoplay);

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        stopAutoplay();
        updateCarousel(false);
        startAutoplay();
      }, 100);
    });

    // Initialize
    updateCarousel(false);
    startAutoplay();
  };

  initServicesCarousel();
});