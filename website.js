document.addEventListener('DOMContentLoaded', () => {

  const h1 = document.querySelector('h1');
  const container01 = document.querySelector('.container01');

  setTimeout(() => {
    if (h1) h1.classList.add('is-visible');
  }, 100);
  setTimeout(() => {
    if (container01) container01.classList.add('is-visible');
  }, 300);

  const scrollElements = document.querySelectorAll('.scroll-reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.1
  });

  scrollElements.forEach(el => {
    observer.observe(el);
  });

  const leftColumn = document.querySelector('.left-column');

  if (leftColumn) {
    const item02 = leftColumn.querySelector('.item02');
    const item06 = leftColumn.querySelector('.item06');
    
    leftColumn.addEventListener('mousemove', (e) => {
      const rect = leftColumn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      const moveFactorText = 5;
      const moveFactorScene = 3;
      if (item02) {
        item02.style.transform = `translateX(${x * moveFactorText}px) translateY(${y * moveFactorText}px)`;
      }
      if (item06) {
        item06.style.transform = `translateX(calc(-50% + ${x * moveFactorScene}px)) translateY(${y * moveFactorScene}px)`;
      }
    });
    leftColumn.addEventListener('mouseleave', () => {
      if (item02) item02.style.transform = 'translateX(0) translateY(0)';
      if (item06) item06.style.transform = 'translateX(-50%) translateY(0)';
    });
  }
});
