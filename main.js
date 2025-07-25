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
   * Hero Slider
   */
  const slides = document.querySelectorAll('.hero-slider .slide');
  const dots = document.querySelectorAll('.hero-slider .dot');
  if (slides.length > 0) {
    let currentSlide = 0;
    const slideInterval = 6000; // 6 seconds per slide

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (dots[i]) dots[i].classList.remove('active');
      });
      slides[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        currentSlide = parseInt(dot.dataset.index);
        showSlide(currentSlide);
      });
    });

    setInterval(nextSlide, slideInterval);
    showSlide(0); // Initialize first slide
  }

  /**
   * Services Carousel (Infinite Scroll)
   */
  const carouselTrack = document.querySelector('.carousel-track');
  if (carouselTrack) {
    const originalCards = Array.from(carouselTrack.children);
    const totalOriginalCards = originalCards.length;
    const dotsContainer = document.querySelector('.carousel-dots');
    let currentIndex = 0;
    let autoPlayInterval;

    // Clone cards for infinite loop effect
    originalCards.forEach(card => {
      const clone = card.cloneNode(true);
      carouselTrack.appendChild(clone);
    });

    // Create dots
    for(let i = 0; i < totalOriginalCards; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.dataset.index = i;
        dotsContainer.appendChild(dot);
    }
    const carouselDots = dotsContainer.querySelectorAll('.dot');


    const updateCarousel = (animate = true) => {
      const cardWidth = carouselTrack.querySelector('.service-card').offsetWidth;
      const marginRight = parseInt(window.getComputedStyle(carouselTrack.querySelector('.service-card')).marginRight);
      const totalWidth = cardWidth + marginRight;

      carouselTrack.style.transition = animate ? 'transform 0.7s ease-in-out' : 'none';
      carouselTrack.style.transform = `translateX(-${currentIndex * totalWidth}px)`;

      // Update active dot
      carouselDots.forEach(d => d.classList.remove('active'));
      carouselDots[currentIndex % totalOriginalCards].classList.add('active');
    };

    const handleNext = () => {
      currentIndex++;
      updateCarousel();

      if (currentIndex === totalOriginalCards) {
        setTimeout(() => {
          currentIndex = 0;
          updateCarousel(false);
        }, 700);
      }
    };

    const startAutoplay = () => {
        autoPlayInterval = setInterval(handleNext, 3000);
    };

    const stopAutoplay = () => {
        clearInterval(autoPlayInterval);
    };

    carouselTrack.addEventListener('mouseenter', stopAutoplay);
    carouselTrack.addEventListener('mouseleave', startAutoplay);

    dotsContainer.addEventListener('click', e => {
        if(e.target.classList.contains('dot')) {
            currentIndex = parseInt(e.target.dataset.index);
            updateCarousel();
        }
    });

    // Initialize
    updateCarousel(false);
    startAutoplay();

    window.addEventListener('resize', () => updateCarousel(false));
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
