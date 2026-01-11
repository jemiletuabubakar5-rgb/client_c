 
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const leftArrow = document.querySelector('.carousel-arrow.left');
    const rightArrow = document.querySelector('.carousel-arrow.right');
    let current = 0;
    let slideInterval;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        dots[i].classList.toggle('active', i === index);
      });
      current = index;
    }

    function nextSlide() {
      showSlide((current + 1) % slides.length);
    }

    function prevSlide() {
      showSlide((current - 1 + slides.length) % slides.length);
    }

    function startInterval() {
      slideInterval = setInterval(nextSlide, 4000);
    }

    function resetInterval() {
      clearInterval(slideInterval);
      startInterval();
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showSlide(i);
        resetInterval();
      });
    });

    leftArrow.addEventListener('click', () => { prevSlide(); resetInterval(); });
    rightArrow.addEventListener('click', () => { nextSlide(); resetInterval(); });

    // Pause on hover
    document.querySelector('section').addEventListener('mouseenter', () => clearInterval(slideInterval));
    document.querySelector('section').addEventListener('mouseleave', startInterval);

    // Swipe support for mobile
    let startX = 0;
    const heroSection = document.querySelector('section');
    heroSection.addEventListener('touchstart', e => startX = e.touches[0].clientX);
    heroSection.addEventListener('touchend', e => {
      let endX = e.changedTouches[0].clientX;
      if (endX - startX > 50) prevSlide();
      else if (startX - endX > 50) nextSlide();
      resetInterval();
    });

    startInterval();
  