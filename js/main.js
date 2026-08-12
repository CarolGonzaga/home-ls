// Lendo Sáficos — main.js
// Smooth drag-scroll on carousel
const carousel = document.getElementById('book-carousel');
if (carousel) {
  let isDown = false, startX, scrollLeft;
  carousel.addEventListener('mousedown', e => {
    isDown = true;
    carousel.style.cursor = 'grabbing';
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });
  carousel.addEventListener('mouseleave', () => { isDown = false; carousel.style.cursor = ''; });
  carousel.addEventListener('mouseup',    () => { isDown = false; carousel.style.cursor = ''; });
  carousel.addEventListener('mousemove',  e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    carousel.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
}

// Newsletter feedback
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function() {
    const btn = document.getElementById('btn-newsletter');
    btn.textContent = '✓ Inscrita!';
    btn.style.background = '#2a7a10';
    setTimeout(() => {
      btn.textContent = 'Quero receber';
      btn.style.background = '';
    }, 3000);
  });
}

// Navbar scroll shadow
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    navbar.style.boxShadow = window.scrollY > 10
      ? '0 4px 20px rgba(0,0,0,0.08)'
      : 'none';
  }
});