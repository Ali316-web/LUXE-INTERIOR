
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', () => {
    alert('Thank you for your interest! Detailed pages coming soon.');
  });
});

const slidesContainer = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
const totalSlides = slides.length;
const slideInterval = 5000; // 5 seconds

function showSlide(index) {
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;

  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  slides.forEach((slide, i) => {
    if (i === index) {
      slide.setAttribute('aria-hidden', 'false');
    } else {
      slide.setAttribute('aria-hidden', 'true');
    }
  });

  dots.forEach((dot, i) => {
    if (i === index) {
      dot.classList.add('active');
      dot.setAttribute('aria-selected', 'true');
      dot.setAttribute('tabindex', '0');
    } else {
      dot.classList.remove('active');
      dot.setAttribute('aria-selected', 'false');
      dot.setAttribute('tabindex', '-1');
    }
  });

  currentIndex = index;
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

let autoSlide = setInterval(nextSlide, slideInterval);

dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    clearInterval(autoSlide);
    showSlide(idx);
    autoSlide = setInterval(nextSlide, slideInterval);
  });
  dot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      clearInterval(autoSlide);
      showSlide(idx);
      autoSlide = setInterval(nextSlide, slideInterval);
    }
  });
});

showSlide(currentIndex);